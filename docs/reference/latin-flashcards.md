# Stoic Latin Terminology Flashcards

Drill **29 essential Stoic Latin terms** from Cicero and Seneca alongside their Greek equivalents.

* **Flip a card:** Click anywhere on the card or press `Space` / `Enter`.
* **Navigate:** Use the `←` and `→` arrow keys or the buttons below the card.
* **Filter:** Focus on **Psychology & Epistemology**, **Ethics & Duty**, or **Physics & Providence**.

*(For full side-by-side reference tables and high-frequency Latin phrases, see the **[Stoic Latin Lexicon](latin-lexicon.md)**.)*

<div id="ses-latin-fc-app" class="ses-fc-container">
  <div class="ses-fc-toolbar">
    <div class="ses-fc-filters" role="group" aria-label="Filter Latin flashcards by category">
      <button type="button" class="ses-fc-btn active" data-filter="all">All (29)</button>
      <button type="button" class="ses-fc-btn" data-filter="psychology">Psychology &amp; Epistemology (10)</button>
      <button type="button" class="ses-fc-btn" data-filter="ethics">Ethics &amp; Duty (12)</button>
      <button type="button" class="ses-fc-btn" data-filter="physics">Physics &amp; Providence (7)</button>
    </div>
    <div class="ses-fc-actions">
      <button type="button" id="ses-fc-shuffle" class="ses-fc-btn" title="Shuffle current deck">Shuffle</button>
      <button type="button" id="ses-fc-reset" class="ses-fc-btn" title="Reset mastery progress">Reset</button>
    </div>
  </div>

  <div class="ses-fc-status">
    <span id="ses-fc-counter">Card 1 of 29</span>
    <span id="ses-fc-mastered-count">Mastered: 0 / 29</span>
  </div>

  <div id="ses-fc-card" class="ses-fc-card" tabindex="0" role="button" aria-label="Flashcard. Press Space or click to flip.">
    <div class="ses-fc-inner">
      <div class="ses-fc-face ses-fc-front">
        <span id="ses-fc-badge" class="ses-fc-badge">Psychology &amp; Epistemology</span>
        <div id="ses-fc-latin" class="ses-fc-latin">animus / mens</div>
        <div id="ses-fc-greek-eq" class="ses-fc-greek-eq grc" lang="grc">ψυχή / νοῦς (psychē / nous)</div>
        <div class="ses-fc-hint">Click card or press Space to flip</div>
      </div>
      <div class="ses-fc-face ses-fc-back">
        <div id="ses-fc-meaning" class="ses-fc-meaning">The rational soul and governing mind</div>
        <div id="ses-fc-detail" class="ses-fc-detail">In Seneca, animus denotes the rational soul and moral character, while anima refers more broadly to vital breath.</div>
        <div id="ses-fc-trap" class="ses-fc-trap"><strong>Translation Trap:</strong> Translating animus simply as 'spirit' or 'mood' misses its concrete cognitive and moral agency.</div>
      </div>
    </div>
  </div>

  <div class="ses-fc-controls">
    <button type="button" id="ses-fc-prev" class="ses-fc-nav-btn">&larr; Previous</button>
    <button type="button" id="ses-fc-master-btn" class="ses-fc-master-btn">Mark Mastered</button>
    <button type="button" id="ses-fc-next" class="ses-fc-nav-btn">Next &rarr;</button>
  </div>
</div>

