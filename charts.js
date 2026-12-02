'use strict';

(() => {
  const data = window.PROJECT_CHART_DATA;
  if (!data) return;

  const e = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
  const count = value => new Intl.NumberFormat('en-US').format(value);
  const money = value => '$' + count(value);
  const percent = value => value == null ? '—' : (value * 100).toFixed(1) + '%';
  const mean = (rows, get) => rows.reduce((total, row) => total + get(row), 0) / rows.length;
  const all = ['all', 'All'];
  const blank = '<p class="chart-empty">No records match these filters. Broaden the selection and try again.</p>';

  function select(name, label, choices) {
    return `<label>${e(label)}<select name="${name}">${choices.map(choice => {
      const [value, text] = Array.isArray(choice) ? choice : [choice, choice];
      return `<option value="${e(value)}">${e(text)}</option>`;
    }).join('')}</select></label>`;
  }

  function range(name, label, min, max, step, current) {
    return `<label><span>${e(label)} <output data-value="${name}"></output></span><input type="range" aria-label="${e(label)}" name="${name}" min="${min}" max="${max}" step="${step}" value="${current}"></label>`;
  }

  function panel(element, title, controls, draw) {
    element.classList.add('explore-panel');
    element.innerHTML = `<h3>${e(title)}</h3><form class="chart-controls">${controls}</form><div class="chart-output"></div>`;
    const form = element.querySelector('form');
    const output = element.querySelector('.chart-output');
    const refresh = () => {
      const fields = Object.fromEntries(new FormData(form));
      form.querySelectorAll('[data-value]').forEach(item => {
        item.value = fields[item.dataset.value];
      });
      output.innerHTML = draw(fields);
    };
    form.addEventListener('input', refresh);
    form.addEventListener('change', refresh);
    form.addEventListener('submit', event => event.preventDefault());
    refresh();
  }

  function twoPanels(element) {
    const a = document.createElement('div');
    const b = document.createElement('div');
    element.append(a, b);
    return [a, b];
  }

  function readout(entries) {
    return '<dl class="chart-readout">' + entries.map(([label, value]) =>
      `<div><dt>${e(label)}</dt><dd>${e(value)}</dd></div>`
    ).join('') + '</dl>';
  }

  function bars(title, rows, {format = count, max = null} = {}) {
    if (!rows.length) return blank;
    const top = max ?? Math.max(...rows.map(row => Math.abs(row[1])), 0.00001);
    return `<div class="chart-bars"><h4>${e(title)}</h4><ul>${rows.map(([label, value, detail]) => {
      const width = Math.min(100, 100 * Math.abs(value) / top);
      const valueLabel = format(value);
      return `<li title="${e(detail || label + ' · ' + valueLabel)}">
        <span>${e(label)}${detail ? `<small>${e(detail)}</small>` : ''}</span>
        <span class="bar-track" aria-hidden="true"><i class="${value < 0 ? 'negative' : ''}" style="--bar:${width}%"></i></span>
        <strong>${e(valueLabel)}</strong>
      </li>`;
    }).join('')}</ul></div>`;
  }

  function matrix(rows, labels) {
    const max = Math.max(1, ...rows.flat());
    return `<div class="chart-scroll"><table class="chart-table"><caption>Confusion matrix · actual rows, predicted columns</caption>
      <thead><tr><th scope="col">Actual</th>${labels.map(label => `<th scope="col">${e(label)}</th>`).join('')}</tr></thead>
      <tbody>${rows.map((row, i) => `<tr><th scope="row">${e(labels[i])}</th>${row.map(value =>
        `<td style="--shade:${12 + 46 * value / max}%">${count(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }

  function groupRows(rows, key) {
    const groups = new Map();
    for (const row of rows) {
      const label = key(row);
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(row);
    }
    return [...groups];
  }

  function chartBands(rows, edges, get) {
    return edges.slice(0, -1).map((left, i) => {
      const right = edges[i + 1];
      const last = i === edges.length - 2;
      const size = rows.filter(row => get(row) >= left && (get(row) < right || last && get(row) === right)).length;
      return [`${left.toFixed(1)}–${last ? '' : '<'}${right.toFixed(1)}`, size];
    });
  }

  const movieGenres = {
    'драма':'Drama','комедия':'Comedy','триллер':'Thriller','ужасы':'Horror','мелодрама':'Romance',
    'боевик':'Action','криминал':'Crime','детектив':'Mystery','фантастика':'Science fiction',
    'семейный':'Family','приключения':'Adventure','фэнтези':'Fantasy','биография':'Biography',
    'история':'History','спорт':'Sport','музыка':'Music','военный':'War','вестерн':'Western',
    'мюзикл':'Musical','документальный':'Documentary','мультфильм':'Animation',
  };
  const genres = raw => raw.toLowerCase().split(',').map(value => value.trim());

  function cinema(element) {
    const {catalogs} = data.cinema;
    const years = [...new Set(Object.values(catalogs).flatMap(rows => rows.map(row => row[0])))].sort((a,b) => b-a);
    panel(element, 'Explore the movie catalogs',
      select('source', 'Catalog', Object.keys(catalogs)) +
      select('genre', 'Genre', [['all','All genres'], ...Object.entries(movieGenres).sort((a,b) => a[1].localeCompare(b[1]))]) +
      select('year', 'Release year', [['all','All years'], ...years]) +
      range('minimum', 'Minimum IMDb score', 0, 10, 0.1, 0) +
      select('view', 'Chart', [['distribution','Score distribution'], ['genre','Average score by genre'], ['quality','Average score by video format'], ['year','Average score by decade']]),
      ({source, genre, year, minimum, view}) => {
        const selected = catalogs[source].filter(row =>
          (genre === 'all' || genres(row[2]).includes(genre)) && (year === 'all' || row[0] === Number(year)) && row[1] >= Number(minimum));
        if (!selected.length) return blank;
        const stats = readout([['Matching titles', count(selected.length)], ['Average IMDb score', mean(selected, row => row[1]).toFixed(2) + ' / 10']]);
        if (view === 'distribution') return stats + bars('IMDb score band · title count', chartBands(selected, [0,2,4,6,8,10], row => row[1]));
        const groups = view === 'genre'
          ? Object.entries(movieGenres).map(([id, label]) => [label, selected.filter(row => genres(row[2]).includes(id))])
          : groupRows(selected, row => view === 'quality' ? row[3] : Math.floor(row[0] / 10) * 10 + 's');
        const rows = groups.filter(([, group]) => group.length > 0)
          .sort((a,b) => b[1].length - a[1].length).slice(0,10)
          .map(([label, records]) => [label, mean(records, row => row[1]), count(records.length) + ' listed titles']);
        return stats + bars('Average IMDb score · up to 10 largest groups', rows, {format: value => value.toFixed(2), max: 10}) +
          (view === 'genre' ? '<p class="chart-note">A title can appear in more than one genre.</p>' : '');
      });
  }

  function football(element) {
    const [posterior, observed] = twoPanels(element);
    const {annual, priors, edges} = data.football;
    panel(posterior, 'Explore the estimated home advantage',
      select('prior', 'Beta prior', Object.keys(priors)) + range('threshold', 'Threshold (percentage points)', 0, 15, 0.25, 10),
      ({prior, threshold}) => {
        const row = priors[prior];
        const cutoff = Number(threshold);
        const max = Math.max(...row.hist);
        return readout([['Mean gap', row.mean.toFixed(2) + ' pp'],
          ['95% credible interval', row.interval.map(v => v.toFixed(2)).join('–') + ' pp'],
          ['Chance gap exceeds ' + cutoff + ' pp', percent(row.tails[Math.round(cutoff * 4)])]]) +
          `<div class="chart-hist" role="img" aria-label="${e(prior)} posterior distribution. Blue bars show draws above the threshold.">${row.hist.map((value, i) =>
            `<span class="${edges[i] >= cutoff ? 'above' : ''}" style="--bar:${100 * value / max}%" title="${edges[i]} to ${edges[i+1]} pp · ${count(value)} draws"></span>`).join('')}</div>
          <div class="chart-axis"><span>4 pp</span><span>Posterior gap · percentage points</span><span>15 pp</span></div>
          <p class="chart-note">Blue bins start above the chosen threshold. The probability uses numerical integration of the two posteriors.</p>`;
      });
    panel(observed, 'Observed win rates by year',
      select('venue', 'Venue', [['all','Both venues'],['home','Non-neutral'],['neutral','Neutral']]) +
      select('year', 'Year', [['all','All years'], ...[...new Set(annual.map(row => row[0]))].reverse()]),
      ({venue, year}) => {
        const selected = annual.filter(row => (year === 'all' || row[0] === Number(year)) &&
          (venue === 'all' || row[1] === (venue === 'neutral')));
        const rows = selected.map(([y, neutral, wins, total]) => [
          y + (venue === 'all' ? neutral ? ' · Neutral' : ' · Non-neutral' : ''), wins/total, count(total) + ' matches',
        ]);
        return bars('Share won by listed home team', rows, {format: percent, max: 1});
      });
  }

  function chicago(element) {
    const [threshold, types] = twoPanels(element);
    panel(threshold, 'Try a different arrest threshold', range('value','Probability cutoff',0,1,0.01,0.5), ({value}) => {
      const [tn,fp,fn,tp] = data.chicago.matrices[Math.round(Number(value) * 100)];
      return readout([['Accuracy', percent((tn+tp)/(tn+fp+fn+tp))],
        ['Precision', percent(tp+fp ? tp/(tp+fp) : null)], ['Recall', percent(tp/(tp+fn))]]) +
        matrix([[tn,fp],[fn,tp]], ['No arrest','Arrest']) +
        '<p class="chart-note">Precision is the share of flagged cases with an arrest. Recall is the share of actual arrests flagged. The test set stays fixed.</p>';
    });
    panel(types, 'Compare arrest shares by incident type',
      select('view','Sort by',[['rate','Arrest share'],['records','Number of reports']]),
      ({view}) => {
        const rows = [...data.chicago.rates].sort((a,b) => view==='rate' ? b[1]/b[2]-a[1]/a[2] : b[2]-a[2]);
        return bars(view==='rate' ? 'Reported arrest share' : 'Incident count', rows.map(([label,wins,total]) =>
          [label, view==='rate' ? wins/total : total, count(wins) + ' arrests / ' + count(total) + ' reports']),
          view==='rate' ? {format:percent,max:1} : {});
      });
  }

  function esports(element) {
    const [overview, event] = twoPanels(element);
    const rows = data.esports;
    const byYear = [...new Set(rows.map(row => row[2]))].sort((a,b) => b-a);
    panel(overview, 'How are recorded payouts split?',
      select('year', 'Tournament year', [['all','All years'], ...byYear]) +
      select('view','Measure',[['dollar','Total recorded prize money'],['share','Share of recorded prize money'],['records','Number of prize records']]),
      ({year, view}) => {
        const group = rows.filter(row => year === 'all' || row[2] === Number(year));
        const total = group.reduce((sum,row) => sum + row[4],0);
        const places = ['Winner','Runner-up','Third place'];
        const values = places.map((label, i) => {
          const prizes = group.filter(row => row[3] === i+1);
          const payout = prizes.reduce((sum,row) => sum + row[4],0);
          return [label, view === 'records' ? prizes.length : view === 'share' ? total ? payout/total : 0 : payout];
        });
        const options = view === 'dollar' ? {format:money} : view === 'share' ? {format:percent,max:1} : {};
        return readout([['Recorded tournaments', count(new Set(group.map(row => row[0])).size)], ['Recorded prize money', money(total)]]) +
          (view === 'share' && !total ? '<p class="chart-empty">No positive payouts are recorded for this selection.</p>' : bars('Recorded payouts by finish', values, options)) +
          '<p class="chart-note">These are payouts recorded in the teaching dataset. Missing placements are outside the calculation.</p>';
      });
    const options = [...new Map(rows.map(row => [row[0], row[1]])).entries()].reverse();
    panel(event, 'Inspect a tournament', select('event','Tournament',options), ({event}) => {
      const prizes = rows.filter(row => row[0] === Number(event));
      const total = prizes.reduce((sum,row) => sum + row[4],0);
      const won = prizes.filter(row => row[3] === 1).reduce((sum,row) => sum + row[4],0);
      return readout([['Recorded total', money(total)], ['Winner share', percent(total ? won/total : null)]]) +
        bars('Prize money by team and finish (USD)', prizes.map(row => [
          row[5], row[4], ['Winner','Runner-up','Third place'][row[3]-1],
        ]), {format:money});
    });
  }

  window.PORTFOLIO_CHARTS = {cinema, football, chicago, esports};
})();
