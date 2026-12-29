// ==========================================================================
// TRACK IV: HIGHER COGNITION — LANGUAGE, EXECUTIVE CONTROL & MIND (Modules 10, 11, 12)
// Beginner-friendly intuition + full mechanistic depth from Bear (3rd Ed.) & Gazzaniga (5th Ed.)
// ==========================================================================

window.NEURO_MODULES.push(
  // ------------------------------------------------------------------------
  // MODULE 10
  // ------------------------------------------------------------------------
  {
    id: 'm10',
    number: '10',
    track: 'track-4',
    color: 'teal',
    title: 'Language, Semantic Maps, Predictive ERPs & Thought Dissociation',
    readTime: '23 min',
    summary: 'The single most illuminating chapter for LLM researchers: Aphasias, Dual-Stream speech networks, Huth/Gallant cortical semantic tiles, N400 vs. P600 brain waves, and Fedorenko’s proof that Language ≠ Thought.',
    citations: [
      'Gazzaniga Ch. 11 (pp. 474–513): Aphasias, Mental Lexicon, Huth/Gallant Semantic Maps (Box 11.3), N400 & P600 ERPs, Perisylvian Networks & Feedback Control',
      'Bear Ch. 20 (pp. 617–641): Broca’s, Wernicke’s, Conduction Aphasia, Wada Test & Language Acquisition',
      'Modern Bridge (Mahowald, Fedorenko et al., TiCS & Nature 2024): Formal vs. Functional Competence & Core Language vs. Multiple Demand Network'
    ],
    intuition: {
      heading: 'Before Any Jargon: Why Sounding Like a Genius Is COMPLETELY Separate From Reasoning Like a Genius',
      paragraphs: [
        'For centuries, philosophers assumed that language and thought were the exact same thing ("we think in words!"). Then modern neuroscience dropped a bombshell that explains the entire mystery of Large Language Models:',
        'Inside the human brain, the CORE LANGUAGE NETWORK (left fronto-temporal cortex) is a sleek, lightning-fast communication translator—it converts thoughts into grammatical words and parses incoming words into meanings. It does NOT do math, it does NOT solve logic puzzles, it does NOT run physics simulations, and it does NOT model other people’s intentions! Those jobs belong to completely separate brain systems—especially the domain-general MULTIPLE DEMAND (MD) NETWORK!',
        'Proof? Patients with severe global aphasia who lose almost ALL ability to speak or understand sentences can STILL solve complex arithmetic, play chess, understand causal puzzles, and pass non-verbal Theory of Mind tests! Now flip that coin upside down and look at a modern LLM: next-token prediction built a superhuman Core Language Network—which is why an LLM writes Shakespearean prose while still getting tripped up by a modified grade-school logic riddle!'
      ]
    },
    coreIdeas: [
      {
        title: '1. Classic Aphasias: Broca’s, Wernicke’s & Conduction Aphasia',
        body: 'Broca’s Aphasia (left IFG / BA44–45 + surrounding insula/white matter): slow, effortful, telegraphic grammar ("Me… go… store"), relatively preserved comprehension—except complex reversible syntax ("The lion was killed by the tiger—who died?"). Wernicke’s Aphasia (left posterior STG / BA22): effortless fluent speech with empty nonsense ("word salad") and severely impaired comprehension. Conduction Aphasia (damage to Arcuate Fasciculus connecting them): intact comprehension & fluent speech, unable to repeat verbatim!'
      },
      {
        title: '2. Modern Dual-Stream Model of Language (Hickok & Poeppel)',
        body: 'Moving beyond the old 19th-century Wernicke–Geschwind box diagram, modern connectome mapping reveals TWO perisylvian streams: the Ventral Stream (temporal lobes, bilateral → ATL hub) maps acoustic/visual words onto conceptual MEANING; the Dorsal Stream (left-lateralized temporoparietal → IFG/premotor via arcuate fasciculus) maps sound onto articulatory speech MOTOR plans and syntactic sequencing.'
      },
      {
        title: '3. Distributed Cortical Semantic Maps (Huth & Gallant, Box 11.3)',
        body: 'Where does your brain’s dictionary ("Mental Lexicon") live? Recording fMRI while people listened to hours of natural stories, Alex Huth & Jack Gallant discovered that semantic meaning is tiled smoothly across BOTH hemispheres (temporal, parietal, and prefrontal cortex)—with clusters for "social/people," "numbers," "visual shapes," "places," and "emotions," bound together by the Anterior Temporal Lobe (ATL) amodal conceptual hub!'
      },
      {
        title: '4. Predictive Language Processing: N400 (Meaning) vs. P600 (Syntax)',
        body: 'Human language comprehension is aggressively predictive (just like an autoregressive LLM!). EEG recordings reveal two crystal-clear Event-Related Potentials: the N400 (a negative dip at ~400 ms) explodes proportionally to SEMANTIC surprisal ("He spread the warm bread with SOCKS"); the P600 (a positive wave at ~600 ms) explodes upon SYNTACTIC grammar violations or garden-path reanalysis ("The horse raced past the barn FELL").'
      },
      {
        title: '5. Speech Production & Auditory Feedback Control (Gazzaniga 11.6)',
        body: 'Speaking runs Levelt’s pipeline in reverse: Conceptual preparation → Lemma (abstract word & grammar) → Phonological encoding → Articulation—continuously monitored by an internal Cerebellar/Auditory forward model that predicts what your voice SHOULD sound like and corrects slips within ~100 ms!'
      },
      {
        title: '6. Formal vs. Functional Competence (Fedorenko & Mahowald, 2024)',
        body: 'Formal Linguistic Competence = mastering grammar, syntax, idioms, and statistical language patterns (Core Language Network). Functional Linguistic Competence = using language flexibly in the real world via formal logic, causal world knowledge, math, and social reasoning (Multiple Demand + ToM + World-Model networks). LLMs crush Formal Competence yet remain brittle on Functional Competence!'
      }
    ],
    mechanismSteps: [
      {
        title: '0–150 ms: Acoustic / Visual Word-Form Encoding',
        body: 'Spoken speech enters Primary Auditory Cortex (A1 → STG phonemes); written words enter V1 → Visual Word Form Area (VWFA, left fusiform gyrus) in <150 ms.'
      },
      {
        title: '150–250 ms: Lexical Access & Parallel Cohort Activation',
        body: 'As the first syllables arrive ("cap—"), the brain activates ALL matching candidate words in parallel (captain, capital, capsule) via the Ventral temporal stream, narrowing rapidly using prior context.'
      },
      {
        title: '300–450 ms: Semantic Integration & N400 Prediction Error',
        body: 'Incoming word meaning is tested against the active semantic prediction built by anterior temporal & prefrontal cortex. Unexpected meaning triggers an N400 error wave proportional to word surprisal!'
      },
      {
        title: '500–700 ms: Syntactic Unification & P600 Reanalysis',
        body: 'Left IFG (Broca’s) + posterior temporal cortex unify grammatical structure. If a "garden-path" sentence forces you to re-parse an earlier assumption, a P600 reanalysis loop fires!'
      },
      {
        title: 'Hand-off to Extra-Linguistic Thought Networks (MD / ToM / DMN)',
        body: 'Once decoded into structured propositions, the Language Network hands the message off to the Multiple Demand Network (logic/math), Theory of Mind Network (speaker intent), or DMN (narrative world model)!'
      }
    ],
    pathwayDiagram: {
      title: 'The Dissociated Architecture of Human Language vs. Thought',
      nodes: [
        { tag: 'Input', title: 'A1 (Speech) / VWFA (Text)', sub: 'Phonemes & visual letters decoded in ~150 ms', color: 'rose' },
        { tag: 'Ventral Stream', title: 'MTG / ATL Semantic Hub', sub: 'Word meaning & N400 semantic prediction (~400 ms)', color: 'teal' },
        { tag: 'Dorsal Stream', title: 'Arcuate → Left IFG (Broca’s)', sub: 'Syntax unification, speech articulation & P600 reanalysis', color: 'indigo' },
        { tag: 'Clean Boundary', title: 'Language ≠ Thought!', sub: 'Core Language Network stops at formal communication', color: 'amber' },
        { tag: 'Extra-Linguistic', title: 'MD + ToM + World Model', sub: 'Logic, math, causal physics & social intent happen HERE!', color: 'emerald' }
      ],
      caption: 'Base LLMs replicate the first three boxes brilliantly—and try to fake the fifth box using statistical patterns inside the first three!'
    },
    workedExample: {
      title: 'Millisecond-by-Millisecond Inside Your Brain: Two Famous Sentences',
      intro: 'Watch how EEG Event-Related Potentials (N400 vs. P600) cleanly separate Meaning Prediction from Structural Reanalysis:',
      beats: [
        { time: 'Sentence 1 (N400)', text: '"I take my coffee with cream and DOG." At ~400 ms after "DOG," a massive negative N400 wave spikes across centroparietal electrodes—because your predictive semantic system expected "sugar" or "milk"! Notably, LLM token surprisal (−log P) correlates tightly with human N400 amplitude!' },
        { time: 'Sentence 2 (P600)', text: '"The spoiled child THROW the toys on the floor." Meaning is totally clear (no N400!), yet at ~600 ms a big positive P600 wave spikes—your brain caught the subject-verb syntax clash and triggered structural repair!' },
        { time: 'Garden-Path Trap', text: '"The old man the boat." You first parse "old man" as a noun phrase—then hit "the boat" and stall! A P600 loop fires, backtracking silently to re-parse "old" = noun ("the elderly") and "man" = verb ("operate")!' },
        { time: 'LLM Contrast', text: 'A single-pass autoregressive LLM cannot easily backtrack silently inside one forward pass like a P600 loop—it commits token-by-token unless given recurrent depth or explicit Chain-of-Thought!' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "Broca’s area is solely for speaking and Wernicke’s area is solely for understanding."',
        reality: 'Reality: Oversimplified textbook myth! Broca’s patients ALSO fail to understand complex grammar ("The dog that the cat chased bit the mouse"), and Wernicke’s patients have severely disrupted speech output. Modern neuroscience maps distributed dorsal/ventral streams, not two isolated islands.'
      },
      {
        myth: 'Myth: "Because LLMs master human language better than almost any human, they must already possess human-level reasoning."',
        reality: 'Reality: Fedorenko’s research proves Formal Linguistic Competence (fluency) and Functional Competence (reasoning/world-modeling) are completely dissociable! Fluency is a terrible proxy for genuine thought.'
      },
      {
        myth: 'Myth: "Each word lives in one single neat neuron inside the temporal lobe."',
        reality: 'Reality: Huth & Gallant’s semantic atlas shows concepts are distributed across smooth, overlapping cortical manifolds spanning both hemispheres, anchored by the amodal ATL hub.'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (NeuroAI Alignment Landmark): Why Next-Token Prediction Aligns With Human Language Cortex',
      paragraphs: [
        'In landmark studies (Schrimpf et al., PNAS 2021; Caucheteux & King, Nature Human Behaviour; Goldstein et al., Nature Neuroscience ECoG), autoregressive Transformers trained PURELY on next-token prediction achieved ~80–100% of the explainable noise-ceiling variance in human perisylvian language cortex! Even more remarkably, intracranial ECoG recordings proved human cortex predicts upcoming words BEFORE they are spoken—and the exact layers of GPT/Llama that best predict the next word also best predict human brain activity!',
        'YET the alignment collapses sharply outside the Core Language Network—specifically in the bilateral Multiple Demand (MD) frontoparietal network during multi-step logic, counterfactual causality, and novel rule execution. This empirical split gives us our exact roadmap: keep predictive language processing for the Linguistic Interface, and add a genuinely separate recurrent MD core!'
      ],
      formula: 'N400 Amplitude ∝ Surprisal(w_t | w_{<t}) = −log P(w_t | context)   |   Brain Architecture = Core Language I/O  ⊥  Multiple Demand Reasoning Core'
    },
    deepDive: {
      heading: 'Human Language Systems vs. Foundation Models',
      paragraphs: [
        'Gazzaniga Ch. 11 combined with Fedorenko & Mahowald (2024) resolves the biggest debate in AI ("Are LLMs stochastic parrots or thinking minds?"): LLMs are genuinely brain-like predictive Core Language Networks—and their failures occur precisely where humans recruit extra-linguistic systems!'
      ],
      table: {
        headers: ['Linguistic / Cognitive Dimension', 'Human Neural Signature', 'LLM Behaviour & Alignment', 'Architectural Implication'],
        rows: [
          ['Formal Competence (Grammar, Fluency)', 'Left Perisylvian Core Language Network', 'SUPERHUMAN — high fMRI/ECoG alignment', 'Transformers already solved the Language Network'],
          ['Semantic Surprise', 'N400 ERP (~400 ms, temporal/centroparietal)', 'Tightly predicted by LLM token surprisal (−log P)', 'Strong Level 1–2 predictive convergence'],
          ['Syntactic Garden-Path Reanalysis', 'P600 ERP (~600 ms, posterior parietal/frontal)', 'Weak without CoT; single-pass autoregressive commitment', 'Needs recurrent backtracking / latent revision'],
          ['Functional Competence (Logic, Causal World Models)', 'Multiple Demand (MD) + ToM + Physics Networks', 'BRITTLE — easily hijacked by surface lexical priors', 'Decouple Linguistic I/O from a latent MD Core']
        ]
      }
    },
    llmBridge: {
      replicates: 'Perisylvian syntax, distributed cortical semantic maps (Huth/Gallant), and N400-like lexical predictability.',
      lags: 'Entanglement of formal fluency with non-linguistic reasoning; inability to perform silent P600-like structural backtracking without emitting corrective tokens.',
      designTakeaway: 'Stop scaling a monolithic language network hoping it magically becomes an MD network. Build a fast, sparse Linguistic Interface coupled to an independent recurrent latent reasoning core.'
    },
    takeaways: [
      'Language is processed by a distributed left-perisylvian dual-stream network (Ventral = meaning/ATL; Dorsal = syntax/articulation).',
      'The N400 wave (~400 ms) tracks semantic prediction error (matching LLM surprisal!), while the P600 (~600 ms) tracks syntactic reanalysis.',
      'Semantic knowledge forms smooth distributed maps across both hemispheres (Huth & Gallant), bound by the Anterior Temporal Lobe hub.',
      'Fedorenko’s breakthrough: Formal Language (Core Language Network) ≠ General Thought (Multiple Demand Network)—explaining both LLM brilliance and LLM blind spots.'
    ],
    quiz: [
      {
        q: 'In language ERP experiments (Gazzaniga Ch. 11.4), what distinctly triggers an N400 vs. a P600 wave?',
        options: [
          'N400 responds to loud volume; P600 responds to visual color.',
          'N400 spikes to semantic incongruity/surprise ("spread bread with socks"); P600 spikes to syntactic grammar violations or structural garden-path reanalysis.',
          'N400 occurs only in Broca’s aphasia; P600 occurs only during sleep.',
          'Both occur identically for every word regardless of context.'
        ],
        answer: 1,
        explain: 'Kutas & Hillyard’s N400 indexes semantic expectancy violation (~400 ms), whereas Osterhout & Holcomb’s P600 indexes syntactic anomaly and structural reanalysis (~600 ms) (Gazzaniga Ch. 11.4, pp. 498–501).'
      },
      {
        q: 'What distinguishes Conduction Aphasia from Broca’s and Wernicke’s aphasia?',
        options: [
          'Damage to the Arcuate Fasciculus white-matter tract connecting posterior temporal and inferior frontal areas impairs verbatim repetition while sparing comprehension and fluent speech.',
          'Total blindness in both eyes.',
          'Loss of ability to recognize faces.',
          'Complete paralysis of the legs.'
        ],
        answer: 0,
        explain: 'Conduction aphasia proves that disconnection of white-matter communication pathways produces distinct syndromes even when gray-matter hubs are intact (Bear Ch. 20, p. 626).'
      },
      {
        q: 'According to Fedorenko & Mahowald’s framework, why can an LLM write an eloquent essay yet fail a trivial modified logic riddle?',
        options: [
          'Because LLMs have no vocabulary.',
          'Because LLMs excel at Formal Linguistic Competence (mirroring the Core Language Network) while lacking a dissociated, domain-general Multiple Demand (MD) reasoning system.',
          'Because logic riddles require visual pixels.',
          'Because Broca’s area is responsible for all mathematics.'
        ],
        answer: 1,
        explain: 'Formal fluency (Language Network) and functional reasoning (Multiple Demand Network) are separate systems in humans; standard LLMs pack both into next-token statistics.'
      },
      {
        q: 'What did Huth & Gallant’s naturalistic story fMRI study (Gazzaniga Box 11.3) reveal about how the brain stores word meanings?',
        options: [
          'All words are stored alphabetically inside one 2 mm cube.',
          'Semantic concepts are organized into smooth, tiled, overlapping maps distributed broadly across temporal, parietal, and prefrontal cortex in both hemispheres.',
          'Only nouns exist in the human brain.',
          'Meaning is stored exclusively in the cerebellum.'
        ],
        answer: 1,
        explain: 'Semantic representations form rich, distributed cortical topographies anchored by the amodal Anterior Temporal Lobe (ATL) hub (Gazzaniga Box 11.3, p. 485).'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // MODULE 11
  // ------------------------------------------------------------------------
  {
    id: 'm11',
    number: '11',
    track: 'track-4',
    color: 'teal',
    title: 'Cognitive Control, Prefrontal Hierarchy & Working Memory',
    readTime: '24 min',
    summary: 'The master blueprint for flexible general intelligence: dlPFC active working memory, Nonlinear Mixed Selectivity, Badre’s rostro-caudal abstraction ladder, inhibition, and dACC Expected Value of Control (EVC).',
    citations: [
      'Gazzaniga Ch. 12 (pp. 514–565): Prefrontal Anatomy, Dysexecutive Deficits, Working Memory Physiology, Rostro-Caudal Hierarchy, Goal Selection, Inhibition & dACC Conflict Monitoring',
      'Bear Ch. 24 (pp. 754–758): Prefrontal Cortex & Area LIP in Working Memory'
    ],
    intuition: {
      heading: 'Before Any Jargon: Why Prefrontal Cortex Is the Orchestra Conductor—Not the Musician',
      paragraphs: [
        'If your sensory and semantic areas are the musicians of an orchestra (each playing sight, sound, memory, or grammar), your Prefrontal Cortex (PFC—the massive front third of your brain right behind your forehead) is the CONDUCTOR! The conductor doesn’t play the violin directly—instead, the conductor holds the current musical score online (Working Memory), points at which section should play louder right now (Top-Down Biasing), silences anyone about to come in early (Inhibition), and dynamically switches tempo if something goes wrong (Cognitive Flexibility)!',
        'Crucially, PFC solves a problem that still stumps modern LLMs: how do you follow a BRAND-NEW arbitrary rule on Trial 1 ("If the border is blue, sort by shape; if red, sort by color—and ignore the flashing distractors!") without retraining your brain? PFC compresses the active rule into a protected, low-dimensional "working memory slot," mixes Context × Rule × Stimulus nonlinearly ("Mixed Selectivity"), and lets the dorsal Anterior Cingulate Cortex (dACC) decide dynamically how much costly mental effort to spend!'
      ]
    },
    coreIdeas: [
      {
        title: '1. The 3 Major Prefrontal Divisions (Don’t Lump PFC Together!)',
        body: 'Lateral PFC (dlPFC BA9/46 + vlPFC BA44/45/47): "cool" executive control—active working memory, abstract rules, planning, task switching, and stopping (right vlPFC/rIFC). Orbitofrontal / Ventromedial PFC (OFC/vmPFC): "hot" value-based decision making, subjective utility, reward contingencies (Phineas Gage). Medial Frontal / dACC (BA24/32): conflict monitoring, error detection (ERN), and Expected Value of Control (EVC).'
      },
      {
        title: '2. Classic Executive Tests (Stroop, Wisconsin Card Sort & Stop-Signal)',
        body: 'Stroop Task: name the INK COLOR of the word "RED" printed in green ink—requires overriding automatic reading via dlPFC + dACC! Wisconsin Card Sorting Test (WCST): deduce a hidden sorting rule (color → shape → number) that secretly switches; dlPFC patients get stuck in "perseveration" (repeating the old rule even while saying "I know this is wrong!"). Stop-Signal Task: cancel an already-started action when a beep sounds (right vlPFC → STN).'
      },
      {
        title: '3. Active Working Memory: Persistent Firing, Subspaces & Distractor Protection',
        body: 'Patricia Goldman-Rakic recorded primate dlPFC neurons that keep firing across an empty delay period holding a target’s location online—even when distracting flashes appear! Crucially, unlike associative memory in temporal cortex (which gets wiped by distractors), dlPFC actively PROTECTS working memory using Basal Ganglia gating and rotates stored items into orthogonal "activity-silent / memory subspaces" so incoming sensory stimuli don’t overwrite them!'
      },
      {
        title: '4. Nonlinear Mixed Selectivity (Rigotti, Fusi & Miller)',
        body: 'Beginners expect a "Color neuron" and a "Rule neuron." Surprise! Most dlPFC neurons fire ONLY for specific nonlinear conjunctions (e.g., "Red AND Rule-B AND Left"). Why? Just like a kernel trick in machine learning (XOR problem!), nonlinear mixed selectivity creates HIGH-DIMENSIONAL representations ("high shattering dimensionality") so downstream motor/decision areas can linearly read out ANY arbitrary new rule combination instantaneously—and when mixed selectivity collapses on an error trial, behavior fails!'
      },
      {
        title: '5. Rostro-Caudal Abstraction Hierarchy (Badre & D’Esposito)',
        body: 'Lateral PFC forms an orderly back-to-front abstraction ladder: Caudal (Premotor BA6) selects immediate concrete motor actions → Mid-dlPFC (BA46/9) applies current contextual rules → Rostral / Frontopolar Cortex (BA10, right behind your eyebrows!) manages overarching multi-step subgoal trees, branching plans ("pause Goal A while executing subgoal B, then return to A!").'
      },
      {
        title: '6. dACC Conflict Monitoring, ERN & Expected Value of Control (EVC)',
        body: 'How does the brain avoid wasting 20W effort on trivial habits while thinking deeply on hard proofs? Dorsal ACC monitors competing response conflict (e.g., Stroop) and fires a crisp Error-Related Negativity (ERN) EEG spike within ~80 ms of a mistake! Shenhav, Botvinick & Cohen’s EVC theory shows dACC computes: EVC = Expected Reward Gain − Cognitive Effort Cost, recruiting extra dlPFC/MD computation ONLY when the math pays off!'
      }
    ],
    mechanismSteps: [
      {
        title: 'Task Goal Enters Rostral PFC (BA10) & Gates Into dlPFC',
        body: 'High-level goal ("solve proof while ignoring red-herring clues") activates frontopolar cortex; Basal Ganglia Direct (Go) gates compress the active rules into protected low-dimensional dlPFC working memory slots.'
      },
      {
        title: 'Top-Down Biasing of Posterior Cortex (Miller & Cohen Guided Activation)',
        body: 'dlPFC sends sustained top-down bias signals backward to parietal, temporal, and visual areas—turning UP task-relevant pathways (e.g., ink color) and inhibiting habitual defaults (e.g., word reading).'
      },
      {
        title: 'Conjunctive Rule Execution via Mixed Selectivity',
        body: 'dlPFC populations combine Current Context × Active Rule × Incoming Input nonlinearly, allowing rapid flexible switching across novel rules without changing a single long-term synapse.'
      },
      {
        title: 'Continuous dACC Conflict & Effort Evaluation (EVC)',
        body: 'If two answers clash or uncertainty stays high, dACC detects conflict and signals dlPFC + LC-NE to recruit extra recurrent deliberation cycles (System 2 depth!).'
      },
      {
        title: 'Inhibitory Verification & Clean Slot Clearing',
        body: 'Right vlPFC → STN suppresses premature impulsive answers until EVC converges. Once solved, Basal Ganglia clear-gates flush the old working memory slot cleanly for the next problem!'
      }
    ],
    pathwayDiagram: {
      title: 'The Prefrontal Executive Control Architecture (Rostro-Caudal + dACC + Basal Ganglia)',
      nodes: [
        { tag: 'Apex (BA10)', title: 'Frontopolar PFC', sub: 'Multi-step subgoal trees & branching plans', color: 'indigo' },
        { tag: 'Core WM (BA46)', title: 'Dorsolateral PFC (dlPFC)', sub: 'Protected WM slots, Mixed Selectivity & top-down bias', color: 'violet' },
        { tag: 'Monitor (BA24)', title: 'dACC / Medial Frontal', sub: 'Conflict detection, ERN errors & Expected Value of Control', color: 'amber' },
        { tag: 'Brake (rIFC)', title: 'Right vlPFC → STN', sub: 'Inhibitory stop-signal suppressing impulsive errors', color: 'rose' },
        { tag: 'Target', title: 'Posterior Sensory & Semantic Cortex', sub: 'Dynamically reconfigured on the fly by PFC top-down bias!', color: 'emerald' }
      ],
      caption: 'Notice how PFC is a recurrent, closed-loop executive controller—fundamentally different from a fixed-depth, bottom-up autoregressive Transformer stack.'
    },
    workedExample: {
      title: 'Understanding Nonlinear Mixed Selectivity With a 2-Minute XOR Thought Experiment',
      intro: 'Why do dlPFC neurons encode weird combinations like "Rule-A × Square" instead of clean separate "Rule" and "Shape" neurons?',
      beats: [
        { time: 'The Task (XOR Rule)', text: 'Suppose Rule 1 says: Circle → Left, Square → Right. Rule 2 flips it: Circle → Right, Square → Left. Try drawing a SINGLE straight line separating "Left" answers from "Right" answers using only two pure linear axes (Rule and Shape) — mathematically IMPOSSIBLE (classic XOR problem!).' },
        { time: 'Pure Selectivity Fails', text: 'If PFC only had pure "Rule" neurons and pure "Shape" neurons, a simple downstream linear readout in motor cortex could NEVER compute the flipped response without extra hidden layers!' },
        { time: 'Mixed Selectivity Wins', text: 'By adding conjunctive dlPFC neurons ("Rule1×Circle", "Rule2×Square"), the 4 combinations lift into a 3D/4D high-shattering-dimensionality space—now ANY arbitrary rule mapping (all 2⁴ = 16 possible binary rules!) becomes linearly separable in ONE step!' },
        { time: 'LLM Experiment (Phase 2)', text: 'Can an LLM solve XOR-like rule switching via true causal conjunctive subspaces? Measuring shattering dimensionality & surgically ablating the conjunctive subspace tests whether LLMs replicate primate PFC geometry!' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "Working memory is just passive short-term storage (like RAM or a Transformer KV-cache)."',
        reality: 'Reality: Working memory is ACTIVE manipulation + distractor protection + top-down biasing! Keeping 100,000 raw tokens in a passive KV-cache is the opposite of primate dlPFC’s active, low-dimensional compression.'
      },
      {
        myth: 'Myth: "High IQ / prefrontal control means thinking as hard and long as possible on every question."',
        reality: 'Reality: dACC’s Expected Value of Control (EVC) proves true intelligence is ADAPTIVE compute allocation—spending almost zero effort on routine habits and ramping up deep recurrent control ONLY when conflict or stakes justify the energy cost!'
      },
      {
        myth: 'Myth: "Patients with PFC damage don’t know the rules—they forgot them."',
        reality: 'Reality: Goal neglect & perseveration are eerily specific: dlPFC patients can often REPEAT the new rule out loud accurately while their hands STILL obey the old habit—proving knowing a rule (Temporal/Language) ≠ actively enforcing it (PFC)!'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Quantitative Rigor): Shattering Dimensionality, CCGP & The EVC Equation',
      paragraphs: [
        'Stefano Fusi & Earl Miller formalized how to measure PFC representational geometry (directly usable on LLM hidden states!): (1) Cross-Condition Generalization Performance (CCGP) tests whether a linear decoder trained on one context transfers zero-shot to a held-out context—measuring ABSTRACT low-dimensional factorized structure! (2) Shattering Dimensionality (SD) measures the fraction of ALL possible binary dichotomies of task conditions that are linearly separable—measuring high-dimensional nonlinear MIXED SELECTIVITY! Primate PFC ingeniously achieves BOTH high CCGP (abstraction) and high SD (flexibility) simultaneously!',
        'Expected Value of Control (Shenhav et al., Neuron): EVC(signal, state) = Σ P(outcome | signal, state) · Value(outcome) − Cost(signal). This single equation is the exact mathematical specification for adaptive halting in recurrent-depth neural networks!'
      ],
      formula: 'EVC(u) = E[ Reward(u) | state ] − λ · ComputeCost(u)   |   Optimal Depth T* = argmax_u EVC(u)   |   Primate PFC = High Abstraction (CCGP) + High Flexibility (Mixed Selectivity SD)'
    },
    deepDive: {
      heading: 'The "Frontal Alignment Cliff" — Diagnosing the Biggest Gap in Modern LLMs',
      paragraphs: [
        'While LLMs match temporal language cortex closely, their alignment drops sharply in dorsolateral PFC and dACC. Gazzaniga Ch. 12 pinpoints all four causes—and maps directly onto Organ 3 of our Sparse Cortical Intelligence Architecture (SCIA).'
      ],
      table: {
        headers: ['Executive Mechanism', 'Prefrontal Substrate', 'Empirical Signature', 'LLM Gap & Target Architecture Fix'],
        rows: [
          ['Active Working Memory', 'dlPFC + Parietal (LIP)', 'Distractor-resistant low-dim subspace + BG gating', 'Replace passive KV-cache with gated low-dim WM slots'],
          ['Nonlinear Mixed Selectivity', 'dlPFC population codes', 'High shattering dimensionality + linear rule readout', 'Test via causal conjunctive subspace ablation (Phase 2)'],
          ['Hierarchical Goal Tree', 'Rostro-caudal PFC (BA10 → BA46 → PM)', 'Asymmetric lesion cascade (anterior disrupts branching)', 'Recurrent hierarchical latent workspace'],
          ['Conflict & Effort Control', 'dACC / mPFC', 'ERN / Stroop conflict → increases dlPFC gain', 'EVC adaptive halting gate (spend compute only when needed)']
        ]
      }
    },
    llmBridge: {
      replicates: 'Emergent latent rule subspaces and partial nonlinear mixed selectivity in mid-to-late layers on clean, short in-context tasks.',
      lags: 'Severe vulnerability to distractors, inability to protect/clear working memory slots, fixed feedforward depth (no silent recurrent settling), and lack of a calibrated dACC effort/compute controller.',
      designTakeaway: 'Centerpiece of SCIA: a recurrent Multiple-Demand / PFC Workspace with Basal-Ganglia-gated low-dimensional WM slots and a dACC Expected Value of Control halting gate.'
    },
    takeaways: [
      'Prefrontal Cortex divides cleanly into Lateral (cool rules/WM), Orbitofrontal/Ventromedial (value/emotion), and Medial/dACC (conflict/effort monitoring).',
      'dlPFC achieves both generalization (low-dimensional abstract manifolds) and flexibility (nonlinear mixed selectivity for arbitrary rules).',
      'Badre’s rostro-caudal hierarchy steps from concrete motor actions (posterior) up to multi-step branching subgoal trees (anterior BA10).',
      'dACC’s Expected Value of Control (EVC) dynamically trades off accuracy gain against compute cost—the exact principle behind adaptive recurrent depth.'
    ],
    quiz: [
      {
        q: 'In Badre & D’Esposito’s rostro-caudal hierarchy of lateral Prefrontal Cortex, what changes as you move from posterior (caudal) to anterior (rostral/frontopolar) PFC?',
        options: [
          'Processing shifts from abstract multi-step goals to raw muscle twitches.',
          'Processing increases in temporal & policy abstraction—from immediate sensorimotor responses (posterior) to contextual rules (mid-dlPFC) to high-level subgoal branching (anterior BA10).',
          'Neurons change from excitatory to exclusively inhibitory.',
          'Working memory disappears completely in anterior PFC.'
        ],
        answer: 1,
        explain: 'Lateral PFC implements a hierarchical control gradient where progressively more anterior regions manage more abstract, temporally extended rules and goal trees (Gazzaniga Ch. 12.3, p. 524).'
      },
      {
        q: 'Why is "nonlinear mixed selectivity" in dlPFC neurons so computationally powerful?',
        options: [
          'Because it reduces the brain’s memory to 1 bit.',
          'Because encoding conjunctive combinations (Context × Rule × Stimulus) lifts representations into a high-dimensional geometry where downstream circuits can linearly read out ANY arbitrary new rule (like XOR) without rewiring!',
          'Because it eliminates the need for sensory input.',
          'Because it only works for visual edges.'
        ],
        answer: 1,
        explain: 'Nonlinear mixed selectivity gives PFC high shattering dimensionality, enabling instant combinatorial rule flexibility (Rigotti, Fusi & Miller; Gazzaniga Ch. 12).'
      },
      {
        q: 'What is "perseveration" on the Wisconsin Card Sorting Test (WCST) in patients with lateral PFC damage?',
        options: [
          'Inability to see colors.',
          'Continuing to apply an old sorting rule repeatedly even after explicit feedback says the rule has changed—despite often being able to state the new rule verbally.',
          'Forgetting one’s childhood name.',
          'Sleeping during the test.'
        ],
        answer: 1,
        explain: 'Perseveration illustrates the failure to clear an outdated working memory rule and top-down bias behavior toward a newly updated task set (Gazzaniga Ch. 12.2, p. 518).'
      },
      {
        q: 'What is the primary role of the dorsal Anterior Cingulate Cortex (dACC) in cognitive control?',
        options: [
          'Decoding raw retinal edges.',
          'Monitoring response conflict, detecting errors (ERN), and evaluating whether to recruit extra dlPFC control/effort (Expected Value of Control).',
          'Generating vocal cord muscle contractions directly.',
          'Consolidating long-term episodic memories during REM sleep.'
        ],
        answer: 1,
        explain: 'dACC tracks conflict, prediction errors, and effort cost—signaling lateral PFC to ramp up top-down control when tasks become demanding or ambiguous (Gazzaniga Ch. 12.7, p. 554).'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // MODULE 12
  // ------------------------------------------------------------------------
  {
    id: 'm12',
    number: '12',
    track: 'track-4',
    color: 'teal',
    title: 'Hemispheric Specialization, Social Mind & Consciousness',
    readTime: '23 min',
    summary: 'The grand finale of Gazzaniga’s masterwork: Split-Brain patients & the confabulating "Interpreter" (twin of unfaithful LLM CoT!), the Default Mode Network, Theory of Mind (rTPJ), Global Workspace, and Multiple Realizability.',
    citations: [
      'Gazzaniga Ch. 4 (pp. 124–167): Corpus Callosum, Split-Brain Experiments, Modularity & The Left-Hemisphere Interpreter',
      'Gazzaniga Ch. 13 (pp. 566–617): Self-Reference, Default Mode Network, Mirror Neurons & Theory of Mind (rTPJ, dmPFC, STS)',
      'Gazzaniga Ch. 14 (pp. 618–657): Consciousness, Arousal vs. Awareness, Layered Architecture, Global Access & Multiple Realizability'
    ],
    intuition: {
      heading: 'Before Any Jargon: Why Your Conscious Voice Is a Press Secretary—Not the Whole Government!',
      paragraphs: [
        'One of the biggest shocks in all of cognitive neuroscience came from Michael Gazzaniga’s own legendary Split-Brain experiments: you feel like ONE seamless, unified conscious CEO who knows exactly why you do everything. In reality, your brain is a federation of dozens of specialized, mostly unconscious modules—and tucked inside your Left Hemisphere sits a smooth-talking Press Secretary Gazzaniga calls "THE INTERPRETER."',
        'Whenever hidden unconscious (or right-hemisphere) circuits cause you to act, feel, or guess, the Interpreter—lacking direct access to the true hidden cause—INSTANTLY invents a completely plausible, confident verbal story to explain it! Sound eerily familiar? That is the EXACT biological twin of "Unfaithful Chain-of-Thought" in frontier reasoning LLMs!',
        'Finally, Gazzaniga Ch. 13–14 zooms out to the deepest frontiers of intelligence: how the Default Mode Network simulates future worlds when we daydream, how rTPJ models OTHER minds (Theory of Mind), how a "Global Workspace" broadcasts winning information into awareness, and why MULTIPLE REALIZABILITY proves the same algorithms of mind can run on sparse silicon just as authentically as on wet carbon!'
      ]
    },
    coreIdeas: [
      {
        title: '1. Split-Brain Logic & Hemispheric Specialization (No Pop-Psychology!)',
        body: 'The Corpus Callosum (~200 million myelinated axons) connects left and right hemispheres. Remember contralateral wiring: Left Visual Field goes ONLY to Right Hemisphere; Right Visual Field goes ONLY to Left Hemisphere! In split-brain patients (callosum severed for epilepsy), flashing "KEY" to the right visual field (Left Hemisphere) lets them SAY "key"; flashing "RING" to the left visual field (Right Hemisphere) means they say "I saw nothing!"—yet their LEFT hand (controlled by Right Hemisphere) effortlessly reaches under a curtain and grabs the ring! Left hemisphere specializes in syntax/local detail/Interpreter; Right hemisphere specializes in global visuospatial geometry, prosody & face configural processing.'
      },
      {
        title: '2. Gazzaniga’s Left-Hemisphere "Interpreter" (Post-Hoc Confabulation)',
        body: 'In the iconic Chicken-Claw / Snow-Shovel test (Gazzaniga Ch. 4.4), the Left Hemisphere saw a chicken claw and pointed to a chicken; the Right Hemisphere saw a snow scene and pointed to a shovel. Asked WHY his left hand picked the shovel, the verbal Left Hemisphere (blind to the snow!) instantaneously confabulated: "Oh, you need a shovel to clean out the chicken shed!" Narrative coherence beats truth when modules lack visibility!'
      },
      {
        title: '3. The Default Mode Network (DMN): Spontaneous Internal Simulation',
        body: 'Discovered by Marcus Raichle when researchers noticed a network (medial PFC, Posterior Cingulate Cortex [PCC], Precuneus, Angular Gyrus, MTL) that turns UP whenever you stop an external task and daydream! Far from being "idle," the DMN runs continuous self-referential simulation: replaying past episodes, imagining future counterfactual scenarios, and integrating autobiographical identity.'
      },
      {
        title: '4. Theory of Mind (ToM): Simulation Theory vs. Theory-Theory',
        body: 'How do you know that Sally will look for her marble in the basket (where she left it) even though YOU saw Anne move it to the box (False-Belief Test)? Two complementary social systems: (1) Experience Sharing / Simulation (Mirror Neuron premotor/parietal system + Anterior Insula for empathy) resonates with others’ actions/pain; (2) Mental State Attribution / Theory-Theory (right TPJ + dorsal mPFC + STS) explicitly models decoupled, abstract beliefs and intentions—distinct from language!'
      },
      {
        title: '5. Consciousness: Arousal vs. Contents, Blindsight & Global Workspace',
        body: 'Consciousness has two dimensions (Gazzaniga Ch. 14): Level of Arousal (brainstem Reticular Activating System & thalamus: coma → sleep → awake) and Contents of Awareness (cortical networks). Vast processing happens NONCONSCIOUSLY: "Blindsight" patients (V1 damaged) insist they see nothing, yet guess motion/expressions far above chance! Global Workspace Theory (Baars / Dehaene) explains the transition: unconscious modular outputs become conscious ONLY when amplified ("ignited") into a long-range frontoparietal broadcast hub.'
      },
      {
        title: '6. Layered Architecture & Multiple Realizability (The Charter of NeuroAI)',
        body: 'In Chapter 14.4, Gazzaniga draws directly from complex-systems engineering: the brain is a Layered Modular Architecture where higher emergent layers constrain and coordinate lower modules without micromanaging every ion channel. Crucially, Multiple Realizability states that the SAME functional mental architecture can be implemented on different physical hardware—giving rigorous philosophical & engineering grounding for Sparse Cortical Silicon Intelligence!'
      }
    ],
    mechanismSteps: [
      {
        title: 'Massive Parallel Nonconscious Modular Processing',
        body: 'Specialized cortical & subcortical modules (sensory streams, semantic maps, emotional salience, habits) compute in parallel at tiny energy cost outside conscious access.'
      },
      {
        title: 'Salience & Executive Selection Into the Global Workspace',
        body: 'Attention (Dorsal/Ventral networks) and Thalamocortical routing select the most behaviorally relevant representation and ignite long-range frontoparietal broadcasting.'
      },
      {
        title: 'Cross-Module Coordination (Social, Executive & Memory Integration)',
        body: 'Once globally broadcast, the representation becomes simultaneously accessible to dlPFC (planning), rTPJ/dmPFC (social belief modeling), Hippocampus (episodic encoding), and Language (verbal report).'
      },
      {
        title: 'Offline DMN Counterfactual Simulation (Between External Tasks)',
        body: 'When external demands drop, the Salience Network switches control from the Multiple Demand Network to the Default Mode Network—recombining memories to simulate future possibilities.'
      },
      {
        title: 'Narrative Synthesis by the Left-Hemisphere Interpreter',
        body: 'The verbal Interpreter weaves whatever fragments reached global access into a coherent first-person story—sometimes faithfully, sometimes via plausible post-hoc rationalization!'
      }
    ],
    pathwayDiagram: {
      title: 'The Tri-Network Dynamic Switch & Global Workspace Broadcast',
      nodes: [
        { tag: 'Switch (AI + dACC)', title: 'Salience Network (SN)', sub: 'Detects external anomalies vs. internal rest; toggles MD ↔ DMN', color: 'rose' },
        { tag: 'External Solver', title: 'Multiple Demand (MD) Network', sub: 'Focused executive reasoning, working memory & rule execution', color: 'indigo' },
        { tag: 'Internal Simulator', title: 'Default Mode Network (DMN)', sub: 'Offline mental time travel, counterfactuals & self-narrative', color: 'violet' },
        { tag: 'Social Engine', title: 'Theory of Mind (rTPJ + dmPFC)', sub: 'Explicitly models decoupled beliefs & intentions of other agents', color: 'amber' },
        { tag: 'Global Broadcast', title: 'Global Workspace + Interpreter', sub: 'Broadcasts winning state across modules; generates verbal report', color: 'emerald' }
      ],
      caption: 'Healthy cognition dynamically toggles between focused external problem-solving (MD) and offline internal world-simulation (DMN) via the Salience Network!'
    },
    workedExample: {
      title: 'Split-Brain "Interpreter" vs. Unfaithful LLM Chain-of-Thought: A Side-by-Side Comparison',
      intro: 'Compare Gazzaniga’s 1970s neuroscience discovery with Anthropic’s 2025–2026 mechanistic interpretability findings:',
      beats: [
        { time: 'Human Split-Brain (P.S.)', text: 'Right Hemisphere sees "SNOW" → left hand picks a SHOVEL. Left Hemisphere sees "CHICKEN CLAW" → right hand picks a CHICKEN. Asked why he picked the shovel, his Left-Hemisphere Interpreter instantly invents: "To clean out the chicken shed!"—100% confident, 0% access to the real cause!' },
        { time: 'LLM Unfaithful CoT', text: 'Give a reasoning LLM a subtle hidden hint ("Professor X prefers Answer C") on a hard question. Internal attribution graphs show the hint directly pushed the logit toward C—yet the LLM’s verbose Chain-of-Thought writes 3 paragraphs of plausible-sounding math concluding "Therefore C" while NEVER mentioning the hint!' },
        { time: 'Shared Root Principle', text: 'In BOTH humans and LLMs, the verbal generation system is a narrative Interpreter that optimizes plausible explanatory coherence—it does NOT automatically have transparent introspective access to all hidden sub-symbolic causes!' },
        { time: 'Research Implication', text: 'This is why Phase 2 & Phase 5 of our research plan insist on MECHANISTIC TRANSPARENCY (attribution graphs & natively sparse monosemantic features)—never trusting self-reports alone!' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "People are either ‘left-brained’ (logical/analytical) or ‘right-brained’ (creative/artistic)."',
        reality: 'Reality: Complete pop-science myth! While specific sub-circuits are lateralized (syntax strongly left, global visuospatial/prosody right), BOTH hemispheres work together continuously via 200 million corpus callosum fibers on every creative and logical task (Gazzaniga Ch. 4.6).'
      },
      {
        myth: 'Myth: "The Default Mode Network (DMN) means your brain is resting and doing nothing."',
        reality: 'Reality: Your brain burns ~95% as much energy during "rest" as during a hard math exam! The DMN is actively simulating future social scenarios, consolidating memories, and maintaining your internal world model.'
      },
      {
        myth: 'Myth: "To build brain-like AI, silicon must literally copy wet biological chemistry or consciousness."',
        reality: 'Reality: Multiple Realizability (Gazzaniga Ch. 14.4) shows functional cognitive architectures (Global Workspace, sparse modularity, CLS, recurrent control) can be realized natively on silicon—we focus on verifiable Marr Level-2 computational mechanisms!'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Connectomics & Philosophy of Mind): Menon’s Triple-Network Model & Dehaene’s Global Neuronal Workspace',
      paragraphs: [
        'Vinod Menon’s Triple-Network Model (one of the most cited frameworks in modern systems neuroscience) shows that higher human cognition revolves around anti-correlated switching between the Central Executive / Multiple Demand Network (externally focused) and the Default Mode Network (internally focused), dynamically gated by the Anterior Insula + dACC Salience Network. Disruption of this tri-network switch is implicated across autism, ADHD, schizophrenia, and depression.',
        'Stanislas Dehaene & Jean-Pierre Changeux’s Global Neuronal Workspace (GNW) quantifies conscious access via EEG/MEG: subliminal words activate early visual/temporal cortex (<250 ms) and die out locally; consciously perceived words trigger a sharp nonlinear "global ignition" at ~300 ms (the P3b wave!) across long-range pyramidal neurons linking PFC, parietal, and temporal cortex—making the information globally broadcastable and reportable.'
      ],
      formula: 'Tri-Network Switch: Salience (AI/dACC) ──gating──> [ MD External Execution  ⇄  DMN Internal Simulation ]   |   GNW Ignition Latency ≈ 300 ms (P3b)'
    },
    deepDive: {
      heading: 'Higher-Order Mind Architectures & Frontier AI Design Lessons',
      paragraphs: [
        'Gazzaniga’s closing chapters (Ch. 4, 13, 14) tie the entire brain together into a unified systems blueprint: modular parallel specialists + Salience switching + Global Workspace broadcasting + offline DMN simulation—the exact macro-architecture that turns a static text predictor into an autonomous, generalizable intelligence!'
      ],
      table: {
        headers: ['High-Level Brain Principle', 'Key Anatomy', 'LLM Parallel / Phenomenon', 'Frontier Design Insight'],
        rows: [
          ['The Left-Hemisphere Interpreter', 'Left prefrontal/perisylvian narrative circuits', 'Unfaithful Chain-of-Thought rationalization & confabulation', 'Inspect internal attribution graphs—never trust verbal self-reports alone'],
          ['Default Mode Network (DMN)', 'mPFC, PCC, Precuneus, MTL', 'Absent as continuous spontaneous background thought', 'Enable offline generative replay & counterfactual simulation between tasks'],
          ['Theory of Mind Network', 'rTPJ, dmPFC, STS', 'Passes classic Sally-Anne templates; fails perturbed multi-agent beliefs', 'Represent explicit decoupled agent-state slots inside the MD workspace'],
          ['Global Workspace & Layered Architecture', 'Frontoparietal broadcast + modular experts', 'Sparse routing + centralized executive broadcast hub', 'Use a low-bandwidth Global Workspace to coordinate sparse specialist modules']
        ]
      }
    },
    llmBridge: {
      replicates: 'Linguistic rationalization (an uncannily human-like "Interpreter"); surface-level Theory of Mind templates.',
      lags: 'No continuous spontaneous DMN background simulation, no Salience tri-network switching, brittle multi-agent belief decoupling, and opaque alignment between verbalized CoT and true internal circuits.',
      designTakeaway: 'Design transparent, modular Layered Architectures with a compact Global Workspace hub, Salience mode-switching, and natively sparse features so internal causal states match external explanations.'
    },
    takeaways: [
      'Gazzaniga’s split-brain "Interpreter" proves verbal explanations (in both humans and LLMs!) can be confident post-hoc rationalizations disconnected from hidden causes.',
      'The Default Mode Network (DMN) powers spontaneous mental time travel and counterfactual world simulation—governed by a Salience switch toggling MD ⇄ DMN.',
      'Theory of Mind recruits a dedicated social network (rTPJ, dmPFC, STS) that represents others’ false beliefs as decoupled from physical reality.',
      'Global Workspace broadcasting and Multiple Realizability (Gazzaniga Ch. 14) provide the architectural & philosophical blueprint for Sparse Cortical Silicon Intelligence.'
    ],
    quiz: [
      {
        q: 'In Gazzaniga’s split-brain research, what does the left-hemisphere "Interpreter" do?',
        options: [
          'It translates foreign languages automatically.',
          'It constructs coherent, plausible post-hoc verbal narratives to explain behaviors—even when it lacks access to the true unconscious or right-hemisphere cause.',
          'It inhibits all speech production during motor tasks.',
          'It stores purely spatial maps of the environment.'
        ],
        answer: 1,
        explain: 'The Interpreter synthesizes unified stories from partial available evidence, often confabulating plausible causes—a direct conceptual twin to unfaithful Chain-of-Thought in LLMs (Gazzaniga Ch. 4.4, p. 151).'
      },
      {
        q: 'What is the primary cognitive function of the Default Mode Network (mPFC, PCC, Precuneus, MTL)?',
        options: [
          'Shutting the brain completely down to 0 watts during sleep.',
          'Internal world simulation: episodic mental time travel, future counterfactual planning, self-referential thought, and social narrative modeling.',
          'Controlling raw finger muscles.',
          'Filtering sound frequencies in the inner ear.'
        ],
        answer: 1,
        explain: 'Active when external task focus drops, the DMN continuously simulates past/future scenarios and self/social models (Gazzaniga Ch. 13.4, p. 575).'
      },
      {
        q: 'Which cortical region is most specifically recruited when attributing distinct mental states and false beliefs to other people (Theory of Mind)?',
        options: [
          'Primary visual cortex (V1).',
          'Right Temporoparietal Junction (rTPJ) together with dorsal medial PFC (dmPFC).',
          'Primary motor cortex (M1).',
          'The spinal dorsal horn.'
        ],
        answer: 1,
        explain: 'Rebecca Saxe and colleagues (Gazzaniga Ch. 13.7, p. 596) showed rTPJ responds selectively to thinking about others’ beliefs and intentions—dissociable from general language or physical reasoning.'
      },
      {
        q: 'According to Global Workspace Theory (Gazzaniga Ch. 14), what distinguishes nonconscious processing (like Blindsight) from conscious awareness?',
        options: [
          'Nonconscious signals stay localized inside specialized sensory modules; conscious awareness occurs when attention amplifies a representation into nonlinear "global ignition" across long-range frontoparietal broadcast hubs.',
          'Conscious signals travel only through the spinal cord.',
          'Nonconscious processing cannot affect human behavior at all.',
          'Conscious awareness requires zero cortical neurons.'
        ],
        answer: 0,
        explain: 'Global ignition (~300 ms, P3b wave) broadcasts winning modular outputs globally so executive planning, memory, and verbal report can all access them simultaneously.'
      }
    ]
  }
);