<style>
  .ses-fc-container {
    margin: 1.5rem 0 2.25rem;
    padding: 1.25rem;
    border: 1px solid var(--md-default-fg-color--lightest, #dcd3c6);
    border-radius: 10px;
    background: var(--md-code-bg-color, #faf8f5);
  }
  .ses-fc-toolbar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.85rem;
  }
  .ses-fc-filters, .ses-fc-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
  .ses-fc-btn {
    padding: 0.3rem 0.65rem;
    font-size: 0.78rem;
    font-weight: 600;
    border-radius: 6px;
    border: 1px solid var(--md-default-fg-color--lighter, #bfb5a8);
    background: var(--md-default-bg-color, #ffffff);
    color: var(--md-typeset-color, #2c2520);
    cursor: pointer;
    transition: all 0.15s ease;
  }
  .ses-fc-btn:hover {
    border-color: var(--md-primary-fg-color, #6d4c41);
  }
  .ses-fc-btn.active {
    background: var(--md-primary-fg-color, #6d4c41);
    color: var(--md-primary-bg-color, #ffffff);
    border-color: var(--md-primary-fg-color, #6d4c41);
  }
  .ses-fc-status {
    display: flex;
    justify-content: space-between;
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--md-default-fg-color--light, #6b5e53);
    margin-bottom: 0.65rem;
  }
  .ses-fc-card {
    perspective: 1000px;
    min-height: 245px;
    cursor: pointer;
    outline: none;
  }
  .ses-fc-card:focus-visible .ses-fc-face {
    box-shadow: 0 0 0 3px var(--md-accent-fg-color, #d84315);
  }
  .ses-fc-inner {
    position: relative;
    width: 100%;
    min-height: 245px;
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    transform-style: preserve-3d;
  }
  .ses-fc-card.flipped .ses-fc-inner {
    transform: rotateY(180deg);
  }
  .ses-fc-face {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 1.5rem;
    border-radius: 10px;
    border: 1.5px solid var(--md-default-fg-color--lightest, #dcd3c6);
    background: var(--md-default-bg-color, #ffffff);
    box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06);
  }
  .ses-fc-back {
    transform: rotateY(180deg);
    align-items: flex-start;
    text-align: left;
    justify-content: space-between;
  }
  .ses-fc-badge {
    position: absolute;
    top: 0.85rem;
    right: 0.95rem;
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    padding: 0.18rem 0.55rem;
    border-radius: 999px;
    background: rgba(109, 76, 65, 0.12);
    color: var(--md-primary-fg-color, #6d4c41);
  }
  .ses-fc-latin {
    font-family: 'Noto Serif', Georgia, serif;
    font-size: 2.05rem;
    font-weight: 600;
    font-style: italic;
    line-height: 1.3;
    margin-bottom: 0.3rem;
  }
  .ses-fc-greek-eq {
    font-size: 1.02rem;
    color: var(--md-default-fg-color--light, #6b5e53);
  }
  .ses-fc-hint {
    position: absolute;
    bottom: 0.75rem;
    font-size: 0.75rem;
    color: var(--md-default-fg-color--light, #8a7d72);
  }
  .ses-fc-meaning {
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--md-primary-fg-color, #5d4037);
    margin-bottom: 0.45rem;
  }
  .ses-fc-detail {
    font-size: 0.92rem;
    line-height: 1.5;
    margin-bottom: 0.6rem;
  }
  .ses-fc-trap {
    width: 100%;
    font-size: 0.84rem;
    line-height: 1.45;
    padding: 0.55rem 0.75rem;
    border-left: 3px solid var(--md-accent-fg-color, #d84315);
    background: rgba(216, 67, 21, 0.07);
    border-radius: 0 6px 6px 0;
  }
  .ses-fc-controls {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.65rem;
    margin-top: 0.85rem;
  }
  .ses-fc-nav-btn, .ses-fc-master-btn {
    padding: 0.45rem 0.95rem;
    font-size: 0.85rem;
    font-weight: 600;
    border-radius: 6px;
    border: 1px solid var(--md-default-fg-color--lighter, #bfb5a8);
    background: var(--md-default-bg-color, #ffffff);
    color: var(--md-typeset-color, #2c2520);
    cursor: pointer;
  }
  .ses-fc-nav-btn:hover, .ses-fc-master-btn:hover {
    border-color: var(--md-primary-fg-color, #6d4c41);
  }
  .ses-fc-master-btn.mastered {
    background: #558b2f;
    color: #ffffff;
    border-color: #558b2f;
  }
</style>

<script>
(function() {
  const CARDS = [
    // Psychology & Epistemology (10)
    { latin: "animus / mens", greekEq: "ψυχή / νοῦς (psychē / nous)", cat: "psychology", label: "Psychology & Epistemology", meaning: "The rational soul and governing mind", detail: "In Seneca, animus denotes the rational soul and moral character, while anima refers more broadly to vital breath.", trap: "Translating animus simply as 'spirit' or 'mood' misses its concrete cognitive and moral agency." },
    { latin: "principale", greekEq: "ἡγεμονικόν (hēgemonikon)", cat: "psychology", label: "Psychology & Epistemology", meaning: "The command center / ruling faculty of the soul", detail: "Cicero's and Seneca's rendering of the hēgemonikon—the executive seat of reason, impression-testing, and assent (De Natura Deorum 2.29; Epistles 92.1).", trap: "Emphasizes sovereignty and self-command rather than passive cognition." },
    { latin: "voluntas / propositum", greekEq: "προαίρεσις / βούλησις (prohairesis / boulēsis)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Moral will and settled purpose", detail: "Seneca uses voluntas and propositum to describe our deliberate, self-determining moral orientation (Epistles 95.57).", trap: "Unlike modern notions of arbitrary willpower, Stoic voluntas is rational commitment aligned with truth." },
    { latin: "visum / species", greekEq: "φαντασία (phantasia)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Impression / mental presentation", detail: "Cicero's translation of phantasia (Academica 1.40)—any sensory or intellectual appearance presented to the mind prior to judgment.", trap: "Visum covers internal thoughts and value appearances, not merely visual eyesight." },
    { latin: "comprehensio / perceptio", greekEq: "κατάληψις (katalēpsis)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Cognitive grasp", detail: "Zeno's closed-fist metaphor rendered into Latin by Cicero (Academica 2.145)—the mind's firm, accurate grasp of a cataleptic impression.", trap: "Not casual awareness, but an unerring cognitive grip on reality." },
    { latin: "assensio / approbatio", greekEq: "συγκατάθεσις (synkatathesis)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Assent", detail: "The voluntary act of endorsing an impression as true (Academica 2.37).", trap: "Impressions strike us involuntarily (ictus), but assensio is always within our rational control." },
    { latin: "impetus / adpetitio", greekEq: "ὁρμή (hormē)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Impulse / instinctive drive toward action", detail: "The soul's practical movement toward acting once assent has been given to a judgment (De Finibus 3.23; Seneca, Epistles 113.18).", trap: "In English 'impetuous' means rash; in Stoic Latin impetus (and Cicero's adpetitio) is the motivational drive linking judgment to action." },
    { latin: "adfectus", greekEq: "πάθος (pathos)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Irrational passion", detail: "Seneca's primary term in De Ira (On Anger) for destructive, excessive emotions caused by false value judgments.", trap: "Do not confuse with modern English 'affection' (warm fondness); in Seneca, adfectus means a diseased, runaway passion." },
    { latin: "ira", greekEq: "ὀργή / θυμός (orgē / thymos)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Anger (the archetypal passion)", detail: "Analyzed at length in Seneca's De Ira (On Anger)—defined by the Stoics as a voluntary desire to avenge a perceived injury.", trap: "Seneca insists anger cannot be 'moderated' once assented to; it must be prevented at the stage of initial impression." },
    { latin: "tranquillitas", greekEq: "εὐθυμία / ἀπάθεια (euthymia / apatheia)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Tranquility of mind / equanimity", detail: "Steady inner equilibrium free from the turbulence of fear, anger, and restless desire (Seneca, De Tranquillitate Animi).", trap: "Not sluggish passivity; Seneca compares tranquillitas to a clear, steady voyage under full sail." },

    // Ethics & Duty (12)
    { latin: "virtus (pl. virtutes)", greekEq: "ἀρετή (aretē)", cat: "ethics", label: "Ethics & Duty", meaning: "Virtue / moral excellence", detail: "The sole intrinsic Good (summum bonum), unified across the four virtutes: prudentia (wisdom), fortitudo (courage), iustitia (justice), and temperantia (moderation).", trap: "Derived from vir ('man/hero'), virtus originally meant martial valor before Cicero and Seneca broadened it into universal moral excellence." },
    { latin: "honestum (honestus, -a, -um)", greekEq: "καλόν / ἀγαθόν (kalon / agathon)", cat: "ethics", label: "Ethics & Duty", meaning: "The morally noble / honorable", detail: "Cicero's signature term (De Finibus 3, De Officiis 1) for what is admirable and choiceworthy purely for its own sake; gender endings (-us, -a, -um) parallel Greek kalos/kalē/kalon.", trap: "Far broader than English 'honesty' (telling the truth); honestum encompasses the entirety of moral nobility." },
    { latin: "turpe / malum", greekEq: "αἰσχρόν / κακόν (aischron / kakon)", cat: "ethics", label: "Ethics & Duty", meaning: "Moral baseness / vice / evil", detail: "The only genuine evil (malum) capable of harming a human being.", trap: "Poverty, exile, and physical pain are incommoda (disadvantages), never truly mala (moral evils)." },
    { latin: "prudentia / sapientia", greekEq: "φρόνησις / σοφία (phronēsis / sophia)", cat: "ethics", label: "Ethics & Duty", meaning: "Practical wisdom / comprehensive wisdom", detail: "Prudentia is practical moral discernment of what to seek and avoid; sapientia is the perfected wisdom of the Sage concerning things divine and human.", trap: "Prudentia is active ethical judgment, not timid self-protective caution." },
    { latin: "vita beata", greekEq: "εὐδαιμονία (eudaimonia)", cat: "ethics", label: "Ethics & Duty", meaning: "Human flourishing / the blessed life", detail: "The supreme goal (finis bonorum) achieved through virtue alone (Seneca, De Vita Beata; Cicero, Tusculan Disputations 5).", trap: "Beata means flourishing and complete, not merely feeling cheerful." },
    { latin: "indifferentia / media", greekEq: "ἀδιάφορα (adiaphora)", cat: "ethics", label: "Ethics & Duty", meaning: "Indifferents", detail: "Externals lying between virtue and vice that neither make a life happy nor miserable in themselves (De Finibus 3.53).", trap: "Not useless; indifferents are the indispensable field in which virtus operates." },
    { latin: "praeposita / reiecta", greekEq: "προηγμένα / ἀποπροηγμένα (proēgmena / apoproēgmena)", cat: "ethics", label: "Ethics & Duty", meaning: "Preferred / Dispreferred indifferents", detail: "Cicero's paired terms (De Finibus 3.51–52) for externals carrying positive selective value (aestimatio) versus negative value.", trap: "Rational to prefer when consistent with honestum, never to be clung to at the expense of character." },
    { latin: "officium (pl. officia)", greekEq: "καθῆκον (kathēkon)", cat: "ethics", label: "Ethics & Duty", meaning: "Appropriate action / obligation / duty", detail: "Cicero's rendering of kathēkon in De Officiis (On Duties)—actions justified by reason and our social roles.", trap: "Cicero's translation infuses the Greek term with Roman civic obligation and public service." },
    { latin: "recte factum", greekEq: "κατόρθωμα (katōrthōma)", cat: "ethics", label: "Ethics & Duty", meaning: "Perfected right action", detail: "An officium performed from a completely perfected, unshakeable virtuous character (De Finibus 3.24).", trap: "Distinguished from ordinary officium by the Sage's perfected internal moral state." },
    { latin: "proficiens", greekEq: "προκόπτων (prokoptōn)", cat: "ethics", label: "Ethics & Duty", meaning: "Moral progressor", detail: "Seneca's term (Epistles 75.8–14) for the committed student of philosophy advancing toward wisdom without yet being a Sage.", trap: "Stoicism is built for proficientes; progressing steadily is the normal human path." },
    { latin: "sapiens", greekEq: "σοφός (sophos)", cat: "ethics", label: "Ethics & Duty", meaning: "The Stoic Sage", detail: "The ideal exemplar of perfected reason, inner freedom, and unshakeable virtue (De Constantia Sapientis).", trap: "Functions as a regulative ideal showing what complete rational consistency looks like." },
    { latin: "conciliatio / commendatio", greekEq: "οἰκείωσις (oikeiōsis)", cat: "ethics", label: "Ethics & Duty", meaning: "Appropriation / natural affinity", detail: "Cicero's rendering of oikeiōsis (De Finibus 3.16–21)—nature's instinctual bonding of a creature to itself and outward to family and all humanity.", trap: "Grounds Stoic justice in natural human sociability rather than mere self-interest." },

    // Physics & Providence (7)
    { latin: "ratio", greekEq: "Λόγος (Logos)", cat: "physics", label: "Physics & Providence", meaning: "Cosmic and human Reason", detail: "Both the divine rational principle ordering the universe and the rational faculty shared by gods and humans (Seneca, Epistles 66.12, 92.27).", trap: "Connects human reasoning directly to cosmic law (lex naturae)." },
    { latin: "natura", greekEq: "φύσις (physis)", cat: "physics", label: "Physics & Providence", meaning: "Nature (cosmic and human)", detail: "The living, rationally ordered cosmos and the specific rational constitution of human beings (secundum naturam vivere, 'living according to Nature').", trap: "Means aligning with cosmic order and human rationality, not merely 'spending time outdoors.'" },
    { latin: "mundus", greekEq: "κόσμος (kosmos)", cat: "physics", label: "Physics & Providence", meaning: "The ordered universe / shared cosmic city", detail: "Emphasizes the beauty, rational architecture, and unity of the cosmos as the common home of gods and humans (De Natura Deorum 2.154).", trap: "Not 'worldly vanity' in the later ecclesiastical sense—mundus is the divine rational cosmos." },
    { latin: "providentia", greekEq: "πρόνοια (pronoia)", cat: "physics", label: "Physics & Providence", meaning: "Divine Providence", detail: "The rational, benevolent governance of the cosmos by immanent God/Nature (Seneca, De Providentia).", trap: "Stoic providentia works through natural physical causes rather than arbitrary supernatural exceptions." },
    { latin: "spiritus", greekEq: "πνεῦμα (pneuma)", cat: "physics", label: "Physics & Providence", meaning: "Active cosmic breath", detail: "Seneca's rendering of pneuma (Natural Questions 2.6; Epistles 50.6)—the dynamic, fiery-airy corporeal force pervading and unifying all matter.", trap: "In Stoic physics, spiritus is a fine material body, not an immaterial ghost." },
    { latin: "fatum", greekEq: "εἱμαρμένη (heimarmenē)", cat: "physics", label: "Physics & Providence", meaning: "Fate / unbroken causal chain", detail: "The eternal, deterministic sequence of causes through which Ratio orders all events (De Divinatione 1.125; De Fato).", trap: "Compatible with moral responsibility because our own inner character is an active primary cause." },
    { latin: "conflagratio", greekEq: "ἐκπύρωσις (ekpyrōsis)", cat: "physics", label: "Physics & Providence", meaning: "Periodic cosmic conflagration", detail: "The cyclical renewal of the cosmos into pure crafting fire at the end of each cosmic cycle (Seneca, Natural Questions 3.28–29).", trap: "Viewed as cosmic purification and renewal rather than tragic annihilation." }
  ];

  document.querySelector('[data-filter="all"]').textContent = `All (${CARDS.length})`;
  document.querySelector('[data-filter="psychology"]').textContent = `Psychology & Epistemology (${CARDS.filter(c => c.cat === 'psychology').length})`;
  document.querySelector('[data-filter="ethics"]').textContent = `Ethics & Duty (${CARDS.filter(c => c.cat === 'ethics').length})`;
  document.querySelector('[data-filter="physics"]').textContent = `Physics & Providence (${CARDS.filter(c => c.cat === 'physics').length})`;

  let activeFilter = "all";
  let deck = [...CARDS];
  let idx = 0;
  const mastered = new Set();

  const cardEl = document.getElementById("ses-fc-card");
  const badgeEl = document.getElementById("ses-fc-badge");
  const latinEl = document.getElementById("ses-fc-latin");
  const greekEqEl = document.getElementById("ses-fc-greek-eq");
  const meaningEl = document.getElementById("ses-fc-meaning");
  const detailEl = document.getElementById("ses-fc-detail");
  const trapEl = document.getElementById("ses-fc-trap");
  const counterEl = document.getElementById("ses-fc-counter");
  const masteredCountEl = document.getElementById("ses-fc-mastered-count");
  const masterBtn = document.getElementById("ses-fc-master-btn");

  function render() {
    if (!deck.length) return;
    const item = deck[idx];
    cardEl.classList.remove("flipped");
    badgeEl.textContent = item.label;
    latinEl.textContent = item.latin;
    greekEqEl.textContent = item.greekEq;
    meaningEl.textContent = item.meaning;
    detailEl.textContent = item.detail;
    trapEl.innerHTML = "<strong>Translation Trap:</strong> " + item.trap;
    counterEl.textContent = "Card " + (idx + 1) + " of " + deck.length;
    masteredCountEl.textContent = "Mastered: " + mastered.size + " / " + CARDS.length;

    if (mastered.has(item.latin)) {
      masterBtn.classList.add("mastered");
      masterBtn.textContent = "✓ Mastered";
    } else {
      masterBtn.classList.remove("mastered");
      masterBtn.textContent = "Mark Mastered";
    }
  }

  function applyFilter(filter) {
    activeFilter = filter;
    if (filter === "all") {
      deck = [...CARDS];
    } else {
      deck = CARDS.filter(c => c.cat === filter);
    }
    idx = 0;
    render();
  }

  document.querySelectorAll(".ses-fc-filters .ses-fc-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".ses-fc-filters .ses-fc-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter(btn.dataset.filter);
    });
  });

  cardEl.addEventListener("click", () => cardEl.classList.toggle("flipped"));
  cardEl.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      cardEl.classList.toggle("flipped");
    } else if (e.code === "ArrowRight") {
      idx = (idx + 1) % deck.length;
      render();
    } else if (e.code === "ArrowLeft") {
      idx = (idx - 1 + deck.length) % deck.length;
      render();
    }
  });

  document.getElementById("ses-fc-prev").addEventListener("click", () => {
    idx = (idx - 1 + deck.length) % deck.length;
    render();
  });

  document.getElementById("ses-fc-next").addEventListener("click", () => {
    idx = (idx + 1) % deck.length;
    render();
  });

  masterBtn.addEventListener("click", () => {
    const key = deck[idx].latin;
    if (mastered.has(key)) {
      mastered.delete(key);
    } else {
      mastered.add(key);
    }
    render();
  });

  document.getElementById("ses-fc-shuffle").addEventListener("click", () => {
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    idx = 0;
    render();
  });

  document.getElementById("ses-fc-reset").addEventListener("click", () => {
    mastered.clear();
    applyFilter(activeFilter);
  });

  render();
})();
</script>
