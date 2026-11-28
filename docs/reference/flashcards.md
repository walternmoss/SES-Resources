# Stoic Terminology Flashcards

Drill **33 essential Stoic Greek terms** drawn from the shared Stoic core and the distinct philosophical vocabularies of **Epictetus** and **Marcus Aurelius**.

* **Flip a card:** Click anywhere on the card or press `Space` / `Enter`.
* **Navigate:** Use the `←` and `→` arrow keys or the buttons below the card.
* **Filter:** Focus on **Psychology & Agency**, **Ethics & Value**, **Physics & Cosmos**, **Epictetus Signature**, or **Marcus Signature**.

*(For full side-by-side reference tables and Hierocles's concentric circles diagram, see the **[Stoic Greek Lexicon](greek-lexicon.md)**.)*

<div id="ses-flashcard-app" class="ses-fc-container">
  <div class="ses-fc-toolbar">
    <div class="ses-fc-filters" role="group" aria-label="Filter flashcards by category">
      <button type="button" class="ses-fc-btn active" data-filter="all">All (33)</button>
      <button type="button" class="ses-fc-btn" data-filter="psychology">Psychology &amp; Agency</button>
      <button type="button" class="ses-fc-btn" data-filter="ethics">Ethics &amp; Value</button>
      <button type="button" class="ses-fc-btn" data-filter="physics">Physics &amp; Cosmos</button>
      <button type="button" class="ses-fc-btn" data-filter="epictetus">Epictetus Signature</button>
      <button type="button" class="ses-fc-btn" data-filter="marcus">Marcus Signature</button>
    </div>
    <div class="ses-fc-actions">
      <button type="button" id="ses-fc-shuffle" class="ses-fc-btn" title="Shuffle current deck">Shuffle</button>
      <button type="button" id="ses-fc-reset" class="ses-fc-btn" title="Reset mastery progress">Reset</button>
    </div>
  </div>

  <div class="ses-fc-status">
    <span id="ses-fc-counter">Card 1 of 33</span>
    <span id="ses-fc-mastered-count">Mastered: 0 / 33</span>
  </div>

  <div id="ses-fc-card" class="ses-fc-card" tabindex="0" role="button" aria-label="Flashcard. Press Space or click to flip.">
    <div class="ses-fc-inner">
      <div class="ses-fc-face ses-fc-front">
        <span id="ses-fc-badge" class="ses-fc-badge">Psychology · Epictetus Sig.</span>
        <div id="ses-fc-greek" class="ses-fc-greek grc" lang="grc">προαίρεσις</div>
        <div id="ses-fc-translit" class="ses-fc-translit">prohairesis</div>
        <div class="ses-fc-hint">Click card or press Space to flip</div>
      </div>
      <div class="ses-fc-face ses-fc-back">
        <div id="ses-fc-meaning" class="ses-fc-meaning">Moral character / faculty of choice</div>
        <div id="ses-fc-detail" class="ses-fc-detail">Epictetus's central term for the self-determining rational will—the only domain strictly "up to us" (eph' hēmin).</div>
        <div id="ses-fc-trap" class="ses-fc-trap"><strong>Translation Trap:</strong> Not isolated momentary whim; it is a stable moral disposition shaped by habitual judgments.</div>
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
  .ses-fc-greek {
    font-size: 2.2rem;
    font-weight: 700;
    line-height: 1.3;
    margin-bottom: 0.25rem;
  }
  .ses-fc-translit {
    font-size: 1.05rem;
    font-style: italic;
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
    { greek: "ἡγεμονικόν", translit: "hēgemonikon", cat: "psychology", sig: "marcus", label: "Psychology · Marcus Sig.", meaning: "The command center / ruling faculty of the soul", detail: "The rational core where impressions are evaluated, assent is granted or withheld, and impulses originate (Meditations II.2, IV.3).", trap: "Translating merely as 'mind' or 'brain' obscures its executive governing role over the soul's pneuma." },
    { greek: "προαίρεσις", translit: "prohairesis", cat: "psychology", sig: "epictetus", label: "Psychology · Epictetus Sig.", meaning: "Moral character / faculty of choice", detail: "Epictetus's central term (~28× more frequent than in Marcus) for the self-determining rational will—the only domain strictly 'up to us' (eph' hēmin).", trap: "Not isolated momentary whim; it is a stable moral disposition shaped by habitual judgments." },
    { greek: "φαντασία", translit: "phantasia", cat: "psychology", sig: "core", label: "Psychology · Core Stoic", meaning: "Impression / mental presentation", detail: "Any sensory perception or mental thought presenting a state of affairs to the hēgemonikon before judgment occurs.", trap: "Do not confuse with English 'fantasy' (make-believe); a phantasia is simply how things appear to consciousness." },
    { greek: "συγκατάθεσις", translit: "synkatathesis", cat: "psychology", sig: "epictetus", label: "Psychology · Epictetus Sig.", meaning: "Assent", detail: "The voluntary cognitive act of endorsing an impression as true ('Yes, things are as they appear').", trap: "Impressions are involuntary, but assent is always voluntary and belongs strictly to moral agency." },
    { greek: "προσοχή", translit: "prosochē", cat: "psychology", sig: "epictetus", label: "Practice · Epictetus Sig.", meaning: "Vigilant attention / continuous mindfulness", detail: "Epictetus's signature practical discipline (Discourses 4.12) of keeping continuous watch over one's ruling center and impressions.", trap: "Not passive relaxation; it is active philosophical vigilance against unexamined value judgments." },
    { greek: "δόγμα", translit: "dogma", cat: "psychology", sig: "core", label: "Psychology · Core Stoic", meaning: "Core principle / underlying judgment", detail: "The foundational beliefs and value judgments held by the ruling center that generate either virtue or passions (Enchiridion 5).", trap: "Strip away modern connotations of rigid ecclesiastical decree; in Stoicism, dogmata are your operative beliefs." },
    { greek: "ὁρμή", translit: "hormē", cat: "psychology", sig: "core", label: "Psychology · Core Stoic", meaning: "Impulse toward action", detail: "The soul's movement toward acting, which in rational adults is triggered only after assent is given to a practical impression.", trap: "In adult humans, impulse does not bypass reason—it follows rational assent." },
    { greek: "πάθος (πάθη)", translit: "pathos (pathē)", cat: "psychology", sig: "core", label: "Psychology · Core Stoic", meaning: "Passion (irrational, excessive emotion)", detail: "A disobedient impulse caused by a false judgment—mistakenly judging an external indifferent to be genuinely good or evil (anger, fear, grief).", trap: "Stoics did not reject all feeling; they distinguished destructive pathē from rational eupatheiai." },
    { greek: "ἀπάθεια", translit: "apatheia", cat: "psychology", sig: "epictetus", label: "Psychology · Epictetus Sig.", meaning: "Freedom from irrational passions", detail: "Clear-headed emotional equanimity achieved by eliminating false value judgments.", trap: "Never equate with English 'apathy' (listlessness or coldness). Apatheia leaves room for deep affection and duty." },
    { greek: "εὐπάθειαι", translit: "eupatheiai", cat: "psychology", sig: "core", label: "Psychology · Core Stoic", meaning: "Rational good feelings", detail: "Healthy emotional states grounded in true judgments: joy (chara), caution (eulabeia), and goodwill/wishing (boulēsis).", trap: "Refutes the caricature of the emotionless Stoic—virtue produces rational joy and benevolence." },
    { greek: "διάνοια / νοῦς", translit: "dianoia / nous", cat: "psychology", sig: "marcus", label: "Psychology · Marcus Sig.", meaning: "Discursive intellect / rational mind", detail: "Marcus Aurelius's favored terms for examining the intellectual capacity of the ruling center and its kinship with cosmic reason.", trap: "Used by Marcus to distinguish the inner thinking self from the body and breath." },
    { greek: "ἀρετή", translit: "aretē", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Virtue / moral excellence", detail: "The sole intrinsic Good (agathon), unified across wisdom (phronēsis), courage (andreia), justice (dikaiosynē), and moderation (sōphrosynē).", trap: "Strip away Victorian moralizing; aretē means fulfilling one's rational, social human function at peak excellence." },
    { greek: "καλός", translit: "kalos", cat: "ethics", sig: "epictetus", label: "Ethics · Epictetus Sig.", meaning: "Morally noble / beautiful / honorable", detail: "Used ~2.5× more frequently by Epictetus than Marcus to designate what is intrinsically admirable and virtuous.", trap: "In Classical Greek, kalos unites moral nobility with beauty—virtue is what makes a human life admirable." },
    { greek: "κακός (κακία)", translit: "kakos (kakia)", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Bad / moral evil / vice", detail: "One of the highest-frequency shared core terms in both Epictetus and Marcus; denotes moral corruption—the sole genuine harm to a rational agent.", trap: "Pain, poverty, and death are dispreferred indifferents, never truly kaka (evils)." },
    { greek: "ἦθος", translit: "ēthos", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Character / habitual moral disposition", detail: "The Greek root of ēthikē (Ethics): a person's settled, reliable moral character formed through repeated choices and habituation.", trap: "Stoic ethics focuses on cultivating sound ēthos rather than merely following external rules." },
    { greek: "εὐδαιμονία", translit: "eudaimonia", cat: "ethics", sig: "epictetus", label: "Ethics · Epictetus Sig.", meaning: "Human flourishing / well-lived life", detail: "The ultimate end (telos) of human life, achieved exclusively and sufficiently through virtue.", trap: "Translating simply as 'happiness' implies a fleeting mood; eudaimonia is objective flourishing across a whole life." },
    { greek: "ἀδιάφορα", translit: "adiaphora", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Indifferents", detail: "Everything outside moral virtue and vice (health, wealth, reputation, pain, death) that makes no difference to moral character.", trap: "'Indifferent' does not mean 'worthless' or 'to be neglected.' Externals are the raw material upon which virtue acts." },
    { greek: "προηγμένα", translit: "proēgmena", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Preferred indifferents", detail: "Externals aligned with natural human constitution (health, adequate resources, friendship) that are rational to select when compatible with virtue.", trap: "Preferred indifferents carry selective value (axia), never intrinsic moral goodness." },
    { greek: "καθῆκον", translit: "kathēkon", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Appropriate action / proper function", detail: "Any action admitting of a reasonable defense given our rational nature and social roles (rendered by Cicero as officium).", trap: "Practiced by ordinary learners (prokoptontes) every day—you do not need to be a Sage to perform kathēkonta." },
    { greek: "κατόρθωμα", translit: "katōrthōma", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Perfected right action", detail: "An appropriate action (kathēkon) performed specifically from an unshakeable, perfected virtuous disposition (realized only by the Sage).", trap: "Distinguished from ordinary kathēkon not by the external deed, but by the Sage's perfected internal state." },
    { greek: "οἰκείωσις", translit: "oikeiōsis", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Appropriation / familiarization / affinity", detail: "The natural developmental impulse moving from self-preservation to active moral concern for family, fellow citizens, and the whole human race.", trap: "Grounds Stoic justice in natural human sociability rather than self-interested social contracts." },
    { greek: "ἄσκησις / μελέτη", translit: "askēsis / meletē", cat: "ethics", sig: "epictetus", label: "Practice · Epictetus Sig.", meaning: "Philosophical training / disciplined practice", detail: "Epictetus's classroom vocabulary (alongside gymnazō, 'to train') for converting theoretical doctrines into lived habits.", trap: "Stoic askēsis is cognitive and ethical habituation, not extreme bodily self-mortification." },
    { greek: "ἄνθρωπος", translit: "anthrōpos", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "Human being / humankind", detail: "One of the highest-frequency shared nouns in both Epictetus and Marcus, anchoring role ethics and cosmopolitan kinship.", trap: "Reminds the practitioner of the specific rational and social duties proper to human nature." },
    { greek: "πόλις", translit: "polis", cat: "ethics", sig: "core", label: "Ethics · Core Stoic", meaning: "City / Cosmic Community (Cosmopolis)", detail: "Denotes both one's local civic community and the universal city of all rational beings governed by cosmic Logos.", trap: "Marcus balances dual citizenship: 'As Antoninus, my city is Rome; as a human being, the cosmos' (Meditations VI.44)." },
    { greek: "Λόγος", translit: "Logos", cat: "physics", sig: "marcus", label: "Physics · Marcus Sig.", meaning: "Cosmic Reason / ordering principle", detail: "The active, immanent divine intelligence that pervades all matter and manifests in humans as rational speech and thought.", trap: "Not merely 'words'—in Stoic physics, Logos is the rational structure of reality itself." },
    { greek: "φύσις", translit: "physis", cat: "physics", sig: "marcus", label: "Physics · Marcus Sig.", meaning: "Nature (both cosmic and human)", detail: "Marcus Aurelius's single highest-frequency philosophical noun (~3× more frequent than in Epictetus), uniting cosmic order with human constitution.", trap: "'Living in agreement with Nature' means aligning human reason with cosmic Logos, not merely 'going outdoors.'" },
    { greek: "ὅλος (τὸ ὅλον)", translit: "holos (to holon)", cat: "physics", sig: "marcus", label: "Physics · Marcus Sig.", meaning: "The Whole / unified cosmos", detail: "Used >5× more frequently in the Meditations to reframe individual hardship as a necessary part of the cosmic whole.", trap: "Anchors Marcus's 'view from above'—nothing good for the Whole can be truly harmful to its part." },
    { greek: "κόσμος", translit: "kosmos", cat: "physics", sig: "marcus", label: "Physics · Marcus Sig.", meaning: "Universe / ordered cosmic whole", detail: "Used >6× more frequently by Marcus Aurelius, emphasizing beauty, rational order, and universal citizenship.", trap: "Literally implies 'order' and 'adornment'—the Stoic universe is an intelligent, structured living organism." },
    { greek: "θεός", translit: "theos", cat: "physics", sig: "core", label: "Physics · Core Stoic", meaning: "God / Immanent Divine Providence", detail: "Used with nearly identical high frequency by both Marcus and Epictetus; identified with Nature (Physis), Logos, and Zeus.", trap: "Stoic theology is pantheistic and immanent—God is the active rational principle within matter, not outside it." },
    { greek: "πνεῦμα", translit: "pneuma", cat: "physics", sig: "marcus", label: "Physics · Marcus Sig.", meaning: "Active cosmic breath / fiery spirit", detail: "A corporeal mixture of fire and air permeating all matter, sustaining objects via cohesive tension (tonos).", trap: "In Stoic materialism, pneuma is a fine physical body, not an immaterial ghost." },
    { greek: "συμπάθεια", translit: "sympatheia", cat: "physics", sig: "marcus", label: "Physics · Marcus Sig.", meaning: "Cosmic sympathy / physical interconnectedness", detail: "The physical interdependence of all parts of the universe as a single living organism (Meditations IV.40, VII.9).", trap: "Originally a physical doctrine of cosmic unity, not merely sentimental pity." },
    { greek: "εἱμαρμένη", translit: "heimarmenē", cat: "physics", sig: "core", label: "Physics · Core Stoic", meaning: "Fate / unbroken causal nexus", detail: "The deterministic chain of antecedent causes through which Logos orders events—compatible with responsibility via inner character.", trap: "Not lazy fatalism (argos logos); our own prohairesis is an active internal cause (Chrysippus's cylinder)." },
    { greek: "λεκτόν (λεκτά)", translit: "lekton (lekta)", cat: "physics", sig: "core", label: "Logic · Core Stoic", meaning: "Sayable / propositional meaning", detail: "One of the four Stoic incorporeals: the abstract, truth-evaluable meaning carried by spoken or written sentences.", trap: "Unlike vocal sound (a body), a lekton is an incorporeal meaning that can be true or false." }
  ];

  let activeFilter = "all";
  let deck = [...CARDS];
  let idx = 0;
  const mastered = new Set();

  const cardEl = document.getElementById("ses-fc-card");
  const badgeEl = document.getElementById("ses-fc-badge");
  const greekEl = document.getElementById("ses-fc-greek");
  const translitEl = document.getElementById("ses-fc-translit");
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
    greekEl.textContent = item.greek;
    translitEl.textContent = item.translit;
    meaningEl.textContent = item.meaning;
    detailEl.textContent = item.detail;
    trapEl.innerHTML = "<strong>Translation Trap:</strong> " + item.trap;
    counterEl.textContent = "Card " + (idx + 1) + " of " + deck.length;
    masteredCountEl.textContent = "Mastered: " + mastered.size + " / " + CARDS.length;

    if (mastered.has(item.translit)) {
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
    } else if (filter === "epictetus" || filter === "marcus") {
      deck = CARDS.filter(c => c.sig === filter);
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
    const key = deck[idx].translit;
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