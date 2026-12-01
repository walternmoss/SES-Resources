# Stoic Essential Studies (SES) — Resource Hub

An evergreen, open-access, and portable static reference site built for **College of Stoic Philosophers (CoSP)** mentors and **Stoic Essential Studies (SES)** cohorts.

* **Live Site:** `https://walternmoss.github.io/SES-Resources/`
* **Source Repository:** `https://github.com/walternmoss/SES-Resources`

---

## 1. Architectural Overview

This site is compiled via a **static-site pipeline** using **MkDocs** and **Material for MkDocs**, deployed automatically via **GitHub Actions** to **GitHub Pages**.

* **Zero Server-Side Dependencies:** When `mkdocs build --strict` runs, all Markdown pages, interactive flashcard widgets, custom typography, and SVG diagrams compile into a self-contained static folder (`site/`) of standard HTML, CSS, JavaScript, and SVG files.
* **Evergreen, Cohort-Agnostic Design:** Content is organized by philosophical domain and reference utility rather than tied to specific cohort dates or week-by-week syllabus schedules.
* **Pedagogical Separation of Languages:** Greek (41 terms) and Latin (28 terms) technical vocabularies are housed in separate lexicons and interactive flashcard decks so students can master each tradition's terminology without cognitive overload.

---

## 2. Repository Structure

```text
SES-Resources/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # Automated CI/CD build & deploy to GitHub Pages
├── docs/
│   ├── index.md                        # Home page & quick-start orientation
│   ├── assets/
│   │   ├── css/
│   │   │   └── extra.css               # Noto Serif + Gentium Plus fonts & custom callouts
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
│       ├── greek-lexicon.md            # 41 Stoic Greek terms + prefix/gender morphology primer
│       ├── flashcards.md               # Interactive 41-card Greek flashcard drill deck
│       ├── latin-lexicon.md            # 28 Stoic Latin terms (Cicero & Seneca) + Greek equivalents
│       ├── latin-flashcards.md         # Interactive 28-card Latin flashcard drill deck
│       ├── writing-guide.md            # Primary-source citation conventions & reflection tips
│       ├── primary-sources.md          # Open-access digital texts & recommended modern editions
│       ├── textual-transmission.md     # How surviving Stoic texts reached the modern era
│       └── resources.md                # CoSP community links, podcasts & further reading
├── mkdocs.yml                          # Master site configuration, navigation, palette & plugins
├── requirements.txt                    # Python dependency pin (`mkdocs-material`)
└── README.md                           # Project documentation & rebuild guide
```

---

## 3. Core Configuration (`mkdocs.yml`)

`mkdocs.yml` acts as the master blueprint controlling navigation, theme palette, custom icons, and Markdown extensions:

* **Theme & Branding:** Uses `material` with light (`brown` / `deep orange`) and dark (`slate` / `brown` / `amber`) palettes, `Inter` + `JetBrains Mono` UI fonts, and `assets/images/favicon.svg` for both browser tabs and the top-left header logo.
* **Navigation Features:** `navigation.tabs`, `navigation.tabs.sticky`, `navigation.sections`, `navigation.expand`, `navigation.top`, `navigation.indexes`, `toc.follow`, and client-side `search` (`/` or `Cmd+K`).
* **Markdown Extensions:**
  * `admonition` & `pymdownx.details` — Collapsible primers (such as the Greek prefix/gender primer) and callout boxes.
  * `pymdownx.tabbed` (`alternate_style: true`) — Compiles `=== "Tab Title"` blocks into interactive content tabs.
  * `md_in_html` & `attr_list` — Allows `<span class="grc" lang="grc">` polytonic Greek spans and self-contained HTML/CSS/JS flashcard widgets inside Markdown files.

---

## 4. Custom Styling & Interactive Widgets

### Typography (`docs/assets/css/extra.css`)
* Loads **Noto Serif** for headings and **Gentium Plus** for `.grc` polytonic Greek text so breathing marks, accents, and iota subscripts render cleanly across operating systems.

### Self-Contained Flashcard Widgets (`flashcards.md` & `latin-flashcards.md`)
* Built with vanilla HTML, CSS 3D card-flip transforms (`rotateY(180deg)`), and zero external JavaScript libraries.
* Supports keyboard navigation (`Space`/`Enter` to flip, `←`/`→` arrows to step), category filtering across the three Stoic domains, deck shuffling, and session mastery tracking.
* Filter button counts update dynamically from the `CARDS` array in each file—adding or removing a card object automatically updates the UI counters.

---

## 5. Local Development & Rebuild Instructions

If you ever need to set up this project from scratch on a new machine:

### Step 1: Clone the Repository & Create a Virtual Environment
```zsh
git clone https://github.com/walternmoss/SES-Resources.git
cd SES-Resources
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install mkdocs-material
```
*(Or install from the pinned requirements file: `pip install -r requirements.txt`)*

### Step 2: Preview Locally with Live Reload
```zsh
source .venv/bin/activate
mkdocs serve
```
Open `http://127.0.0.1:8000/SES-Resources/` in your browser. Any edits saved to `.md` or `.yml` files reload immediately.

### Step 3: Validate & Publish Updates
```zsh
mkdocs build --strict
git add .
git commit -m "Describe your update"
git push
```
* **Note on `--strict`:** MkDocs will halt the build if any internal link or section anchor (`#...`) is broken, preventing broken links from deploying live.

---

## 6. Automated Deployment & Host Portability

### GitHub Actions Pipeline (`.github/workflows/deploy.yml`)
Every push to `main` triggers an Ubuntu runner that checks out the repository, installs `mkdocs-material`, runs `mkdocs build --strict`, and publishes the resulting `site/` artifact to GitHub Pages within ~60–90 seconds.

### Moving to Another Web Host
Because `mkdocs build --strict` outputs a pure static `site/` directory:
1. **Static File Servers / LMS / Netlify Drop:** Run `mkdocs build --strict` locally and upload the contents of the `site/` folder to any standard web server.
2. **Git-Connected Static Hosts (Cloudflare Pages, Netlify, Render):** Connect the `walternmoss/SES-Resources` repository with build command `mkdocs build` and output directory `site`.