window.PORTFOLIO = {
  "profile": {
    "name": "Akniyet Baubek",
    "title": "",
    "location": "",
    "introduction": "I am a third-year Statistics and Data Science student at SDU University. I use Python, R, and SQL to prepare data, conduct statistical analyses, and evaluate predictive models against appropriate baselines. My projects cover Bayesian inference, logistic regression, web scraping, and relational database design.",
    "about": "I use data to answer practical questions and communicate findings through clear visualizations.",
    "experience": {
      "organization": "UNIGATE",
      "role": "Coordinator",
      "period": "June 2026 – October 2026",
      "details": "Alongside my coordination work, I analyzed the team’s admissions workflow and stage completion rates to identify gaps in reporting."
    },
    "skills": [
      {
        "title": "Programming & data",
        "items": [
          "Python",
          "R",
          "SQL",
          "pandas",
          "NumPy",
          "SQLite"
        ]
      },
      {
        "title": "Methods used in projects",
        "items": [
          "Data cleaning",
          "Logistic regression",
          "Bayesian inference",
          "Simulation",
          "Model evaluation"
        ]
      },
      {
        "title": "Visualization & tools",
        "items": [
          "Matplotlib",
          "Seaborn",
          "Plotly",
          "Streamlit",
          "Jupyter"
        ]
      }
    ],
    "photo": "assets/akniyet-avatar.webp",
    "links": [
      [
        "aidarovnaakniet7@gmail.com",
        "mailto:aidarovnaakniet7@gmail.com"
      ]
    ],
    "certifications": []
  },
  "projects": [
    {
      "id": "unigate",
      "title": "International Admissions Workflow at UNIGATE",
      "category": "Operations analytics",
      "course": "Unigate",
      "status": "Personal project",
      "tags": [
        "Python",
        "pandas",
        "Operations reporting"
      ],
      "tone": "blue",
      "summary": "In October 2026, I drew on my experience as an academic coordinator to analyze how the UNIGATE curator team tracked student progress and propose improvements to its day-to-day work and department-wide reporting.",
      "metric": "Oct 2026",
      "metricLabel": "Independent analysis",
      "question": "I started this project on my own to understand what was happening across the admissions curator team. Where was it easy to see a student’s next step, and where did the team need clearer statuses to follow up or report on progress?",
      "data": "I worked with internal admissions tracking sheets. This case study focuses on the 2025 and 2026 intake records. Each case tracks one student for one destination. I used intake, destination, type of support, and the recorded stages of each case, from onboarding through departure and adaptation.",
      "method": "I brought the destination sheets into a consistent format in Python and pandas. I aligned the names of equivalent fields and counted cases and unique students separately because one student could pursue several destinations.\n\nI focused the stage comparison on cases receiving full support so the same parts of the workflow applied. For each stage I counted how many cases had it marked, using the number of eligible cases for that stage as the denominator. I then looked for records where an earlier step was marked but a later status was missing, so the team could see which records needed follow-up before a deadline.",
      "result": "Onboarding was consistently recorded, while later stages had more gaps. For some cases the tracker showed that visa documents were ready but gave no clear update on what happened next. That made the visa stage a practical place to improve status tracking.",
      "conclusion": "It was usually clear whether a student had completed onboarding. The next step was harder to tell later on, especially after the visa documents were ready. Clearer visa statuses would help the team know which cases need a follow-up.",
      "learned": "I learned to define what each status means before comparing progress across teams. Counting students and destination cases separately prevented double-counting people with multiple destinations, while checking eligibility for each stage made the recorded completion rates easier to interpret. I also learned to flag a blank status for follow-up so a curator can check whether a step is still pending or the tracker needs updating.",
      "limit": "A blank field can reflect a pending step or a tracker update that is still due. The available records describe recorded progress as of the review.",
      "credit": "",
      "image": "assets/unigate.webp",
      "alt": "Reported status completion is highest for onboarding and lower for later milestones, especially the visa stage.",
      "caption": "Each bar shows the share of 2025–2026 cases receiving full support that were marked complete among cases with a known status for that milestone.",
      "files": [
        ["Public analysis notebook (.ipynb)", "materials/unigate/UNIGATE_Public_Analysis.ipynb"],
        ["Aggregate stage data (.csv)", "materials/unigate/UNIGATE_Stage_Summary.csv"],
        ["Public report (.pdf)", "materials/unigate/UNIGATE_Public_Report.pdf"]
      ],
      "run": "Save the notebook and aggregate CSV in the same folder. Run the notebook with Python 3 and Matplotlib to reproduce the stage summary and chart."
    },
    {
      "id": "football",
      "title": "Home Advantage in International Football",
      "category": "Statistical modeling",
      "course": "Bayesian Statistics",
      "status": "Team project",
      "tags": [
        "R",
        "Bayesian inference"
      ],
      "tone": "lime",
      "summary": "A Bayesian comparison of win rates at regular and neutral venues across 15,538 matches.",
      "metric": "9.48 pp",
      "metricLabel": "estimated difference in win probability",
      "question": "How much does the chance of winning differ for the first-listed team at non-neutral versus neutral venues? I compared the estimated gap with thresholds of 0, 5, and 10 percentage points.",
      "data": "The International Football Results dataset by Mart Jürisoo contains a match date, the two listed teams, their final scores, tournament, city, country, and a neutral-venue indicator. One row is one international match. I used 15,538 matches and nine variables from 2010 through 2025. The two groups contain 10,831 non-neutral matches and 4,707 neutral matches.",
      "method": "I marked a win when the listed home team scored more goals than its opponent. Draws and losses were both counted as non-wins. There were 5,489 wins at non-neutral venues and 1,939 at neutral venues. Each group has its own win probability, so I used a Binomial likelihood for the two win counts.\n\nWith a Beta(1, 1) prior, the update adds wins to the first parameter and non-wins to the second. This gives Beta(5490, 5343) and Beta(1940, 2769) posteriors. I subtracted paired posterior draws to estimate the gap and used the simulated distribution to form a 95% credible interval. I also estimated the chances that the gap exceeded 0, 5, and 10 percentage points.\n\nI repeated the calculation under Beta(2, 2) and Beta(20, 30) to check how the prior changes the answer. In the report, I compared annual rates with replicated seasons to check how well the pooled model captures year-to-year variation. The chart lets you vary the prior and threshold and compare the raw rates separately.",
      "result": "The estimated win probability was 9.48 percentage points higher at non-neutral venues, with a 95% credible interval of 7.77 to 11.16 points in the original analysis. A positive gap was highly probable, while the probability of a gap above 10 points was about 27%.",
      "conclusion": "In this dataset, the first-listed team was about 9.5 percentage points more likely to win at non-neutral venues. A gap above five points was very likely, and a gap above ten points had about a one-in-four chance. Differences in the teams and tournaments may explain part of the gap.",
      "learned": "I learned to choose a threshold with practical meaning before interpreting a posterior probability. Using the credible interval together with the 5- and 10-point thresholds helped me explain both the plausible size of the difference and the chance of exceeding a specific target. Checking annual patterns showed me how much variation between seasons a single overall estimate can hide.",
      "limit": "This is a comparison of the matches in the dataset. Repeated teams, strength of opposition, and the mix of tournaments can affect the estimates.",
      "credit": "Akniyet Baubek, Beisen Akan, Belgibek Dana, and Duisen Daulet.",
      "image": "assets/football.webp",
      "alt": "Distribution of the estimated win probability gap in percentage points, centered near 9.48 and marked at 10.",
      "caption": "The original group analysis shows the range of plausible gaps. About 27% of the distribution lies above 10 percentage points.",
      "files": [
        [
          "Download Bayesian_Statistics.zip",
          "materials/football/Bayesian_Statistics.zip"
        ]
      ],
      "run": "The archive contains the R analysis, match data, report, and figures."
    },
    {
      "id": "cinema",
      "title": "Absolute Cinema",
      "category": "Exploratory analysis",
      "course": "Algorithms and Programming",
      "status": "Team project",
      "tags": [
        "Python",
        "pandas",
        "Beautiful Soup",
        "Streamlit"
      ],
      "tone": "blue",
      "summary": "An exploratory study of IMDb ratings, country representation, and video formats in the LordFilm catalog.",
      "metric": "6.04 / 10",
      "metricLabel": "mean IMDb rating in the LordFilm sample",
      "question": "How do film counts and IMDb ratings vary by country, and what do video format, title length, genre count, and release year tell us about those ratings? Can we use these features to predict the IMDb rating of an individual film?",
      "data": "The original LordFilm scrape contained 9,971 catalog entries and 10 variables. After cleaning, 7,119 titles and 14 variables remained. One row represents a title, with fields such as IMDb score, release year, country, genre, description, and video format. The interactive explorer also includes a separate cleaned Kinogo snapshot with 9,668 titles and 13 variables.",
      "method": "We collected title and catalog metadata with requests and Beautiful Soup. We removed entries with missing titles or genres and excluded zero IMDb scores. We grouped titles by their first listed country, compared counts and average scores, and examined yearly averages, video formats, and the linear relationships between ratings and numeric features.",
      "result": "About 60% of the 7,119 IMDb scores fell between 5.5 and 7.5, and the overall mean was 6.04 out of 10. Full HD accounted for 76% of the listings. The dashboard also shows how average ratings changed by release year and how widely scores varied among films with similar title lengths.",
      "conclusion": "The United States accounted for the most titles in the catalog and averaged 5.99 out of 10. France and Japan were represented by far fewer films and averaged 6.28 and 6.25, respectively.\n\nThe catalog was concentrated in what we called the “6.5 Gray Zone,” the middle of the rating scale. Title length, release year, and genre count each had only a weak linear relationship with a film’s score.\n\nFull HD was the standard format in this sample. Films in Full HD still received a wide range of ratings.\n\nOur ARIMA model used past yearly averages to forecast that average IMDb ratings would stay near 6 out of 10. Predicting a single film’s score from the features we studied remained difficult.",
      "learned": "I learned to compare how many films each country had in the catalog alongside their ratings, and to check whether a pattern in the averages also appears at the individual title level. I used a histogram to see where scores cluster and a scatterplot to check how ratings vary with title length. The wide range of scores among Full HD titles made me more careful about using video format to predict audience ratings. Working with ARIMA taught me to explain the forecast at the level it was built for, which in this project was the yearly average IMDb rating.",
      "limit": "The findings describe the LordFilm sample. Country counts refer to titles listed in the catalog, grouped by the first listed country.",
      "credit": "Akniyet Baubek, Kalmuldiyeva Malika, and Kurmanbekova Aisana.",
      "image": "assets/cinema-summary-dashboard.png",
      "alt": "Four charts showing the distribution of IMDb ratings, average ratings by release year, counts by video format, and IMDb ratings by title length.",
      "caption": "Summary Dashboard Figure from the original notebook. The four panels show the distribution of IMDb ratings, average ratings by release year, counts by video format, and ratings by title length.",
      "files": [
        [
          "Download SDS106_project_absolute_cinema.zip",
          "materials/cinema/SDS106_project_absolute_cinema.zip"
        ],
        [
          "Download SDS106_SLIDES.pptx",
          "materials/cinema/SDS106_SLIDES.pptx"
        ]
      ],
      "run": "The archive contains the original notebooks, datasets, report, and storytelling PDF. The PowerPoint presentation is available separately."
    },
    {
      "id": "chicago",
      "title": "Arrests in Chicago Crime Data",
      "category": "Statistical modeling",
      "course": "Modern Regression Analysis",
      "status": "Personal project",
      "tags": [
        "Python",
        "scikit-learn",
        "Logistic regression"
      ],
      "tone": "lavender",
      "summary": "Comparing logistic regression models and looking past accuracy when arrests are uncommon.",
      "metric": "33.2%",
      "metricLabel": "of recorded arrests identified",
      "question": "Which features of a reported incident are associated with a recorded arrest, and how well does logistic regression identify the records that include one?",
      "data": "The source is Chicago Data Portal’s Crimes – 2001 to Present. The homework snapshot contains 13,746 incident reports from October 19 through November 11, 2026. One row is one reported incident. The public extract has eight columns: a snapshot row number, the arrest flag, and six inputs for incident type, location description, police district, domestic flag, latitude and longitude.",
      "method": "I coded whether each incident had a recorded arrest as 0 or 1. I filled missing location text with a separate “Unknown” label and missing coordinates with medians. I grouped infrequent incident and location categories under “Other” and turned categories into indicator columns. The full model uses 51 columns after encoding.\n\nI used logistic regression because it estimates a probability for a binary outcome. A simple two-feature model used narcotics and weapons-violation indicators. I compared it with the full model to see what the additional inputs gained. I fit the models on 70% of the data using an arrest-stratified split and kept 30% for evaluation. I fit the scaler on training rows and used it for the full model and the regularized variants so the penalty would operate on comparable units. I also tested three regularization settings to see how shrinking coefficients changed recall and false positives.\n\nThe threshold explorer uses the original full model’s test probabilities. It changes which probabilities count as predicted arrests without refitting the model. Use the confusion matrix to see how the four counts change, then compare precision and recall.",
      "result": "At a 0.50 cutoff, the full model reached 89.6% test accuracy, against 86.1% from always predicting no recorded arrest. Its recall was 33.2%, so it flagged about one in three incidents that had a recorded arrest. Lowering the cutoff changes how many actual arrests are flagged and how many reports are flagged incorrectly.",
      "conclusion": "Narcotics and weapons violations had some of the highest rates of recorded arrests in this sample. At the chosen cutoff, logistic regression identified about one in three reports with a recorded arrest.",
      "learned": "I learned to read the confusion matrix before deciding whether a classifier performs well on an imbalanced dataset. When recorded arrests are uncommon, high overall accuracy can coexist with low recall. Exploring the threshold showed me how to assess the trade-off between missing a recorded arrest and incorrectly flagging an incident.",
      "limit": "The snapshot covers about three weeks, and an arrest can be recorded later. The original exercise chose frequent categories and filled missing fields before splitting, so a follow-up evaluation should fit these steps within the training data.",
      "credit": "",
      "image": "assets/chicago.webp",
      "alt": "Horizontal bar chart showing how frequently arrests were recorded for different crime types in the project data.",
      "caption": "Share of incidents with a recorded arrest, grouped by reported crime type in the homework dataset.",
      "files": [
        [
          "Download Crimes.zip",
          "materials/chicago/Crimes.zip"
        ]
      ],
      "run": "The archive contains the original analysis notebook, incident dataset, and report."
    },
    {
      "id": "esports",
      "title": "CS:GO Esports Database",
      "category": "Databases",
      "course": "Database Management Systems",
      "status": "Team project",
      "tags": [
        "SQL",
        "SQLite",
        "Data modeling"
      ],
      "tone": "blue",
      "summary": "Using a relational esports database to trace tournament payouts to teams and compare winner and runner-up shares.",
      "metric": "70.5%",
      "metricLabel": "share of recorded prize money going to winners",
      "question": "Who takes the prize money, and how does the winner’s share of recorded payouts vary by tournament and year?",
      "data": "This is a simulated CS:GO competition database built for a database design course. The full schema has 17 tables. This analysis uses all 170 rows from Prize, where each row records one team’s placement and payout at a tournament. The reproducible extract has five Prize columns, three Tournament columns covering 100 events, and two Team columns covering 120 teams.",
      "method": "We designed the database to store each tournament and team once. Prize links those entities with a tournament ID and a team ID, so a team can have different results at different events. A SQL join attaches the tournament name and year and the team name to each payout. I checked that the joins retained all 170 prize records.\n\nI treated placement 1 as the winner and summed the recorded amounts by finishing position. For a selected year or event, the winner’s share is the recorded first-place payout divided by the sum of all recorded payouts for that selection. I keep absent payout rows outside the calculation. A tournament can have a reported winner and no recorded runner-up payout. The event chart lets you examine those differences before comparing shares.",
      "result": "First place accounted for $19.68 million of the $27.91 million in recorded prize payouts, or 70.5%. The database lists a first-place row for all 100 tournaments and a second-place row for only 60, so the overall percentage describes the recorded payouts.",
      "conclusion": "Winners took about 70% of the prize money recorded in the database. Their share was about 75% at the Shanghai Major and 50% at the Esports World Cup, both in 2024. Across recorded events, it was about 74% in 2023 and 64% in 2024.",
      "learned": "I learned to identify what each row represents before joining tables and totaling prize amounts. Joining at the level of each payout helps keep the same award from being counted more than once. Checking which finishing positions were recorded taught me to report the winner’s share alongside payout coverage, so readers know which records make up the total.",
      "limit": "The sample simulates the esports ecosystem. Amounts are in USD, and comparisons use recorded prize rows rather than announced prize pools.",
      "credit": "Akniyet Baubek, Aidarbek Mukhammedgali, Yerzatkhan Tomiris, and Mederbay Yergali.",
      "image": "assets/esports.webp",
      "alt": "Bar chart of map appearances with Mirage at 28, Dust II at 27, and Nuke at 16.",
      "caption": "An appearance is one map record within a match. Counts are taken from the course database.",
      "files": [
        [
          "Download Database.zip",
          "materials/esports/Database.zip"
        ]
      ],
      "run": "The archive contains the schema and queries, database, entity–relationship diagram, and reports.",
      "diagram": {
        "image": "assets/csgo-erd.png",
        "alt": "Akniyet’s original entity–relationship diagram for the CS:GO database, linking players, teams, organizations, tournaments, matches, maps, and prizes.",
        "description": "I designed this diagram to show how players, teams, organizations, tournaments, matches, and maps connect. The linking entities track roster history and tournament participation, and separate records capture match statistics and prize payouts."
      }
    }
  ]
};
