# Stoic Terminology Flashcards

Drill **45 essential Stoic Greek terms** across the three core domains of Stoic philosophy.

* **Flip a card:** Click anywhere on the card or press `Space` / `Enter`.
* **Navigate:** Use the `←` and `→` arrow keys or the buttons below the card.
* **Filter:** Focus on **Psychology & Epistemology**, **Ethics & Value**, or **Physics & Logic**.

*(For full side-by-side reference tables plus guides to Greek prefixes and gender endings, see the **[Stoic Greek Lexicon](greek-lexicon.md)**—or explore Roman terminology in the **[Stoic Latin Lexicon](latin-lexicon.md)**.)*

<div id="ses-flashcard-app" class="ses-fc-container">
  <div class="ses-fc-toolbar">
    <div class="ses-fc-filters" role="group" aria-label="Filter flashcards by category">
      <button type="button" class="ses-fc-btn active" data-filter="all">All (45)</button>
      <button type="button" class="ses-fc-btn" data-filter="psychology">Psychology &amp; Epistemology (15)</button>
      <button type="button" class="ses-fc-btn" data-filter="ethics">Ethics &amp; Value (18)</button>
      <button type="button" class="ses-fc-btn" data-filter="physics">Physics &amp; Logic (12)</button>
    </div>
    <div class="ses-fc-actions">
      <button type="button" id="ses-fc-shuffle" class="ses-fc-btn" title="Shuffle current deck">Shuffle</button>
      <button type="button" id="ses-fc-reset" class="ses-fc-btn" title="Reset mastery progress">Reset</button>
    </div>
  </div>

  <div class="ses-fc-status">
    <span id="ses-fc-counter">Card 1 of 45</span>
    <span id="ses-fc-mastered-count">Mastered: 0 / 45</span>
  </div>

  <div id="ses-fc-card" class="ses-fc-card" tabindex="0" role="button" aria-label="Flashcard. Press Space or click to flip.">
    <div class="ses-fc-inner">
      <div class="ses-fc-face ses-fc-front">
        <span id="ses-fc-badge" class="ses-fc-badge">Psychology &amp; Epistemology</span>
        <div id="ses-fc-greek" class="ses-fc-greek grc" lang="grc">ἡγεμονικόν</div>
        <div id="ses-fc-translit" class="ses-fc-translit">hēgemonikon</div>
        <div class="ses-fc-hint">Click card or press Space to flip</div>
      </div>
      <div class="ses-fc-face ses-fc-back">
        <div id="ses-fc-meaning" class="ses-fc-meaning">The command center / ruling faculty of the soul</div>
        <div id="ses-fc-detail" class="ses-fc-detail">The rational core where impressions are evaluated, assent is granted or withheld, and impulses originate (Meditations II.2, IV.3).</div>
        <div id="ses-fc-trap" class="ses-fc-trap"><strong>Translation Trap:</strong> Translating merely as 'mind' or 'brain' obscures its executive governing role over the soul's pneuma.</div>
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
    // Psychology & Epistemology (15)
    { greek: "ἡγεμονικόν", translit: "hēgemonikon", cat: "psychology", label: "Psychology & Epistemology", meaning: "The command center / ruling faculty of the soul", detail: "The rational core where impressions are evaluated, assent is granted or withheld, and impulses originate (Meditations II.2, IV.3).", trap: "Translating merely as 'mind' or 'brain' obscures its executive governing role over the soul's pneuma." },
    { greek: "προαίρεσις", translit: "prohairesis", cat: "psychology", label: "Psychology & Epistemology", meaning: "Moral character / faculty of choice", detail: "The self-determining rational will—the only domain strictly 'up to us' (eph' hēmin) and immune to external compulsion (Discourses 1.1.23, 1.29).", trap: "Not isolated momentary whim; it is a stable moral disposition shaped by habitual judgments." },
    { greek: "φαντασία", translit: "phantasia", cat: "psychology", label: "Psychology & Epistemology", meaning: "Impression / mental presentation", detail: "Any sensory perception or mental thought presenting a state of affairs to the hēgemonikon before judgment occurs.", trap: "Do not confuse with English 'fantasy' (make-believe); a phantasia is simply how things appear to consciousness." },
    { greek: "φαντασία καταληπτική", translit: "phantasia katalēptikē", cat: "psychology", label: "Psychology & Epistemology", meaning: "Cataleptic (cognitive / graspable) impression", detail: "An impression so clear, distinct, and accurately stamped by an existing object that it cannot arise from what is non-existent—serving as the Stoic criterion of truth.", trap: "A natural perceptual grasp of reality that still requires rational assent to become scientific knowledge (epistēmē)." },
    { greek: "συγκατάθεσις", translit: "synkatathesis", cat: "psychology", label: "Psychology & Epistemology", meaning: "Assent", detail: "The voluntary cognitive act of endorsing an impression as true ('Yes, things are as they appear').", trap: "Impressions are involuntary, but assent is always voluntary and belongs strictly to moral agency." },
    { greek: "προσοχή", translit: "prosochē", cat: "psychology", label: "Psychology & Epistemology", meaning: "Vigilant attention / continuous mindfulness", detail: "The practical discipline (Discourses 4.12) of keeping continuous watch over one's ruling center and impressions.", trap: "Not passive relaxation; it is active philosophical vigilance against unexamined value judgments." },
    { greek: "δόγμα", translit: "dogma", cat: "psychology", label: "Psychology & Epistemology", meaning: "Core principle / underlying judgment", detail: "The foundational beliefs and value judgments held by the ruling center that generate either virtue or passions (Enchiridion 5).", trap: "Strip away modern connotations of rigid ecclesiastical decree; in Stoicism, dogmata are your operative beliefs." },
    { greek: "ὁρμή", translit: "hormē", cat: "psychology", label: "Psychology & Epistemology", meaning: "Impulse toward action", detail: "The soul's movement toward acting, which in rational adults is triggered only after assent is given to a practical impression.", trap: "In adult humans, impulse does not bypass reason—it follows rational assent." },
    { greek: "προπάθειαι", translit: "propatheiai", cat: "psychology", label: "Psychology & Epistemology", meaning: "Proto-passions / involuntary first movements", detail: "Automatic physical or emotional reactions (flinching, blushing, sudden startle) that occur before the hēgemonikon grants assent (Seneca, On Anger 2.2).", trap: "Even the Stoic Sage experiences propatheiai; they are natural reflexes, not moral failures or true pathē." },
    { greek: "πάθος (πάθη)", translit: "pathos (pathē)", cat: "psychology", label: "Psychology & Epistemology", meaning: "Passion (irrational, excessive emotion)", detail: "A disobedient impulse caused by a false judgment—mistakenly judging an external indifferent to be genuinely good or evil (anger, fear, grief).", trap: "Stoics did not reject all feeling; they distinguished destructive pathē from rational eupatheiai and involuntary propatheiai." },
    { greek: "εὐπάθειαι", translit: "eupatheiai", cat: "psychology", label: "Psychology & Epistemology", meaning: "Rational good feelings", detail: "Healthy emotional states grounded in true judgments: joy (chara), caution (eulabeia), and goodwill/wishing (boulēsis).", trap: "Refutes the caricature of the emotionless Stoic—virtue produces rational joy and benevolence." },
    { greek: "ἀπάθεια", translit: "apatheia", cat: "psychology", label: "Psychology & Epistemology", meaning: "Freedom from irrational passions", detail: "Clear-headed emotional equanimity achieved by eliminating false value judgments.", trap: "Never equate with English 'apathy' (listlessness or coldness). Apatheia leaves room for deep affection and duty." },
    { greek: "διάνοια / νοῦς", translit: "dianoia / nous", cat: "psychology", label: "Psychology & Epistemology", meaning: "Discursive intellect / rational mind", detail: "The thinking faculty of the ruling center and its kinship with cosmic reason (Meditations II.1, III.16).", trap: "Distinguishes the inner rational self from the physical body and vital breath." },
    { greek: "ἐποχή", translit: "epochē", cat: "psychology", label: "Psychology & Epistemology", meaning: "Suspension of judgment", detail: "Deliberately withholding assent (synkatathesis) when an impression is unclear or lacks sufficient evidence.", trap: "A targeted cognitive pause on unverified impressions, not blanket skepticism about reality." },
    { greek: "ὑπόληψις", translit: "hypolēpsis", cat: "psychology", label: "Psychology & Epistemology", meaning: "Evaluative judgment / supposition", detail: "The belief or interpretation formed when endorsing an impression and assigning value to an event or situation.", trap: "Distress typically comes from our hypolēpsis (value judgment) about an event rather than the bare event itself." },

    // Ethics & Value (18)
    { greek: "ἀρετή", translit: "aretē", cat: "ethics", label: "Ethics & Value", meaning: "Virtue / moral excellence", detail: "The sole intrinsic Good (agathon), unified across practical wisdom (phronēsis), courage (andreia), justice (dikaiosynē), and moderation (sōphrosynē).", trap: "Strip away Victorian moralizing; aretē means fulfilling one's rational, social human function at peak excellence." },
    { greek: "φρόνησις", translit: "phronēsis", cat: "ethics", label: "Ethics & Value", meaning: "Practical wisdom / prudence", detail: "Knowledge of what is genuinely good, bad, and indifferent in concrete situations—governing courage, justice, and moderation.", trap: "Closely tied to sophia (wisdom of things divine and human, the abstract noun behind sophos); phronēsis is wisdom applied to ethical action." },
    { greek: "καλός", translit: "kalos", cat: "ethics", label: "Ethics & Value", meaning: "Morally noble / beautiful / honorable", detail: "Designates what is intrinsically admirable, fine, and virtuous in human character and action.", trap: "In Classical Greek, kalos unites moral nobility with beauty—virtue is what makes a human life admirable." },
    { greek: "κακός (κακία / κακά)", translit: "kakos (kakia / kaka)", cat: "ethics", label: "Ethics & Value", meaning: "Bad / moral evil / vice", detail: "Moral corruption and vice (kakia)—the sole genuine harm (kaka, 'bad things') that a rational human being can suffer.", trap: "Pain, poverty, and death are dispreferred indifferents, not truly kaka (evils)." },
    { greek: "ἦθος", translit: "ēthos", cat: "ethics", label: "Ethics & Value", meaning: "Character / habitual moral disposition", detail: "The Greek root of ēthikē (Ethics): a person's settled, reliable moral character formed through repeated choices and habituation.", trap: "Stoic ethics focuses on cultivating sound ēthos rather than merely following external rules." },
    { greek: "τέλος", translit: "telos", cat: "ethics", label: "Ethics & Value", meaning: "Ultimate end / supreme goal of life", detail: "Formulated by Zeno and Cleanthes as 'living in agreement' and 'living in agreement with Nature' (homologoumenōs tē physei zēn).", trap: "Not a future retirement state to reach later, but the organizing purpose fulfilled in every virtuous act now." },
    { greek: "εὐδαιμονία", translit: "eudaimonia", cat: "ethics", label: "Ethics & Value", meaning: "Human flourishing / well-lived life", detail: "The ultimate end (telos) of human life, achieved exclusively and sufficiently through virtue.", trap: "Translating simply as 'happiness' implies a fleeting mood; eudaimonia is objective flourishing across a whole life." },
    { greek: "ἀδιάφορα", translit: "adiaphora", cat: "ethics", label: "Ethics & Value", meaning: "Indifferents", detail: "Everything outside moral virtue and vice (health, wealth, reputation, pain, death) that makes no difference to moral character.", trap: "'Indifferent' does not mean 'worthless' or 'to be neglected.' Externals are the raw material upon which virtue acts." },
    { greek: "προηγμένα", translit: "proēgmena", cat: "ethics", label: "Ethics & Value", meaning: "Preferred indifferents", detail: "Externals aligned with natural human constitution (health, adequate resources, friendship) that are rational to select when compatible with virtue.", trap: "Preferred indifferents carry selective value (axia), never intrinsic moral goodness." },
    { greek: "καθῆκον", translit: "kathēkon", cat: "ethics", label: "Ethics & Value", meaning: "Appropriate action / proper function", detail: "Any action admitting of a reasonable defense given our rational nature and social roles (rendered by Cicero as officium).", trap: "Practiced by ordinary learners (prokoptontes) every day—you do not need to be a Sage to perform kathēkonta." },
    { greek: "κατόρθωμα", translit: "katōrthōma", cat: "ethics", label: "Ethics & Value", meaning: "Perfected right action", detail: "An appropriate action (kathēkon) performed specifically from an unshakeable, perfected virtuous disposition (realized only by the Sage).", trap: "Distinguished from ordinary kathēkon not by the external deed, but by the Sage's perfected internal state." },
    { greek: "προκόπτων", translit: "prokoptōn", cat: "ethics", label: "Ethics & Value", meaning: "Moral progressor / student of Stoicism", detail: "Anyone actively training their judgments and habits toward virtue without yet possessing the perfected wisdom of the Sage.", trap: "Stoicism is built for prokoptontes; not yet being a Sage is the normal human starting point, not a failure." },
    { greek: "σοφός (σοφία)", translit: "sophos (sophia)", cat: "ethics", label: "Ethics & Value", meaning: "The Stoic Sage (wisdom)", detail: "The regulative ideal of a human being who has perfected reason and virtue (sophia, knowledge of things divine and human), assents only to cataleptic impressions, and experiences zero pathē.", trap: "Even if extraordinarily rare in history, the sophos serves as a clear moral compass for human rational consistency." },
    { greek: "οἰκείωσις", translit: "oikeiōsis", cat: "ethics", label: "Ethics & Value", meaning: "Appropriation / familiarization / affinity", detail: "The natural developmental impulse moving from self-preservation to active moral concern for family, fellow citizens, and the whole human race.", trap: "Grounds Stoic justice in natural human sociability rather than self-interested social contracts." },
    { greek: "ἄσκησις / μελέτη", translit: "askēsis / meletē", cat: "ethics", label: "Ethics & Value", meaning: "Philosophical training / disciplined practice", detail: "Deliberate philosophical exercise (alongside gymnazō, 'to train') for converting theoretical doctrines into lived habits.", trap: "Stoic askēsis is cognitive and ethical habituation, not extreme bodily self-mortification." },
    { greek: "ἄνθρωπος", translit: "anthrōpos", cat: "ethics", label: "Ethics & Value", meaning: "Human being / humankind", detail: "Anchors Stoic role ethics and our shared rational, social nature as fellow members of the human community.", trap: "Reminds the practitioner of the specific rational and social duties proper to human nature." },
    { greek: "πόλις", translit: "polis", cat: "ethics", label: "Ethics & Value", meaning: "City / Cosmic Community (Cosmopolis)", detail: "Denotes both one's local civic community and the universal city of all rational beings governed by cosmic Logos.", trap: "Dual citizenship: 'As Antoninus, my city is Rome; as a human being, the cosmos' (Meditations VI.44)." },
    { greek: "αὐτάρκεια", translit: "autarkeia", cat: "ethics", label: "Ethics & Value", meaning: "Self-sufficiency", detail: "The recognition that virtue (aretē) alone is sufficient for human flourishing (eudaimonia) without reliance on external aids.", trap: "Does not mean cutting off friendships or civic duties; it means inner flourishing is not hostage to externals." },

    // Physics & Logic (12)
    { greek: "Λόγος", translit: "Logos", cat: "physics", label: "Physics & Logic", meaning: "Cosmic Reason / ordering principle", detail: "The active, immanent divine intelligence that pervades all matter and manifests in humans as rational speech and thought.", trap: "Not merely 'words'—in Stoic physics, Logos is the rational structure of reality itself." },
    { greek: "φύσις", translit: "physis", cat: "physics", label: "Physics & Logic", meaning: "Nature (both cosmic and human)", detail: "Denotes both the organic constitution of a specific thing and the unified, living cosmos as a whole.", trap: "'Living in agreement with Nature' means aligning human reason with cosmic Logos, not merely 'going outdoors.'" },
    { greek: "ὅλος (τὸ ὅλον)", translit: "holos (to holon)", cat: "physics", label: "Physics & Logic", meaning: "The Whole / unified cosmos", detail: "Situates individual events and hardships as integral parts of a single, rationally ordered cosmic organism.", trap: "Anchors the 'view from above'—nothing good for the Whole can be truly harmful to its part." },
    { greek: "κόσμος", translit: "kosmos", cat: "physics", label: "Physics & Logic", meaning: "Universe / ordered cosmic whole", detail: "Emphasizes the rational order, beauty, and unity of the universe as a shared home for gods and humans.", trap: "Literally implies 'order' and 'adornment'—the Stoic universe is an intelligent, structured living organism." },
    { greek: "θεός", translit: "theos", cat: "physics", label: "Physics & Logic", meaning: "God / Immanent Divine Providence", detail: "Identified pantheistically with Nature (Physis), Cosmic Reason (Logos), and Zeus as the active ordering principle of the universe.", trap: "Stoic theology is pantheistic and immanent—God is the active rational principle within matter, not outside it." },
    { greek: "πρόνοια", translit: "pronoia", cat: "physics", label: "Physics & Logic", meaning: "Divine Providence / forethought", detail: "The rational, benevolent governance of the cosmos by immanent God/Logos, ordering everything for the best of the Whole (Latin: providentia).", trap: "Stoic pronoia is immanent rational order within nature, not arbitrary supernatural intervention from outside the cosmos." },
    { greek: "πνεῦμα", translit: "pneuma", cat: "physics", label: "Physics & Logic", meaning: "Active cosmic breath / fiery spirit", detail: "A corporeal mixture of fire and air permeating all matter, sustaining objects via cohesive tension (tonos).", trap: "In Stoic materialism, pneuma is a fine physical body, not an immaterial ghost." },
    { greek: "τόνος", translit: "tonos", cat: "physics", label: "Physics & Logic", meaning: "Cohesive tension", detail: "The dynamic inward-and-outward movement of pneuma that gives objects unity and stability—and gives the rational soul strength of character.", trap: "Moral weakness (atonia) is literally a slackening of rational tension in the soul." },
    { greek: "συμπάθεια", translit: "sympatheia", cat: "physics", label: "Physics & Logic", meaning: "Cosmic sympathy / physical interconnectedness", detail: "The physical interdependence of all parts of the universe as a single living organism (Meditations IV.40, VII.9).", trap: "Originally a physical doctrine of cosmic unity, not merely sentimental pity." },
    { greek: "εἱμαρμένη", translit: "heimarmenē", cat: "physics", label: "Physics & Logic", meaning: "Fate / unbroken causal nexus", detail: "The deterministic chain of antecedent causes through which Logos orders events—compatible with responsibility via inner character.", trap: "Not lazy fatalism (argos logos); our own prohairesis is an active internal cause (Chrysippus's cylinder)." },
    { greek: "ἐκπύρωσις", translit: "ekpyrōsis", cat: "physics", label: "Physics & Logic", meaning: "Periodic cosmic conflagration", detail: "The early Stoic cosmological doctrine that at the end of each Great Year, the cosmos resolves back into pure crafting fire before regenerating.", trap: "Viewed by early Stoics not as tragic destruction, but as cosmic purification and renewal." },
    { greek: "λεκτόν (λεκτά)", translit: "lekton (lekta)", cat: "physics", label: "Physics & Logic", meaning: "Sayable / propositional meaning", detail: "One of the four Stoic incorporeals: the abstract, truth-evaluable meaning carried by spoken or written sentences.", trap: "Unlike vocal sound (a body), a lekton is an incorporeal meaning that can be true or false." }
  ];

  document.querySelector('[data-filter="all"]').textContent = `All (${CARDS.length})`;
  document.querySelector('[data-filter="psychology"]').textContent = `Psychology & Epistemology (${CARDS.filter(c => c.cat === 'psychology').length})`;
  document.querySelector('[data-filter="ethics"]').textContent = `Ethics & Value (${CARDS.filter(c => c.cat === 'ethics').length})`;
  document.querySelector('[data-filter="physics"]').textContent = `Physics & Logic (${CARDS.filter(c => c.cat === 'physics').length})`;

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