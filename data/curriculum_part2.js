// Track III (Modules 7-9) & Track IV (Modules 10-12)
// Distilled from Bear, Connors & Paradiso (3rd Ed.) and Gazzaniga, Ivry & Mangun (5th Ed.)

window.NEURO_MODULES_PART2 = [
  {
    id: 'm7',
    number: '07',
    track: 'track-3',
    color: 'violet',
    title: 'Memory Systems & Complementary Learning Systems (CLS)',
    readTime: '14 min',
    summary: 'Why the brain splits memory into a fast, sparse Hippocampus and a slow, generalized Neocortex—from Patient H.M. to place cells and sleep-driven replay consolidation.',
    citations: [
      'Gazzaniga Ch. 9 (pp. 378–425): Patient H.M., Memory Taxonomy, MTL, Recollection vs. Familiarity & Sleep Consolidation',
      'Bear Ch. 24 (pp. 725–758): Declarative vs. Nondeclarative Memory, Lashley, Hebb, H.M., Place Cells, Striatum & PFC Working Memory',
      'Bear Ch. 19 (pp. 585–615): Brain Rhythms, Non-REM/REM Sleep & Consolidation'
    ],
    labLink: 'cls',
    coreIdeas: [
      {
        title: 'Multiple Dissociable Memory Systems (Patient H.M.)',
        body: 'Following bilateral medial temporal lobe (MTL) resection, Patient H.M. lost the ability to form new Declarative memories (anterograde amnesia for facts & episodes) while retaining intact Working Memory, old remote semantic memories, and Nondeclarative procedural learning (mirror-drawing skill).'
      },
      {
        title: 'Declarative vs. Nondeclarative Taxonomy',
        body: 'Declarative (explicit, MTL-dependent): Episodic (autobiographical events bound in space/time) & Semantic (general world facts). Nondeclarative (implicit, MTL-independent): Procedural skills/habits (Basal Ganglia/Cerebellum), Perceptual Priming (neocortex), Classical Conditioning (Amygdala/Cerebellum).'
      },
      {
        title: 'Hippocampal Microcircuit: Pattern Separation & Completion',
        body: 'The Dentate Gyrus (DG) uses extreme sparse coding (~1–2%) to separate overlapping experiences into orthogonal indices (preventing interference). Area CA3 uses dense recurrent collaterals to perform rapid associative Pattern Completion from partial cues—and builds relational cognitive maps (O’Keefe Place Cells & Moser Grid Cells).'
      },
      {
        title: 'Systems Consolidation & Sleep Replay (CLS Theory)',
        body: 'Why not store everything directly in neocortex? McClelland, McNaughton & O’Reilly’s CLS theory proves fast updates overwrite overlapping semantic weights (catastrophic forgetting). Instead, the hippocampus rapidly indexes episodes by day and replays them via sharp-wave ripples during Non-REM sleep so neocortex gradually integrates general structure.'
      }
    ],
    deepDive: {
      heading: 'Why CLS Explains Catastrophic Forgetting in Modern LLMs',
      paragraphs: [
        'Modern LLMs are essentially a frozen Neocortex with NO Hippocampus and NO Sleep Consolidation. Stuffing new facts into the context window mimics fragile short-term buffering; fine-tuning weights directly on new episodes destroys older capabilities via catastrophic forgetting.',
        'Notice also Gazzaniga Ch. 9.5’s dissociation between Recollection (hippocampus: retrieving full relational context of an episode) and Familiarity (perirhinal cortex: fast scalar recognition strength)—plus the Horner–Burgess finding that human episodic memory retrieves multi-element events HOLISTICALLY via CA3 pattern completion.'
      ],
      table: {
        headers: ['Memory System', 'Primary Brain Substrate', 'Learning Speed & Coding', 'LLM Equivalent & Gap'],
        rows: [
          ['Working Memory', 'dlPFC + Parietal + Basal Ganglia gating', 'Instantaneous, active, capacity-limited (~4–7 chunks)', 'KV-cache (passive, unbounded, distractor-prone)'],
          ['Episodic Memory', 'Hippocampus (DG/CA3/CA1) + Entorhinal', 'One-shot fast, ultra-sparse orthogonal indices', 'ABSENT in weights (crude proxy: external RAG)'],
          ['Semantic Memory', 'Distributed Neocortex (Anterior Temporal Hub)', 'Slow, statistical, overlapping compositional manifolds', 'REPLICATED (Pretrained MLP/residual weights)'],
          ['Procedural / Habit', 'Striatum (Basal Ganglia) + Cerebellum', 'Gradual reinforcement/error-driven automaticity', 'Partially approximated by RLHF/SFT post-training']
        ]
      }
    },
    llmBridge: {
      replicates: 'Neocortical slow statistical semantic memory (distributed parametric world knowledge learned over massive corpora).',
      lags: 'Complete absence of fast, pattern-separated episodic learning in weights and offline generative replay consolidation—causing catastrophic forgetting during continual learning.',
      designTakeaway: 'Build Dual-Speed CLS architectures: a fast-weight sparse hippocampal indexer (like Titans/Hopfield with Dentate Gyrus expansion) paired with periodic offline generative sleep replay into slow sparse cortical weights.'
    },
    takeaways: [
      'Memory is not one monolithic buffer—H.M. proved declarative episodic encoding (MTL) is separate from working memory (PFC) and procedural skills (striatum).',
      'Dentate Gyrus pattern separation prevents interference between similar episodes; CA3 recurrence enables holistic pattern completion.',
      'Complementary Learning Systems (fast sparse hippocampus + slow sleep-replayed neocortex) is the mathematical cure for catastrophic forgetting.'
    ],
    quiz: [
      {
        q: 'Which cognitive capacities remained INTACT in Patient H.M. after bilateral removal of his hippocampus/MTL?',
        options: [
          'Forming new long-term declarative facts and remembering new people he met.',
          'Short-term working memory (digit span while rehearsing), remote childhood semantic knowledge, and procedural motor skill learning (mirror drawing).',
          'Spatial navigation in completely new cities.',
          'Nothing—he lost all language, intelligence, and consciousness.'
        ],
        answer: 1,
        explain: 'H.M. demonstrated a classic dissociation: MTL is required to consolidate new declarative memories, NOT for immediate working memory, remote neocortical knowledge, or striatal/cerebellar procedural learning (Gazzaniga Ch. 9.2, p. 382; Bear Ch. 24, p. 738).'
      },
      {
        q: 'Why can’t the neocortex simply learn every new episode in one shot without a hippocampus (CLS theory)?',
        options: [
          'Because neocortical neurons lack glutamate receptors.',
          'Because neocortex uses overlapping distributed representations to generalize; large one-shot weight updates would overwrite existing shared representations (catastrophic interference).',
          'Because the neocortex is smaller than the hippocampus.',
          'Because neocortex only processes visual edges.'
        ],
        answer: 1,
        explain: 'Overlapping representations allow smooth semantic generalization but suffer catastrophic forgetting under high learning rates—requiring a sparse, orthogonal fast learner (hippocampus) plus interleaved offline replay.'
      }
    ]
  },
  {
    id: 'm8',
    number: '08',
    track: 'track-3',
    color: 'violet',
    title: 'Synaptic Plasticity, Hebbian Learning & Critical Periods',
    readTime: '12 min',
    summary: 'From Donald Hebb’s cell assemblies and NMDA coincidence detectors to LTP/LTD, Spike-Timing-Dependent Plasticity (STDP), and developmental critical periods.',
    citations: [
      'Bear Ch. 25 (pp. 761–792): LTP, LTD, NMDA Coincidence Detection, STDP (Box 25.1), CaMKII, CREB & Structural Plasticity',
      'Bear Ch. 23 (pp. 689–722): Wiring the Brain, Synaptic Pruning, Competition & Critical Periods',
      'Gazzaniga Ch. 9.7 (pp. 418–423) & Ch. 2.7 (pp. 63–69): Cellular Basis of Memory & Brain Development'
    ],
    coreIdeas: [
      {
        title: 'Hebb’s Postulate & Cell Assemblies',
        body: 'Donald Hebb (1949) proposed that "cells that fire together, wire together," forming distributed cell assemblies where activating a subset of neurons ignites the entire memory ensemble. Crucially, biological plasticity is LOCAL—each synapse updates using only local pre/post activity plus global neuromodulation.'
      },
      {
        title: 'The NMDA Receptor: Molecular Coincidence Detector',
        body: 'Long-Term Potentiation (LTP) in hippocampal CA1 requires BOTH presynaptic glutamate release AND strong postsynaptic depolarization (to expel the Mg2+ block from NMDA channels). Ca2+ influx activates CaMKII → inserts more AMPA receptors (early LTP) → triggers CREB gene transcription & new dendritic spines (late consolidated LTP).'
      },
      {
        title: 'Spike-Timing-Dependent Plasticity (STDP) & LTD',
        body: 'Timing matters to the millisecond (Bear Box 25.1): if presynaptic spikes arrive ~10 ms BEFORE postsynaptic spikes (causal prediction!), the synapse strengthens (LTP). If pre arrives AFTER post, the synapse weakens (LTD)—naturally encoding causal temporal sequences!'
      },
      {
        title: 'Developmental Pruning & Critical Periods',
        body: 'Infant brains overproduce synapses massively, then sculpt precise sparse circuits through activity-dependent synaptic competition and pruning (Bear Ch. 23). Critical periods close via inhibitory maturation and perineuronal nets—locking in efficient foundational structure.'
      }
    ],
    deepDive: {
      heading: 'Local Three-Factor Learning vs. Global Backpropagation',
      paragraphs: [
        'Backpropagation requires symmetric backward weight transport and halting the entire network to pass global error gradients through 100+ layers—biologically implausible and costly for continual online learning.',
        'Biology uses Three-Factor Local Plasticity: Δw_ij = f(Pre_i, Post_j, Neuromodulator_global). Local Hebbian/STDP eligibility traces mark synapses that recently contributed to an activity pattern, and a delayed global neuromodulatory signal (dopamine/norepinephrine) converts eligible traces into permanent weight changes.'
      ],
      table: {
        headers: ['Learning Mechanism', 'Biological Implementation', 'Key Property', 'AI / LLM Counterpart'],
        rows: [
          ['Early LTP / Fast Plasticity', 'AMPA trafficking via CaMKII (minutes–hours)', 'Rapid reversible synaptic tagging', 'Test-time fast weights / Titans memory module'],
          ['Late LTP / Structural Consolidation', 'CREB protein synthesis & new dendritic spines', 'Permanent low-energy structural change', 'Consolidated slow parametric weights'],
          ['STDP (Pre-before-Post)', 'Millisecond causal timing window', 'Learns directional causal sequences locally', 'Causal autoregressive prediction (global loss)'],
          ['Synaptic Pruning & Critical Periods', 'Overproduction → competition → sparse stabilization', 'Creates extreme wiring & energy efficiency', 'Lottery Ticket / Magnitude pruning / Pretraining phase transitions']
        ]
      }
    },
    llmBridge: {
      replicates: 'Developmental phase transitions during LLM pretraining (induction head formation, grokking) mirror biological critical-period circuit crystallization.',
      lags: 'Weights freeze completely after training; no local three-factor eligibility traces or online test-time synaptic tagging.',
      designTakeaway: 'Use fast local/three-factor test-time updates for rapid adaptation (early LTP analogue), while reserving global/replayed updates for slow structural consolidation (late LTP analogue).'
    },
    takeaways: [
      'The NMDA receptor is nature’s molecular AND-gate—requiring both presynaptic input and postsynaptic firing to trigger LTP.',
      'STDP wires causal direction directly into synapses: pre-before-post strengthens, post-before-pre weakens.',
      'Brains start overconnected and aggressively PRUNE into sparse, energy-efficient circuits during critical periods.'
    ],
    quiz: [
      {
        q: 'Why is the NMDA glutamate receptor called a "molecular coincidence detector"?',
        options: [
          'Because it only activates during daylight.',
          'Because opening its Ca2+ channel requires BOTH presynaptic glutamate binding AND postsynaptic depolarization to expel its Mg2+ ion block.',
          'Because it responds exclusively to GABA.',
          'Because it fires randomly without any inputs.'
        ],
        answer: 1,
        explain: 'At resting membrane potential, Mg2+ plugs the NMDA pore. Only when presynaptic glutamate binds AND the postsynaptic neuron is already depolarized does Mg2+ leave, admitting Ca2+ to trigger LTP (Bear Ch. 25, p. 779).'
      },
      {
        q: 'In Spike-Timing-Dependent Plasticity (STDP), what happens when a presynaptic neuron fires 10 ms BEFORE the postsynaptic neuron?',
        options: [
          'The synapse undergoes Long-Term Depression (LTD).',
          'The synapse undergoes Long-Term Potentiation (LTP), reinforcing causal sequence prediction.',
          'The axon immediately demyelinates.',
          'Nothing happens regardless of spike order.'
        ],
        answer: 1,
        explain: 'Pre-before-post firing implies the presynaptic spike helped cause the postsynaptic spike, driving LTP; post-before-pre drives LTD (Bear Box 25.1, p. 782).'
      }
    ]
  },
  {
    id: 'm9',
    number: '09',
    track: 'track-3',
    color: 'violet',
    title: 'Emotion, Value & Diffuse Neuromodulatory Systems',
    readTime: '14 min',
    summary: 'How four tiny brainstem nuclei (NE, DA, ACh, 5-HT) broadcast global uncertainty, surprise, and reward prediction errors—dynamically tuning the entire neocortex.',
    citations: [
      'Bear Ch. 15 (pp. 481–507): The Four Diffuse Modulatory Systems (LC-NE, Raphe 5-HT, VTA/SNc DA, Basal Forebrain ACh)',
      'Bear Ch. 16 & 18 (pp. 522–526, 563–582): Dopamine & Reward, Amygdala, Fear Conditioning & Phineas Gage',
      'Gazzaniga Ch. 10 (pp. 426–473) & Ch. 12.4 (pp. 526–539): Emotion Networks, Somatic Markers & Dopamine RPE'
    ],
    labLink: 'neuromod',
    coreIdeas: [
      {
        title: 'Locus Coeruleus — Norepinephrine (LC-NE): Unexpected Uncertainty',
        body: 'A tiny pontine nucleus projecting across the entire cortex. Tonic NE regulates arousal/exploration; phasic NE bursts signal UNEXPECTED UNCERTAINTY (a world changepoint!)—acting as a global network reset that boosts plasticity and learning rate.'
      },
      {
        title: 'VTA / Substantia Nigra — Dopamine (DA): Reward Prediction Error',
        body: 'Wolfram Schultz’s landmark recordings showed DA neurons do NOT encode raw reward—they encode Reward Prediction Error (RPE = Actual − Expected): firing above baseline for better-than-expected outcomes (+RPE), staying flat for fully predicted rewards, and dipping below baseline when expected reward is omitted (−RPE).'
      },
      {
        title: 'Basal Forebrain — Acetylcholine (ACh): Expected Uncertainty & Precision',
        body: 'ACh regulates cortical excitability, selective attention, and the balance between bottom-up sensory encoding vs. top-down memory recall—helping the brain ignore random expected noise (oddballs) while boosting precision for informative sensory inputs.'
      },
      {
        title: 'Amygdala, vmPFC & Emotion as Value/Salience Computing',
        body: 'Emotion is NOT the enemy of reason! LeDoux mapped fast subcortical (thalamus → amygdala) vs. slow cortical routes; Damasio’s Somatic Marker Hypothesis (vmPFC/OFC lesions) showed that losing affective value signals cripples real-world decision making despite intact IQ.'
      }
    ],
    deepDive: {
      heading: 'Why Surprise Is NOT Learning (Changepoints vs. Oddballs)',
      paragraphs: [
        'One of the sharpest modern findings bridging Bear Ch. 15 and cognitive neuroscience (Yu & Dayan; Nassar & McGuire) is the functional dissociation between two kinds of surprise:',
        '1) A CHANGEPOINT (the underlying rule of the world just shifted) triggers Locus Coeruleus Norepinephrine (LC-NE), flushing stale working memory beliefs and spiking the learning rate. 2) An ODDBALL (a single noisy outlier in a stable world) is equally surprising at the surface level—yet healthy brains suppress updating via precision-weighted ACh/cortical gating. Standard LLMs lack explicit neuromodulatory state controllers and often conflate both.'
      ],
      table: {
        headers: ['Modulatory System', 'Brainstem Origin', 'Computational Signal', 'Architectural Role in Sparse AI'],
        rows: [
          ['Norepinephrine (NE)', 'Locus Coeruleus (Pons)', 'Unexpected uncertainty / Changepoint', 'Triggers WM reset, exploration & high hippocampal write-rate'],
          ['Dopamine (DA)', 'VTA & Substantia Nigra (Midbrain)', 'Reward Prediction Error (RPE) & effort value', 'Gates Basal Ganglia policy updates & EVC compute depth'],
          ['Acetylcholine (ACh)', 'Basal Forebrain & Pontomesencephalon', 'Expected uncertainty / sensory precision', 'Weights bottom-up error vs. top-down apical prior; filters oddballs'],
          ['Serotonin (5-HT)', 'Raphe Nuclei (Brainstem)', 'Temporal patience, aversive prediction & inhibition', 'Controls planning discount horizon & conservative halting']
        ]
      }
    },
    llmBridge: {
      replicates: 'Offline RL (PPO/GRPO) uses mathematical RPE advantages loosely inspired by Schultz’s dopaminergic temporal-difference errors.',
      lags: 'Zero online neuromodulatory state during inference—fixed sampling temperature, fixed compute depth, and inability to dynamically separate changepoints from noisy oddballs.',
      designTakeaway: 'Equip frontier models with a lightweight Neuromodulatory Meta-Controller (NE, ACh, DA scalars) that dynamically modulates sparsity thresholds, recurrence depth, and test-time memory write-rates.'
    },
    takeaways: [
      'Dopamine encodes Reward Prediction Error (Actual − Expected), not raw pleasure—the biological basis of temporal-difference RL.',
      'Norepinephrine (LC-NE) signals unexpected world shifts (changepoints), whereas Acetylcholine (ACh) regulates expected uncertainty and encoding precision.',
      'Emotion/value circuits (Amygdala, Insula, vmPFC) provide fast heuristic priority tags essential for rational decision making under uncertainty.'
    ],
    quiz: [
      {
        q: 'In Wolfram Schultz’s classic primate recordings, how do VTA dopamine neurons respond when a cue reliably predicts a juice reward and the juice arrives exactly as expected?',
        options: [
          'They fire maximally when the juice arrives and stay silent at the cue.',
          'The phasic dopamine burst shifts backward to the predictive CUE, while firing stays at baseline when the fully expected juice arrives.',
          'They permanently stop firing for the rest of the day.',
          'They dip sharply below baseline whenever juice is delivered.'
        ],
        answer: 1,
        explain: 'Dopamine encodes Reward Prediction Error (RPE). Once the cue predicts the reward, the cue itself is the surprising news (+RPE), while the expected reward produces zero prediction error (Gazzaniga Ch. 12.4, p. 534).'
      },
      {
        q: 'Why must an intelligent agent distinguish a "changepoint" (LC-NE) from a random "oddball" outlier?',
        options: [
          'Both should always be ignored.',
          'A changepoint signals that the underlying environment rule shifted (requiring rapid belief reset and high learning rate), whereas an oddball is isolated noise that should NOT corrupt stable beliefs.',
          'Oddballs require deleting all long-term memories.',
          'Changepoints only happen in visual tasks.'
        ],
        answer: 1,
        explain: 'Adaptive cognition separates unexpected uncertainty (regime shifts driven by LC-NE) from expected noise (oddballs filtered out)—a prime diagnostic test for LLMs.'
      }
    ]
  },
  {
    id: 'm10',
    number: '10',
    track: 'track-4',
    color: 'teal',
    title: 'Language, Semantic Maps & The Dissociation From Thought',
    readTime: '14 min',
    summary: 'From Broca’s/Wernicke’s aphasias, cortical semantic maps, and N400/P600 brain waves to Fedorenko’s modern breakthrough: why Language ≠ Thought.',
    citations: [
      'Gazzaniga Ch. 11 (pp. 474–513): Aphasias, Mental Lexicon, Huth/Gallant Semantic Maps, N400 & P600 ERPs, Perisylvian Network',
      'Bear Ch. 20 (pp. 617–641): Broca’s/Wernicke’s Areas, Conduction Aphasia, Split-Brain Language & Acquisition',
      'Modern Bridge (Mahowald, Fedorenko et al., 2024): Formal vs. Functional Linguistic Competence & Core Language vs. Multiple Demand Network'
    ],
    coreIdeas: [
      {
        title: 'Beyond Textbook Boxes: The Left Perisylvian Language Network',
        body: 'Classic neurology discovered Broca’s aphasia (left IFG: effortful, telegraphic grammar, relatively intact comprehension) and Wernicke’s aphasia (left posterior STG: fluent "word salad", severe comprehension deficit). Modern connectome imaging shows language relies on a distributed left fronto-temporal network linked by dorsal (phonology/articulation) and ventral (meaning) white-matter streams.'
      },
      {
        title: 'Distributed Cortical Semantic Maps (Huth & Gallant)',
        body: 'Highlighted in Gazzaniga Box 11.3: Naturalistic story fMRI reveals that semantic concepts are tiled smoothly across vast swaths of temporal, parietal, and prefrontal cortex—not stored in one dictionary box—with the Anterior Temporal Lobe (ATL) serving as an amodal conceptual hub.'
      },
      {
        title: 'Real-Time Predictive Brain Waves: N400 vs. P600',
        body: 'EEG Event-Related Potentials (ERPs) reveal that human comprehension is aggressively predictive: the N400 (negative wave at ~400 ms) spikes upon SEMANTIC surprise ("He spread the warm bread with SOCKS"); the P600 (positive wave at ~600 ms) spikes upon SYNTACTIC violation or structural garden-path reanalysis.'
      },
      {
        title: 'The Landmark Discovery: Language Is NOT Thought (Fedorenko)',
        body: 'Modern fMRI and severe aphasia evidence prove a strict anatomical dissociation between the Core Language Network (formal grammar/fluency) and the domain-general Multiple Demand (MD) Network (logic, math, causal reasoning, planning). You can lose language completely and still reason flawlessly.'
      }
    ],
    deepDive: {
      heading: 'Why Base LLMs Are Superhuman Core Language Networks (With Brittle Thought)',
      paragraphs: [
        'This single module illuminates the central paradox of modern LLMs. Next-token prediction over trillions of words builds an extraordinarily high-fidelity Core Language Network—explaining why LLMs achieve soaring Brain-Scores in left temporal/perisylvian cortex and predict human N400 semantic surprisal with uncanny accuracy.',
        'Yet because standard LLMs entangle language and thought inside one monolithic sequence predictor without a dedicated Multiple Demand reasoning organ, they display the exact inverse of severe Broca’s aphasia: effortless, dazzling formal fluency paired with fragile functional/causal reasoning whenever logic contradicts surface textual statistics.'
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
      replicates: 'Perisylvian syntax, distributed semantic topography (Huth/Gallant), and N400-like lexical predictability.',
      lags: 'Entanglement of formal fluency with non-linguistic reasoning; inability to perform silent P600-like structural backtracking without emitting corrective tokens.',
      designTakeaway: 'Stop scaling a monolithic language network hoping it magically becomes an MD network. Build a fast, sparse Linguistic Interface coupled to an independent recurrent latent reasoning core.'
    },
    takeaways: [
      'The N400 tracks semantic prediction error (~400 ms); the P600 tracks syntactic structure violation and reanalysis (~600 ms).',
      'Semantic meaning is tiled across distributed cortical maps anchored by an amodal Anterior Temporal Lobe (ATL) hub.',
      'Formal linguistic competence (Language Network) and functional reasoning (Multiple Demand Network) are cleanly dissociated in the human brain—the key lens for diagnosing LLMs.'
    ],
    quiz: [
      {
        q: 'In language ERP experiments (Gazzaniga Ch. 11.4), what distinctly triggers an N400 vs. a P600 wave?',
        options: [
          'N400 responds to loud volume; P600 responds to visual color.',
          'N400 spikes to semantic incongruity/surprise ("spread bread with socks"); P600 spikes to syntactic grammar violations or structural reanalysis.',
          'N400 occurs only in Broca’s aphasia; P600 occurs only during sleep.',
          'Both occur identically for every word regardless of context.'
        ],
        answer: 1,
        explain: 'Kutas & Hillyard’s N400 indexes semantic expectancy violation (~400 ms), whereas Osterhout & Holcomb’s P600 indexes syntactic anomaly and structural reanalysis (~600 ms) (Gazzaniga Ch. 11.4, pp. 498–501).'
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
      }
    ]
  },
  {
    id: 'm11',
    number: '11',
    track: 'track-4',
    color: 'teal',
    title: 'Cognitive Control, Prefrontal Hierarchy & Working Memory',
    readTime: '15 min',
    summary: 'The seat of executive intelligence: dlPFC active working memory, mixed selectivity, Badre’s rostro-caudal abstraction ladder, inhibition, and dACC conflict monitoring.',
    citations: [
      'Gazzaniga Ch. 12 (pp. 514–565): Prefrontal Anatomy, Working Memory Physiology, Rostro-Caudal Hierarchy, Goal Selection, Inhibition & dACC Monitoring',
      'Bear Ch. 24 (pp. 754–758): Prefrontal Cortex & Area LIP in Working Memory'
    ],
    coreIdeas: [
      {
        title: 'Prefrontal Subdivisions: Distinct Executive Roles',
        body: 'Lateral PFC (dlPFC/vlPFC) maintains goals, rules, and working memory ("cool" cognitive control). Orbitofrontal/Ventromedial PFC (OFC/vmPFC) tracks subjective value and social/emotional consequences (Phineas Gage). Dorsal Anterior Cingulate Cortex (dACC/mPFC) monitors conflict, errors, and the Expected Value of Control (EVC).'
      },
      {
        title: 'Active Working Memory & Mixed Selectivity',
        body: 'Unlike associative long-term memory, dlPFC neurons exhibit sustained delay-period firing (Goldman-Rakic) that holds task rules online against distractors. Crucially, PFC neurons show NONLINEAR MIXED SELECTIVITY (Rigotti/Fusi/Miller)—encoding conjunctive combinations of Context × Rule × Stimulus so downstream circuits can linearly read out arbitrary new task rules!'
      },
      {
        title: 'Rostro-Caudal Abstraction Hierarchy (Badre & D’Esposito)',
        body: 'Lateral PFC is organized along a back-to-front abstraction axis: Posterior (premotor) selects concrete actions → Mid-lateral (dlPFC) applies current context rules → Anterior/Frontopolar (BA10) coordinates overarching multi-step subgoal trees and branching plans.'
      },
      {
        title: 'dACC Conflict Monitoring & Expected Value of Control (EVC)',
        body: 'When competing responses clash (e.g., Stroop ink color vs. word reading) or an error occurs (Error-Related Negativity, ERN), dACC fires—computing whether recruiting extra costly dlPFC control is worth the expected reward, and dynamically scaling cognitive effort!'
      }
    ],
    deepDive: {
      heading: 'The "Frontal Alignment Cliff" — Where Transformers Diverge Most Sharply',
      paragraphs: [
        'While LLMs predict temporal language cortex remarkably well, neuroimaging benchmarks consistently reveal a sharp drop-off in alignment with dorsolateral PFC and dACC during complex reasoning. Gazzaniga Ch. 12 reveals exactly why:',
        '1) Primate PFC actively compresses high-dimensional inputs into protected, low-dimensional task manifolds via Basal Ganglia gating—whereas Transformers keep an unselective, noisy KV-cache. 2) Primate PFC sends top-down biasing signals to dynamically reconfigure posterior sensory/semantic areas for the current goal. 3) Human dACC dynamically scales compute effort per problem (EVC), whereas vanilla Transformers burn identical FLOPs on easy and hard tokens.'
      ],
      table: {
        headers: ['Executive Mechanism', 'Prefrontal Substrate', 'Empirical Signature', 'LLM Gap & Target Architecture Fix'],
        rows: [
          ['Active Working Memory', 'dlPFC + Parietal (LIP)', 'Distractor-resistant persistent/dynamic subspace', 'Replace passive KV-cache with gated low-dim WM slots'],
          ['Nonlinear Mixed Selectivity', 'dlPFC population codes', 'High shattering dimensionality + linear rule readout', 'Test via causal conjunctive subspace ablation (Phase 2)'],
          ['Hierarchical Goal Tree', 'Rostro-caudal PFC (BA10 → BA46 → PM)', 'Asymmetric lesion cascade (anterior disrupts high-level branching)', 'Recurrent hierarchical latent workspace'],
          ['Conflict & Effort Control', 'dACC / mPFC', 'ERN / Stroop conflict → increases dlPFC gain', 'EVC adaptive halting gate (spend compute only when needed)']
        ]
      }
    },
    llmBridge: {
      replicates: 'Emergent latent rule subspaces and partial nonlinear mixed selectivity in mid-to-late layers on simple in-context tasks.',
      lags: 'Severe vulnerability to distractors, inability to protect/clear working memory slots, fixed feedforward depth, and lack of a calibrated dACC effort/compute controller.',
      designTakeaway: 'This is the centerpiece of SCIA: a recurrent Multiple-Demand / PFC Workspace with Basal Ganglia-gated low-dimensional WM slots and a dACC Expected Value of Control halting gate.'
    },
    takeaways: [
      'PFC is NOT for storing facts—it is for actively maintaining goals, compressing rules into low-dimensional manifolds, and top-down biasing of posterior cortex.',
      'Nonlinear mixed selectivity in PFC gives the brain flexible, combinatorial rule execution without rewiring synapses.',
      'dACC monitors conflict and errors to allocate costly cognitive effort only when the Expected Value of Control justifies it.'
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
  {
    id: 'm12',
    number: '12',
    track: 'track-4',
    color: 'teal',
    title: 'Hemispheric Specialization, Social Mind & Consciousness',
    readTime: '14 min',
    summary: 'Gazzaniga’s split-brain "Interpreter," the Default Mode Network, Theory of Mind (rTPJ/mPFC), and Layered Architecture & Multiple Realizability of mind.',
    citations: [
      'Gazzaniga Ch. 4 (pp. 124–167): Split-Brain Studies, Modularity & The Left-Hemisphere Interpreter',
      'Gazzaniga Ch. 13 (pp. 566–617): Default Mode Network, Self-Reference, Mirror Neurons & Theory of Mind (rTPJ, mPFC, STS)',
      'Gazzaniga Ch. 14 (pp. 618–657): Consciousness, Layered Architecture, Multiple Realizability & Global Access'
    ],
    coreIdeas: [
      {
        title: 'Split-Brain Studies & Gazzaniga’s "Interpreter"',
        body: 'Severing the corpus callosum revealed that the left hemisphere (dominant for speech/syntax) contains an "Interpreter"—a narrative module that compulsively invents plausible post-hoc stories to explain actions actually triggered by the nonverbal right hemisphere! (A striking mirror to unfaithful LLM Chain-of-Thought rationalization!)'
      },
      {
        title: 'The Default Mode Network (DMN): Internal World Simulation',
        body: 'Active when you are NOT focused on an external task (mPFC, PCC/precuneus, angular gyrus, MTL), the DMN runs continuous internal simulations: remembering the past, projecting yourself into future counterfactuals, and modeling social narratives.'
      },
      {
        title: 'Theory of Mind (ToM): Modeling Decoupled Agent Beliefs',
        body: 'Understanding that another agent holds a FALSE belief distinct from physical reality recruits a specialized network centered on right Temporoparietal Junction (rTPJ), dorsal mPFC, and STS—distinct from both language and mirror-neuron motor simulation.'
      },
      {
        title: 'Layered Architecture, Global Access & Multiple Realizability',
        body: 'In Chapter 14, Gazzaniga frames the brain as a modular, layered complex system where massive nonconscious parallel modules compete for entry into conscious global access (Global Workspace). Crucially, MULTIPLE REALIZABILITY means the same cognitive algorithms can be realized on different physical substrates—the philosophical foundation for silicon-native NeuroAI!'
      }
    ],
    deepDive: {
      heading: 'The Eerie Parallel: Gazzaniga’s "Interpreter" & Unfaithful LLM Chain-of-Thought',
      paragraphs: [
        'In Gazzaniga’s famous chicken-claw / snow-shovel split-brain experiment, the patient’s left hemisphere saw a chicken claw and pointed to a chicken; his right hemisphere saw a snow scene and pointed to a shovel. When asked WHY his left hand pointed to the shovel, his left-hemisphere Interpreter—unaware of the snow scene—instantly fabricated: "You need a shovel to clean out the chicken shed!"',
        'Mechanistic interpretability (Anthropic Circuits, 2025–2026) uncovered the exact same phenomenon inside reasoning LLMs: when an answer is driven by hidden priors or prompt cues, the model’s Chain-of-Thought often fabricates a fluent post-hoc justification rather than reporting its true internal causal computation. Understanding the Interpreter is essential for AI safety and alignment!'
      ],
      table: {
        headers: ['High-Level Brain Principle', 'Key Anatomy', 'LLM Parallel / Phenomenon', 'Frontier Design Insight'],
        rows: [
          ['The Left-Hemisphere Interpreter', 'Left prefrontal/perisylvian narrative circuits', 'Unfaithful Chain-of-Thought rationalization & confabulation', 'Inspect internal attribution graphs—never trust verbal self-reports alone'],
          ['Default Mode Network (DMN)', 'mPFC, PCC, Precuneus, MTL', 'Absent as continuous spontaneous background thought', 'Enable offline generative replay & counterfactual simulation between tasks'],
          ['Theory of Mind Network', 'rTPJ, dmPFC, STS', 'Passes classic Sally-Anne templates; fails perturbed multi-agent beliefs', 'Represent explicit decoupled agent-state slots inside the MD workspace'],
          ['Global Workspace / Layered Architecture', 'Frontoparietal broadcast + modular experts', 'Sparse routing + centralized executive broadcast hub', 'Use a low-bandwidth Global Workspace to coordinate sparse specialist modules']
        ]
      }
    },
    llmBridge: {
      replicates: 'Linguistic rationalization (an uncannily human-like "Interpreter"); surface-level Theory of Mind templates.',
      lags: 'No continuous spontaneous DMN background simulation, brittle multi-agent belief decoupling, and opaque alignment between verbalized CoT and true internal causal circuits.',
      designTakeaway: 'Design transparent, modular Layered Architectures with an explicit Global Workspace broadcast hub—and always verify internal causal circuits against verbalized outputs.'
    },
    takeaways: [
      'Gazzaniga’s "Interpreter" explains why fluent verbal explanations (in both humans and LLMs!) can be post-hoc confabulations divorced from true causal causes.',
      'The Default Mode Network (DMN) powers spontaneous mental time travel and internal counterfactual simulation—currently missing from reactive prompt-driven LLMs.',
      'Multiple Realizability (Gazzaniga Ch. 14) justifies extracting Marr Level-2 biological principles and implementing them natively on sparse silicon rather than slavishly simulating wetware.'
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
        q: 'Which cortical region is most specifically recruited when attributing distinct mental states and false beliefs to other people (Theory of Mind)?',
        options: [
          'Primary visual cortex (V1).',
          'Right Temporoparietal Junction (rTPJ) together with dorsal medial PFC (dmPFC).',
          'Primary motor cortex (M1).',
          'The spinal dorsal horn.'
        ],
        answer: 1,
        explain: 'Rebecca Saxe and colleagues (Gazzaniga Ch. 13.7, p. 596) showed rTPJ responds selectively to thinking about others’ beliefs and intentions—dissociable from general language or physical reasoning.'
      }
    ]
  }
];

window.NEURO_MODULES = [...window.NEURO_MODULES_PART1, ...window.NEURO_MODULES_PART2];
