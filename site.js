'use strict';

const {profile, projects} = window.PORTFOLIO;
const main = document.querySelector('#main');
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

function safeLink(value) {
  const url = String(value ?? '');
  return /^(https?:\/\/|mailto:|assets\/|materials\/)/.test(url) ? escapeHtml(url) : '#';
}

const e = escapeHtml;
const route = id => 'project.html?project=' + encodeURIComponent(id);
const mark = profile.photo
  ? `<span class="mark avatar" aria-hidden="true"><img src="${safeLink(profile.photo)}" alt=""></span>`
  : '<span class="mark" aria-hidden="true">ab<span>.</span></span>';
const profileName = e(profile.name);
const tagList = values => values.map(value => `<span class="tag">${e(value)}</span>`).join('');
const profileLinks = profile.links.map(([label, url]) => `<a class="button outlined" href="${safeLink(url)}">${e(label)}</a>`).join('');

document.querySelector('#header').innerHTML = `
  <div class="wrap header-inner">
    <a class="brand" href="index.html" aria-label="${profileName} home">${mark}<span>${profileName}</span></a>
    <nav aria-label="Main navigation">
      <a href="index.html#about">About</a>
      <a href="index.html#work">Projects</a>
      <a href="index.html#skills">Skills</a>
    </nav>
  </div>`;

document.querySelector('#footer').innerHTML = `
  <div class="wrap footer-inner">
    <a class="brand" href="index.html" aria-label="${profileName} home">${mark}<span>${profileName}</span></a>
    ${profile.location ? `<span>${e(profile.location)}</span>` : ''}
    <a href="#main">Back to top</a>
  </div>`;

function card(project) {
  const image = project.diagram?.image ? project.diagram : project;
  return `<article class="card" data-category="${e(project.category)}">
    <a class="card-link" href="${route(project.id)}">
      <div class="card-image tone-${e(project.tone)}">
        <img src="${safeLink(image.image)}" alt="${e(image.alt)}" loading="lazy" decoding="async">
      </div>
      <div class="card-copy">
        <p class="eyebrow">${e(project.category)}</p>
        <h3>${e(project.title)}</h3>
        <p>${e(project.summary)}</p>
        <div class="tags">${tagList(project.tags)}</div>
        <span class="read-case">View project</span>
      </div>
    </a>
  </article>`;
}

function showHome() {
  const filters = ['All projects', ...new Set(projects.map(project => project.category))];
  const {experience} = profile;
  const roleAndLocation = [profile.title, profile.location].filter(Boolean).map(e).join(' · ');
  main.innerHTML = `
    <section id="about" class="hero wrap" aria-labelledby="hero-title">
      <div class="hero-copy">
        ${roleAndLocation ? `<p class="eyebrow hero-role"><span aria-hidden="true"></span>${roleAndLocation}</p>` : ''}
        <h1 id="hero-title">${profileName}</h1>
        <p class="hero-intro">${e(profile.introduction)}</p>
        <div class="hero-actions"><a class="button" href="#work">Explore projects</a>${profileLinks}</div>
      </div>
      <div class="intro-panel">
        <h2>About me</h2>
        <p class="about-copy">${e(profile.about)}</p>
        <div class="background-list">
          <article>
            <p class="eyebrow">Experience</p>
            <h3>${e(experience.organization)}</h3>
            <p class="subline">${e(experience.role)}</p>
            ${experience.period ? `<p class="experience-period">${e(experience.period)}</p>` : ''}
            <p>${e(experience.details)}</p>
          </article>
        </div>
      </div>
    </section>
    <div class="wrap lower">
      <section id="skills" class="skills-section">
        <h2>Skills</h2>
        <div class="skills-grid">${profile.skills.map(group => `<article><h3>${e(group.title)}</h3><div class="tags">${tagList(group.items)}</div></article>`).join('')}</div>
      </section>
      ${profile.certifications.length ? `<section class="skills-section"><h2>Certifications<span>.</span></h2><ul>${profile.certifications.map(([label,url]) => `<li>${url ? `<a href="${safeLink(url)}">${e(label)}</a>` : e(label)}</li>`).join('')}</ul></section>` : ''}
    </div>
    <section id="work" class="work-section">
      <div class="wrap">
        <div class="work-heading"><h2>Projects</h2><p>Selected work across statistics,<br class="wide-only"> programming, and databases.</p></div>
        <div class="filter" aria-label="Filter projects">
          ${filters.map((label, index) => `<button type="button" aria-pressed="${index === 0}" data-filter="${e(label)}">${e(label)}</button>`).join('')}
        </div>
        <p id="filter-status" class="sr-only" role="status"></p>
        <div class="project-grid">${projects.map(card).join('')}</div>
      </div>
    </section>`;

  const buttons = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.card')];
  buttons.forEach(button => button.addEventListener('click', () => {
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    for (const item of cards) {
      item.hidden = button.dataset.filter !== 'All projects' && item.dataset.category !== button.dataset.filter;
    }
    const count = cards.filter(item => !item.hidden).length;
    document.querySelector('#filter-status').textContent = `${count} projects shown.`;
  }));
}

