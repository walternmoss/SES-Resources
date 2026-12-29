# Stoic Essential Studies (SES) — Resource Hub

An evergreen, open-access, and portable static reference site built for **College of Stoic Philosophers (CoSP)** mentors and **Stoic Essential Studies (SES)** cohorts.

* **Live Site:** `https://walternmoss.github.io/SES-Resources/`
* **Source Repository:** `https://github.com/walternmoss/SES-Resources`
* **Companion Lexicon & Flashcards App:** `https://walternmoss.github.io/stoic_lexicon/`

---

## 1. Architectural Overview

This site is compiled via a **static-site pipeline** using **MkDocs** and **Material for MkDocs**, deployed automatically via **GitHub Actions** to **GitHub Pages**.

* **Zero Server-Side Dependencies:** When `mkdocs build --strict` runs, all Markdown pages, custom typography, JavaScript helpers, and SVG diagrams compile into a self-contained static folder (`site/`) of standard HTML, CSS, JavaScript, and SVG files.
* **Evergreen, Cohort-Agnostic Design:** Content is organized by philosophical domain and reference utility rather than tied to specific cohort dates or week-by-week syllabus schedules.
* **Decoupled Interactive Lexicon:** Rather than maintaining duplicate vocabulary tables inside this repository, the **Stoic Lexicon & Flashcards** application is hosted separately at `https://walternmoss.github.io/stoic_lexicon/` (offering Greek and Latin vocabulary, audio pronunciations, domain filters, and offline flashcard decks). Both `docs/index.md` and the `Study & Reference` navigation tab link directly to it, and external links open in a new browser tab so students keep their place in the hub.

---

## 2. Repository Structure

```text
SES-Resources/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Automated CI/CD build & deploy to GitHub Pages
├── docs/
│   ├── index.md                        # Home page (Language & Writing Toolkit, Theory & Reference overviews)
│   ├── assets/
│   │   ├── css/
│   │   │   └── extra.css               # Noto Serif + Gentium Plus fonts & custom callouts
│   │   ├── js/
│   │   │   └── external-links.js       # Opens all external HTTP(S) links in a new tab
│   │   └── images/
│   │       ├── favicon.svg             # Custom Stoa colonnade favicon & header logo
│   │       ├── walled-orchard-egg.svg  # Classical organic metaphors diagram
│   │       └── hierocles-circles.svg   # Concentric circles of oikeiōsis (Ethics page)
│   ├── theory/
│   │   ├── three-topoi.md              # Overview of Logic, Physics, Ethics & pedagogical order tabs
│   │   ├── stoic-logic.md              # Epistemology, impressions, assent & propositional logic
│   │   ├── stoic-physics.md            # Logos, pneuma, tonos, providence & determinism
│   │   └── stoic-ethics.md             # Virtue, indifferents, passions & Hierocles's circles
│   └── reference/
│       ├── writing-guide.md            # Primary-source citation conventions & reflection tips
│       ├── primary-sources.md          # Open-access digital texts & recommended modern editions
│       ├── textual-transmission.md     # How surviving Stoic texts reached the modern era
│       └── resources.md                # Recommended Resources, A New Stoic Handbook, MIT Classics & CoSP links
├── mkdocs.yml                          # Master site configuration, navigation, palette & plugins
├── requirements.txt                    # Python dependency pin (`mkdocs-material`)
└── README.md                           # Project documentation & rebuild guide