function paragraphs(value) {
  return String(value ?? '').split(/\n{2,}/).map(text => `<p>${e(text)}</p>`).join('');
}

function block(title, body, id = '') {
  return `<section class="text-block"${id ? ` id="${id}"` : ''}><h2>${title}</h2>${paragraphs(body)}</section>`;
}

function showProject() {
  const id = new URLSearchParams(location.search).get('project');
  const project = projects.find(item => item.id === id);
  if (!project) {
    main.innerHTML = '<div class="wrap missing"><h1>Project unavailable</h1><a class="button" href="index.html#work">Browse projects</a></div>';
    return;
  }
  const hasExplorer = !!window.PORTFOLIO_CHARTS?.[id];
  const diagram = project.diagram?.image ? project.diagram : null;
  const projectMeta = [project.course, project.status].filter(Boolean).map(e).join(' · ');
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  document.title = `${project.title} — ${profile.name}`;
  main.innerHTML = `
    <header class="project-banner">
      <div class="wrap project-hero">
        <a class="back-link" href="index.html#work">All projects</a>
        ${projectMeta ? `<p class="eyebrow">${projectMeta}</p>` : ''}
        <h1>${e(project.title)}</h1>
        <p class="project-intro">${e(project.summary)}</p>
        <div class="tags">${tagList(project.tags)}</div>
      </div>
    </header>
    ${diagram ? `<section class="wrap diagram-section text-block" id="diagram" aria-labelledby="diagram-title">
      <h2 id="diagram-title">Entity–relationship diagram (ERD)</h2>
      <p>${e(diagram.description)}</p>
      <figure>
        <img src="${safeLink(diagram.image)}" alt="${e(diagram.alt)}" decoding="async">
        <figcaption><a href="${safeLink(diagram.image)}" target="_blank" rel="noopener">Open full-size ERD</a></figcaption>
      </figure>
    </section>` : ''}
    <div class="wrap detail-layout">
      <aside class="detail-aside">
        <div class="metric-box tone-${e(project.tone)}">
          <strong>${e(project.metric)}</strong>
          <span>${e(project.metricLabel)}</span>
        </div>
        <nav aria-label="On this page" class="section-nav">
          ${diagram ? '<a href="#diagram">Database diagram</a>' : ''}
          <a href="#question">Question</a><a href="#data">Data</a><a href="#method">Method</a>
          <a href="#result">Main result</a>${hasExplorer ? '<a href="#explore">Explore the data</a>' : ''}
          ${project.conclusion ? '<a href="#conclusion">Conclusion</a>' : ''}
          <a href="#learned">What I learned</a>${project.credit ? '<a href="#team">Team</a>' : ''}<a href="#reproduce">Code and data</a>
        </nav>
      </aside>
      <div class="detail-content">
        ${block('Question', project.question, 'question')}
        ${block('Data', project.data, 'data')}
        ${block('Method', project.method, 'method')}
        <section id="result" class="text-block">
          <h2>Main result</h2>
          <p>${e(project.result)}</p>
          ${project.image && (!diagram || !hasExplorer) ? `<figure><img src="${safeLink(project.image)}" alt="${e(project.alt)}" loading="lazy" decoding="async"><figcaption>${e(project.caption)}</figcaption></figure>` : ''}
          ${hasExplorer ? '<div id="explore" class="explore"></div>' : ''}
          ${project.extraImage ? `<details class="extra"><summary>${e(project.extraLabel)}</summary><a href="${safeLink(project.extraImage)}"><img src="${safeLink(project.extraImage)}" loading="lazy" alt="${e(project.extraAlt)}"></a></details>` : ''}
          ${project.limit ? `<p class="note"><strong>Scope.</strong> ${e(project.limit)}</p>` : ''}
        </section>
        ${project.conclusion ? block('Conclusion', project.conclusion, 'conclusion') : ''}
        ${block('What I learned', project.learned, 'learned')}
        ${project.credit ? block('Team', project.credit, 'team') : ''}
        <section id="reproduce" class="text-block">
          <h2>Code and data</h2>
          <p>${e(project.run)}</p>
          ${project.files.length ? `<div class="download-links">${project.files.map(([label,url]) => `<a class="button outlined" href="${safeLink(url)}"${url.endsWith('.pdf') ? ' target="_blank" rel="noopener"' : url.startsWith('materials/') ? ' download' : ''}>${e(label)}</a>`).join('')}</div>` : ''}
        </section>
        <a class="next-project" href="${route(next.id)}"><span class="eyebrow">Next project</span><strong>${e(next.title)}</strong></a>
      </div>
    </div>`;
  if (hasExplorer) window.PORTFOLIO_CHARTS[id](document.querySelector('#explore'));
}

if (document.body.dataset.page === 'project') showProject();
else showHome();
