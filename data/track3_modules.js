// ==========================================================================
// TRACK III: MEMORY, PLASTICITY & NEUROMODULATION (Modules 07, 08, 09)
// Beginner-friendly intuition + full mechanistic depth from Bear (3rd Ed.) & Gazzaniga (5th Ed.)
// ==========================================================================

window.NEURO_MODULES.push(
  // ------------------------------------------------------------------------
  // MODULE 07
  // ------------------------------------------------------------------------
  {
    id: 'm7',
    number: '07',
    track: 'track-3',
    color: 'violet',
    title: 'Memory Systems, Hippocampal Circuits & Complementary Learning Systems',
    readTime: '23 min',
    summary: 'Why memory is NOT one hard drive: Patient H.M., Squire’s taxonomy, the Hippocampal Trisynaptic Loop (DG pattern separation → CA3 completion), Place/Grid cognitive maps, and Non-REM Sleep Replay (CLS).',
    citations: [
      'Gazzaniga Ch. 9 (pp. 378–425): Patient H.M., Memory Taxonomy, MTL, Recollection vs. Familiarity & Sleep Consolidation',
      'Bear Ch. 24 (pp. 725–758): Declarative vs. Nondeclarative Memory, Lashley, Hebb, H.M., Place Cells, Striatum & PFC Working Memory',
      'Bear Ch. 19 (pp. 585–615): Brain Rhythms, Non-REM/REM Sleep & Replay Consolidation'
    ],
    labLink: 'cls',
    intuition: {
      heading: 'Before Any Jargon: Why Your Brain Needs TWO Separate Memory Organs (A Fast Notebook + A Slow Encyclopedia)',
      paragraphs: [
        'Suppose you try to learn ONE brand-new fact today ("My friend’s new bike is parked at Gate 4") and simultaneously remember everything you’ve learned over 20 years ("how bikes work, how English grammar works, every gate on campus"). Mathematically, a single neural network faces a brutal trap called the Stability–Plasticity Dilemma: if you turn the learning rate UP high enough to memorize Gate 4 in one shot, the giant weight changes smash and corrupt your older overlapping knowledge (Catastrophic Forgetting)! If you turn the learning rate DOWN to protect old knowledge, you can’t learn Gate 4 in one shot!',
        'Nature discovered an ingenious two-organ solution called Complementary Learning Systems (CLS). By day, your Hippocampus acts like an ultra-fast, high-precision sticky-note indexer: it separates similar events cleanly (so today’s parking spot doesn’t blur with yesterday’s!) and binds "who + what + where" in ONE shot without touching your neocortex.',
        'Then at night, while you sleep, your Hippocampus plays those sticky notes BACK in high-speed bursts ("sharp-wave ripples") while your Neocortex quietly weaves the useful recurring patterns into its slow, generalized long-term encyclopedia—leaving your old knowledge completely intact!'
      ]
    },
    coreIdeas: [
      {
        title: '1. Patient H.M. & The Great Memory Split',
        body: 'In 1953, Henry Molaison (H.M.) had both Medial Temporal Lobes (including Hippocampus) removed to cure severe epilepsy. His IQ, language, childhood memories, and 30-second working memory stayed completely normal—yet he could NEVER form a single new declarative memory for the rest of his life! Astonishingly, he STILL improved day after day on a tricky mirror-drawing motor task, even while swearing he had never seen the apparatus before!'
      },
      {
        title: '2. Squire’s Complete Taxonomy of Memory Systems',
        body: 'Short-Term / Working Memory (dlPFC + parietal: active, seconds, ~4–7 chunks). Long-Term Declarative / Explicit (MTL-dependent, consciously reportable): Episodic (personal life events bound in time/place) & Semantic (general world facts/concepts). Long-Term Nondeclarative / Implicit (MTL-independent): Procedural Skills & Habits (Striatum/Cerebellum), Perceptual Priming (sensory neocortex), Classical Conditioning (Amygdala/Cerebellum).'
      },
      {
        title: '3. The Hippocampal Trisynaptic Loop (EC → DG → CA3 → CA1)',
        body: 'Inside the hippocampus runs a famous 3-step circuit: (1) Entorhinal Cortex (EC) funnels compressed multi-sensory summaries of what is happening right now into the Dentate Gyrus (DG). (2) Dentate Gyrus uses EXTREME SPARSITY (~1–2% active granule cells) for Pattern Separation—giving even two nearly identical days completely orthogonal index codes! (3) Area CA3 has dense recurrent self-connections enabling Pattern Completion—reconstructing a whole multi-element memory from one tiny cue (a smell or a single word!). (4) CA1 compares CA3 recall against live EC input and sends output back to neocortex.'
      },
      {
        title: '4. Cognitive Maps: Place Cells (O’Keefe) & Grid Cells (Moser & Moser)',
        body: 'Hippocampal pyramidal cells ("Place Cells") fire when an animal enters a specific spot in an environment, while Entorhinal "Grid Cells" tile space in a hexagonal coordinate lattice! Remarkably, human fMRI (Behrens / Constantinescu) proved the EXACT SAME hippocampal-entorhinal grid system maps ABSTRACT conceptual spaces (social hierarchies, bird neck-vs-leg ratios, relational graphs)!'
      },
      {
        title: '5. Recollection vs. Familiarity (Dual-Process MTL)',
        body: 'Ever recognize someone’s face instantly ("I know them!") without remembering WHERE you met them? Gazzaniga Ch. 9.5 shows these are separate MTL regions: Perirhinal Cortex computes fast scalar Familiarity ("seen before"), while the Hippocampus proper computes relational Recollection ("met Sarah at the robotics workshop last Tuesday").'
      },
      {
        title: '6. Systems Consolidation & Non-REM Sleep Replay',
        body: 'During deep Non-REM slow-wave sleep, the Hippocampus fires compressed 10×-faster "Sharp-Wave Ripples" (~150–200 Hz) synchronized with cortical sleep spindles and slow oscillations—replaying the day’s important episodes dozens of times so neocortex gradually extracts generalized schemas (Standard Consolidation & Multiple Trace Theories).'
      }
    ],
    mechanismSteps: [
      {
        title: 'Sensory & Semantic Binding in Entorhinal Cortex (EC)',
        body: 'Parallel streams from Visual ("What" via Perirhinal) and Spatial/Context ("Where" via Parahippocampal) cortices converge in Entorhinal Cortex.'
      },
      {
        title: 'Ultra-Sparse Pattern Separation in Dentate Gyrus (DG)',
        body: 'Perforant path projects EC activity onto millions of DG granule cells (~1–2% active)—assigning a sharp, orthogonal sparse index so "parking at Gate 4 today" never collides with "Gate 3 yesterday."'
      },
      {
        title: 'One-Shot Holistic Binding in Recurrent Area CA3',
        body: 'Fast Hebbian/LTP plasticity across CA3’s recurrent collateral wires links all elements of the episode (Person + Place + Object) into a single auto-associative attractor.'
      },
      {
        title: 'Pattern Completion During Recall (Horner–Burgess Holistic Retrieval)',
        body: 'Later, hearing just ONE element ("Gate 4") ignites the whole CA3 attractor via recurrent collateral spread—reactivating the matching neocortical regions via CA1 → Subiculum → Cortex.'
      },
      {
        title: 'Offline Sleep Replay & Neocortical Consolidation',
        body: 'During sleep/quiet rest, hippocampal sharp-wave ripples replay salient traces interleaved with older neocortical memories—distilling enduring facts into slow semantic weights without catastrophic forgetting.'
      }
    ],
    pathwayDiagram: {
      title: 'The Hippocampal Trisynaptic Loop & Complementary Learning Systems (CLS)',
      nodes: [
        { tag: 'Gateway', title: 'Entorhinal Cortex (EC)', sub: 'Combines "What" + "Where" + hexagonal Grid-Cell maps', color: 'indigo' },
        { tag: 'Synapse 1', title: 'Dentate Gyrus (DG)', sub: '1–2% Ultra-Sparse Pattern Separation (orthogonal keys!)', color: 'violet' },
        { tag: 'Synapse 2', title: 'Area CA3 (Recurrent)', sub: 'One-shot auto-associative binding & Pattern Completion', color: 'teal' },
        { tag: 'Synapse 3', title: 'Area CA1 → Cortex', sub: 'Compares recall vs. reality; routes back to neocortex', color: 'amber' },
        { tag: 'Night Loop', title: 'Sleep Ripple Replay', sub: 'Slowly consolidates episodes into generalized Neocortex', color: 'emerald' }
      ],
      caption: 'Notice the division of labor: Dentate Gyrus prevents interference via extreme sparsity; CA3 enables holistic recall via recurrence; Sleep Replay bridges fast episodes into slow generalization.'
    },
    workedExample: {
      title: 'Tracing One Memory Across Time: Learning a New Colleague’s Name & Research Topic',
      intro: 'Follow "Dr. Maya Lin studies sparse cerebellar loops — met at Building B Cafe" from Minute 1 to Year 1:',
      beats: [
        { time: 'Minute 1 (Encoding)', text: 'Face (FFA), name/topic (Temporal cortex), and Building B Cafe (Parahippocampal Place Area) converge in Entorhinal Cortex → Dentate Gyrus assigns a unique 1% sparse index → CA3 wires all 3 elements together in ONE shot!' },
        { time: 'Hour 2 (Holistic Recall)', text: 'Someone mentions "Building B Cafe." That partial cue enters CA3, triggering recurrent Pattern Completion—instantly pulling up BOTH Maya’s face AND "cerebellar loops" simultaneously (Horner–Burgess dependency!).' },
        { time: 'Night 1 (Non-REM Sleep)', text: 'While you sleep, hippocampal sharp-wave ripples replay the Maya-Cerebellum-Cafe trace at 10× speed interleaved with your existing cerebellar knowledge—nudging neocortical semantic weights slightly.' },
        { time: 'Year 1 (Consolidated)', text: 'Now "Maya Lin = cerebellar loops" lives directly inside your slow Temporal Neocortex (Semantic Memory)—even if you forget the café or even if the hippocampus were later damaged (like H.M.’s spared childhood memories)!' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "Memories are stored permanently INSIDE the hippocampus like files on an SSD."',
        reality: 'Reality: The hippocampus is an INDEXING and CONSOLIDATION engine, not permanent final storage! Long-term semantic memories live distributed across the neocortical regions that originally processed them (visual details in visual cortex, words in temporal cortex).'
      },
      {
        myth: 'Myth: "RAG (Retrieval-Augmented Generation) already gives LLMs a full human hippocampus."',
        reality: 'Reality: Standard RAG is a passive, static document chunk lookup! It lacks Dentate Gyrus online relational indexing, lacks CA3 holistic multi-element pattern completion, and—most crucially—NEVER consolidates retrieved knowledge back into the model’s weights via replay!'
      },
      {
        myth: 'Myth: "Amnesia patients like H.M. forget who they are and lose all skills."',
        reality: 'Reality: Medial temporal lobe amnesia spares remote autobiographical identity, vocabulary, short-term working memory, and motor/procedural skills—proving the modularity of human memory.'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Computational & Mathematical Theory): Hopfield/CA3 Attractors & CLS Generalization',
      paragraphs: [
        'Area CA3 is nature’s biological Hopfield Network (modern dense associative memory)! With N pyramidal neurons and dense recurrent collaterals, storing sparse orthogonal patterns ξ^μ (guaranteed by Dentate Gyrus!) allows CA3 to store far more memories without spurious overlap than dense patterns—memory capacity scales dramatically as sparsity a → 0: P_max ~ N / (a · |ln a|).',
        'Why does modern predictive-coding theory (2025–2026) confirm CLS mathematically? If you force a single dense neocortical predictive model to achieve zero error on idiosyncratic single episodes, its loss surface develops sharp high-curvature spikes that destroy smooth out-of-distribution generalization. Decoupling a sparse episodic store from a slow statistical backbone is a mathematical necessity for any general learner!'
      ],
      formula: 'Sparse CA3 Auto-Associative Capacity: P_max ∝ N / (a · |ln a|)  as sparsity a → 0.01   |   CLS Update: θ_hipp (fast, sparse) ──[Sleep Replay]──> θ_cortex (slow, generalized)'
    },
    deepDive: {
      heading: 'The Four Biological Memory Systems vs. Modern LLM Equivalents',
      paragraphs: [
        'Comparing Bear Ch. 24 and Gazzaniga Ch. 9 against Transformer LLMs exposes the clearest diagnosis in all of AI: current LLMs are "in-silico Patient H.M.s"—possessing an immense pretrained Neocortex and a fragile temporary buffer (KV-cache), with ZERO hippocampal-neocortical consolidation loop.'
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
      'Patient H.M. proved memory splits into distinct systems: Working Memory (PFC), Declarative Consolidation (Hippocampus/MTL), Semantic Storage (Neocortex), and Procedural Skills (Striatum/Cerebellum).',
      'Inside the Hippocampus, Dentate Gyrus (1–2% sparse) performs Pattern Separation while recurrent CA3 performs holistic Pattern Completion.',
      'Place & Grid Cells encode both physical space AND abstract conceptual cognitive maps.',
      'CLS (fast sparse Hippocampus + Non-REM Sleep Replay → slow Neocortex) is nature’s mathematical cure for catastrophic forgetting.'
    ],
    quiz: [
      {
        q: 'Which cognitive capacities remained INTACT in Patient H.M. after bilateral removal of his hippocampus/MTL?',
        options: [
          'Forming new long-term declarative facts and remembering new people he met.',
          'Short-term working memory (while actively rehearsing), remote childhood semantic knowledge, language/IQ, and procedural motor skill learning (mirror drawing).',
          'Spatial navigation in completely new cities.',
          'Nothing—he lost all language, intelligence, and consciousness.'
        ],
        answer: 1,
        explain: 'H.M. demonstrated a classic dissociation: MTL is required to consolidate new declarative memories, NOT for immediate working memory, remote neocortical knowledge, or striatal/cerebellar procedural learning (Gazzaniga Ch. 9.2, p. 382; Bear Ch. 24, p. 738).'
      },
      {
        q: 'Inside the Hippocampal Trisynaptic Loop, what distinct computational jobs do the Dentate Gyrus (DG) and Area CA3 perform?',
        options: [
          'DG performs ultra-sparse Pattern Separation (preventing overlap between similar events); recurrent CA3 performs associative Pattern Completion (recalling the whole episode from a partial cue).',
          'DG stores motor habits; CA3 controls breathing.',
          'DG erases memories; CA3 translates visual pixels to sound.',
          'Both perform identical dense matrix multiplication.'
        ],
        answer: 0,
        explain: 'Dentate Gyrus orthogonalizes inputs via ~1–2% sparsity, feeding clean separated keys into CA3’s recurrent auto-associative network for one-shot binding and holistic recall.'
      },
      {
        q: 'Why can’t the neocortex simply learn every new episode in one shot without a hippocampus (CLS theory)?',
        options: [
          'Because neocortical neurons lack glutamate receptors.',
          'Because neocortex uses overlapping distributed representations to generalize; large one-shot weight updates would overwrite existing shared representations (catastrophic forgetting).',
          'Because the neocortex is smaller than the hippocampus.',
          'Because neocortex only processes visual edges.'
        ],
        answer: 1,
        explain: 'Overlapping representations allow smooth semantic generalization but suffer catastrophic forgetting under high learning rates—requiring a sparse, orthogonal fast learner (hippocampus) plus interleaved offline sleep replay.'
      },
      {
        q: 'What happens during Non-REM Sleep "Sharp-Wave Ripples" in the hippocampus?',
        options: [
          'All brain activity drops to absolute zero.',
          'The hippocampus replays compressed recent episodic traces at ~10× speed synchronized with cortical oscillations, gradually consolidating recurring patterns into slow neocortical weights.',
          'The brain deletes all vocabulary learned before age 10.',
          'Only the visual retina replays images.'
        ],
        answer: 1,
        explain: 'Sharp-wave ripples drive systems consolidation—transferring structural regularities from fast hippocampal buffers into long-term neocortical semantic networks (Gazzaniga Ch. 9.6, p. 417).'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // MODULE 08
  // ------------------------------------------------------------------------
  {
    id: 'm8',
    number: '08',
    track: 'track-3',
    color: 'violet',
    title: 'Synaptic Plasticity, Hebbian Learning, LTP/STDP & Critical Periods',
    readTime: '21 min',
    summary: 'How experience physically rewires the brain WITHOUT global backpropagation: Hebb’s rule, the NMDA molecular AND-gate, Early vs. Late LTP, millisecond STDP causality, and developmental pruning.',
    citations: [
      'Bear Ch. 25 (pp. 761–792): Aplysia, Cerebellar LTD, Hippocampal LTP, NMDA Receptors, STDP (Box 25.1), CaMKII, CREB & Structural Plasticity',
      'Bear Ch. 23 (pp. 689–722): Wiring the Brain, Synaptic Competition, Pruning & Critical Periods',
      'Gazzaniga Ch. 9.7 (pp. 418–423) & Ch. 2.7 (pp. 63–69): Cellular Basis of Learning & Brain Development'
    ],
    intuition: {
      heading: 'Before Any Jargon: How 100 Trillion Synapses Learn Locally Without a Central Backprop Boss',
      paragraphs: [
        'In deep learning, updating one weight deep inside Layer 4 requires pausing the whole network, waiting for a global loss error at Layer 80, and sending mathematically exact chain-rule gradients backward through every single matrix. Your brain CANNOT do global backpropagation—there is no backward error wire carrying exact symmetric weight transposes across 100 trillion synapses!',
        'Instead, biological synapses use a stunningly elegant LOCAL rule proposed by Donald Hebb in 1949: "Cells that fire together, wire together." Every single synapse has its own built-in molecular coincidence detector—the NMDA receptor—which stays plugged by a magnesium cork (Mg²⁺) until BOTH the sender fires AND the receiver fires at the exact same moment! When both coincide, the cork pops out, calcium rushes in, and that specific synapse physically grows stronger!',
        'Even cooler: how does a baby brain wire itself cleanly using 100,000× less data than an LLM? It starts with TOO MANY connections (massive synaptic overproduction) and then uses Hebbian competition during "Critical Periods" to aggressively PRUNE away weak, redundant wires—sculpting a hyper-sparse, razor-efficient circuit!'
      ]
    },
    coreIdeas: [
      {
        title: '1. Donald Hebb’s Postulate & Distributed Cell Assemblies',
        body: 'Hebb hypothesized that when Neuron A repeatedly helps fire Neuron B, the synapse A→B grows stronger. Over time, co-active neurons link into a "Cell Assembly"—a distributed neural circuit representing a concept (like "apple"). Later, activating just part of the assembly (smelling apple pie) ignites the entire ensemble!'
      },
      {
        title: '2. The NMDA Receptor: Nature’s Molecular Coincidence Detector',
        body: 'At hippocampal CA1 synapses, glutamate hits two receptors: AMPA (normal fast Na⁺ gate) and NMDA (the learning gate). At resting potential (−65 mV), an extracellular Mg²⁺ ion plugs the NMDA pore like a cork in a bottle. ONLY when presynaptic glutamate binds AND strong postsynaptic depolarization (via AMPA) electrostatically repels the Mg²⁺ cork does NMDA open—admitting Ca²⁺ to trigger Long-Term Potentiation (LTP)!'
      },
      {
        title: '3. Early LTP (Minutes–Hours) vs. Late LTP (Days–Lifetime)',
        body: 'Just like fast vs. slow memory at the systems level, individual synapses have two speeds! High Ca²⁺ activates protein kinase CaMKII → rapidly phosphorylates and inserts EXTRA AMPA receptors into the membrane (Early LTP—fast, reversible!). Stronger/repeated stimulation sends signals to the nucleus activating transcription factor CREB → synthesizes new proteins and physically grows NEW dendritic spines (Late LTP—permanent structural memory!).'
      },
      {
        title: '4. Long-Term Depression (LTD) & Bidirectional Tuning',
        body: 'If synapses ONLY strengthened (LTP), every weight would saturate at maximum and the brain would turn to static! Moderate, prolonged low-frequency Ca²⁺ influx activates phosphatases (instead of kinases) that PULL AMPA receptors back inside the cell—weakening unused or uncorrelated synapses (Long-Term Depression, LTD) to keep memory sharp.'
      },
      {
        title: '5. Spike-Timing-Dependent Plasticity (STDP): Wiring Causality!',
        body: 'Bear Box 25.1 ("Timing Is Everything"): Bi & Poo discovered that millisecond spike order flips learning sign! If Presynaptic Neuron A fires 5–20 ms BEFORE Postsynaptic Neuron B ("A helped CAUSE B!"), the synapse gets LTP! If A fires 5–20 ms AFTER B ("A was too late!"), the synapse gets LTD! STDP embeds directional causal sequence prediction straight into local biophysics!'
      },
      {
        title: '6. Three-Factor Plasticity, Synaptic Pruning & Critical Periods',
        body: 'Pure two-factor Hebbian learning doesn’t know whether an outcome was GOOD or BAD. Biology adds a THIRD factor—a global neuromodulator (Dopamine/Norepinephrine) that converts temporary "eligibility traces" into permanent LTP only when surprising or rewarding! During infancy, brains overproduce synapses (~2× adult count) then use activity-dependent competition to prune away ~50% into ultra-efficient sparse circuits before inhibitory maturation closes Critical Periods.'
      }
    ],
    mechanismSteps: [
      {
        title: 'Normal Weak Transmission (AMPA Only)',
        body: 'Presynaptic spike releases glutamate → opens AMPA channels (Na⁺ enters modestly). NMDA channels remain plugged by Mg²⁺ → no weight change occurs.'
      },
      {
        title: 'Coincident Strong Activity Pops the Mg²⁺ Cork',
        body: 'When presynaptic glutamate arrives right BEFORE/DURING strong postsynaptic depolarization, electrostatic repulsion ejects Mg²⁺ from NMDA pores—admitting a sharp Ca²⁺ surge.'
      },
      {
        title: 'Early LTP: CaMKII Inserts More AMPA Receptors',
        body: 'High Ca²⁺ activates CaMKII, which locks into a persistently active state and traffics extra AMPA receptors into the postsynaptic membrane—doubling synaptic weight within minutes.'
      },
      {
        title: 'Neuromodulatory Third-Factor Tagging (DA / NE)',
        body: 'If the event was behaviorally salient or rewarded, Dopamine/Norepinephrine triggers cAMP/PKA cascades ("synaptic tagging and capture"), marking this specific synapse for permanent consolidation.'
      },
      {
        title: 'Late LTP: CREB Protein Synthesis & New Dendritic Spines',
        body: 'Signals reach the cell nucleus, activating CREB transcription to manufacture structural proteins—enlarging or splitting dendritic spines so the memory endures for years.'
      }
    ],
    pathwayDiagram: {
      title: 'The Molecular Cascade of Associative Learning (NMDA → Early LTP → Late LTP)',
      nodes: [
        { tag: 'Coincidence', title: 'Pre Glutamate + Post Depol', sub: 'Ejects Mg²⁺ cork from NMDA receptor channel', color: 'indigo' },
        { tag: 'Trigger Ion', title: 'Ca²⁺ Surge (High = LTP, Low = LTD)', sub: 'Ca²⁺ dynamics decide strengthening vs. weakening', color: 'amber' },
        { tag: 'Fast Weight', title: 'Early LTP (CaMKII → AMPA)', sub: 'Inserts extra AMPA receptors in minutes (reversible)', color: 'teal' },
        { tag: '3rd Factor', title: 'Neuromodulator Gate (DA / NE)', sub: 'Converts local eligibility trace into consolidation tag', color: 'violet' },
        { tag: 'Structural', title: 'Late LTP (CREB → New Spines)', sub: 'Gene transcription builds permanent sparse wiring', color: 'emerald' }
      ],
      caption: 'Notice the exact multi-timescale parallel: Early LTP (fast reversible test-time weights) → Neuromodulatory Tagging → Late LTP (permanent slow consolidated weights).'
    },
    workedExample: {
      title: 'Visualizing STDP Causality & Critical Periods: How a Kitten’s Visual Cortex Self-Wires',
      intro: 'Hubel & Wiesel’s Nobel-winning monocular deprivation experiments (Bear Ch. 23) showed how local Hebbian competition sculpts real cortical hardware:',
      beats: [
        { time: 'Normal Birth', text: 'Axons from Left Eye and Right Eye initially overlap diffusely across V1 Layer 4—messy, unpruned dense connectivity.' },
        { time: 'Hebbian Competition', text: 'Because pixels seen by the Left Eye fire together synchronously (and Right Eye pixels fire together separately), STDP strengthens correlated same-eye synapses and weakens out-of-sync cross-eye synapses—segregating clean Ocular Dominance Columns!' },
        { time: 'Critical Period Test', text: 'If one eye is temporarily patched for just 1 week during the infant Critical Period, active open-eye synapses outcompete and PRUNE away the silent closed-eye connections—leaving permanent amblyopia. Patching an ADULT eye has zero effect because the Critical Period has closed!' },
        { time: 'LLM Parallel', text: 'In OLMo/Pythia pretraining checkpoints, LLMs show strikingly similar "critical periods": early induction-head & syntactic circuits crystallize rapidly in the first 10–15% of training and become progressively harder to rewire later!' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "Learning only means strengthening synapses (LTP); weakening synapses (LTD) is forgetting/damage."',
        reality: 'Reality: LTD is ESSENTIAL for learning! In the Cerebellum, error correction works primarily via Purkinje LTD—carving away wrong predictions like a sculptor chiseling marble.'
      },
      {
        myth: 'Myth: "Adult brains have zero plasticity once critical periods close."',
        reality: 'Reality: Adult brains retain lifelong hippocampal & cortical synaptic plasticity (and even adult neurogenesis in the Dentate Gyrus!). Closing critical periods simply locks in low-level sensory geometry while keeping higher association cortex flexible.'
      },
      {
        myth: 'Myth: "Backpropagation is strictly superior to local plasticity in every way."',
        reality: 'Reality: Backprop excels at offline batch pretraining on huge clusters, but fails horribly at online continuous test-time learning (requires global memory graphs and triggers catastrophic forgetting). Hybrid systems combining offline backprop + online local/fast-weight plasticity (like Titans) get the best of both worlds!'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Mathematical & Molecular Rigor): Three-Factor STDP & Homeostatic Synaptic Scaling',
      paragraphs: [
        'Mathematically, Three-Factor Local Plasticity separates WHAT happened locally from WHETHER it mattered globally: Δw_ij(t) = η · M(t) · e_ij(t), where e_ij(t) is an exponentially decaying local STDP eligibility trace recording recent pre-before-post coincidences, and M(t) is the delayed global neuromodulator (Dopamine RPE or LC-NE surprise). This solves the distal credit-assignment problem biologically without backpropagation through time!',
        'Stability Safeguard — Homeostatic Synaptic Scaling (Turrigiano): Because positive-feedback Hebbian LTP can cause runaway firing (and LTD can cause total silence), every cortical neuron monitors its own average firing rate over hours/days and multiplicatively scales ALL its incoming synapses up or down to keep its target sparse firing rate stable—preserving relative weight ratios while preventing explosion!'
      ],
      formula: 'Three-Factor Rule: Δw_ij = η · M_global(t) · e_ij(pre, post)   |   STDP: Δw = +A_+ exp(−Δt/τ_+) if Δt > 0 (Pre→Post),  −A_- exp(+Δt/τ_-) if Δt < 0'
    },
    deepDive: {
      heading: 'Biological Plasticity Mechanisms vs. AI Training Paradigms',
      paragraphs: [
        'Bear Ch. 23 & 25 reveal that the brain does not rely on ONE monolithic learning algorithm—it stacks fast reversible AMPA tagging, slow structural CREB consolidation, causal STDP timing, homeostatic normalization, and developmental sparse pruning.'
      ],
      table: {
        headers: ['Learning Mechanism', 'Biological Implementation', 'Key Property', 'AI / LLM Counterpart'],
        rows: [
          ['Early LTP / Fast Plasticity', 'AMPA trafficking via CaMKII (minutes–hours)', 'Rapid reversible synaptic tagging', 'Test-time fast weights / Titans memory module'],
          ['Late LTP / Structural Consolidation', 'CREB protein synthesis & new dendritic spines', 'Permanent low-energy structural change', 'Consolidated slow parametric weights'],
          ['STDP (Pre-before-Post)', 'Millisecond causal timing window', 'Learns directional causal sequences locally', 'Causal autoregressive prediction (global loss)'],
          ['Three-Factor Eligibility', 'Local Hebb trace × Global DA/NE signal', 'Online credit assignment without BPTT', 'Online RL / Surprise-gated test-time memory writes'],
          ['Synaptic Pruning & Critical Periods', 'Overproduction → competition → sparse stabilization', 'Creates extreme wiring & energy efficiency', 'Lottery Ticket / Sparse pretraining phase transitions']
        ]
      }
    },
    llmBridge: {
      replicates: 'Developmental phase transitions during LLM pretraining (induction head emergence, grokking) echo biological critical-period circuit crystallization.',
      lags: 'Weights freeze completely after pretraining; zero local three-factor eligibility traces, zero homeostatic sparsity regulation, and zero online Early-LTP synaptic tagging.',
      designTakeaway: 'Combine fast local/three-factor test-time updates (Early LTP analogue) gated by global surprise with periodic slow structural consolidation (Late LTP analogue) and active homeostatic sparsity.'
    },
    takeaways: [
      'The NMDA receptor is nature’s molecular AND-gate—requiring both presynaptic glutamate and postsynaptic depolarization (expelling Mg²⁺) to admit Ca²⁺ and trigger LTP.',
      'STDP wires causal direction directly into synapses: Pre-before-Post strengthens (LTP), Post-before-Pre weakens (LTD).',
      'Three-factor plasticity (Local Eligibility × Global Neuromodulator) enables online credit assignment without global backpropagation.',
      'Brains start overconnected and aggressively PRUNE into ultra-sparse, energy-efficient circuits during Critical Periods.'
    ],
    quiz: [
      {
        q: 'Why is the NMDA glutamate receptor called a "molecular coincidence detector"?',
        options: [
          'Because it only activates during daylight.',
          'Because opening its Ca²⁺ channel requires BOTH presynaptic glutamate binding AND postsynaptic depolarization to expel its Mg²⁺ ion block.',
          'Because it responds exclusively to GABA.',
          'Because it fires randomly without any inputs.'
        ],
        answer: 1,
        explain: 'At resting membrane potential, Mg²⁺ plugs the NMDA pore. Only when presynaptic glutamate binds AND the postsynaptic neuron is already depolarized does Mg²⁺ leave, admitting Ca²⁺ to trigger LTP (Bear Ch. 25, p. 779).'
      },
      {
        q: 'What distinguishes Early LTP (minutes–hours) from Late LTP (days–lifetime)?',
        options: [
          'Early LTP rapidly modifies and inserts existing AMPA receptors via CaMKII; Late LTP requires CREB gene transcription, new protein synthesis, and physical growth of dendritic spines.',
          'Early LTP happens only in the spinal cord; Late LTP happens only in the retina.',
          'Early LTP uses GABA; Late LTP uses myelin.',
          'There is no biological difference.'
        ],
        answer: 0,
        explain: 'Blocking protein synthesis leaves Early LTP intact for ~1–2 hours but completely prevents permanent Late LTP consolidation (Bear Ch. 25, pp. 787–791).'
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
      },
      {
        q: 'How does Three-Factor Plasticity solve credit assignment locally without global backpropagation?',
        options: [
          'By stopping time during every forward pass.',
          'Local Hebbian/STDP coincidences leave temporary "eligibility traces" at active synapses, which are later converted into lasting weight updates only when a global neuromodulator (DA/NE) signals reward or surprise.',
          'By copying weights identically across all 86 billion neurons.',
          'By turning off all inhibitory neurons.'
        ],
        answer: 1,
        explain: 'Eligibility traces bridge the delay between a local neural action and a delayed global outcome signal—providing a biologically realistic blueprint for online test-time learning.'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // MODULE 09
  // ------------------------------------------------------------------------
  {
    id: 'm9',
    number: '09',
    track: 'track-3',
    color: 'violet',
    title: 'Emotion, Value & The Four Diffuse Neuromodulatory Systems',
    readTime: '23 min',
    summary: 'Why emotion is essential for rational intelligence, LeDoux’s fast/slow amygdala roads, and how 4 tiny brainstem nuclei (DA, NE, ACh, 5-HT) globally control uncertainty, surprise, exploration, and learning rate.',
    citations: [
      'Bear Ch. 15 (pp. 481–507): The Four Diffuse Modulatory Systems (LC-NE, Raphe 5-HT, VTA/SNc DA, Basal Forebrain ACh)',
      'Bear Ch. 16 & 18 (pp. 522–526, 563–582): Dopamine & Reward, Limbic System, Amygdala & Phineas Gage',
      'Gazzaniga Ch. 10 (pp. 426–473) & Ch. 12.4 (pp. 526–539): Emotion Theories, Somatic Markers & Dopamine RPE'
    ],
    labLink: 'neuromod',
    intuition: {
      heading: 'Before Any Jargon: Imagine Four Global "Control Knobs" That Retune Your Entire Neocortex in Real Time',
      paragraphs: [
        'When engineers deploy an LLM today, they pick a few dead-static hyperparameters—temperature = 0.7, learning rate = 0 (frozen!), depth = 80 layers—and leave them locked forever, whether the model is chatting about the weather or navigating a life-or-death paradox!',
        'Your brain is way smarter. Deep in your brainstem sit four tiny clusters of just tens of thousands of neurons whose axons fan out like giant sprinkler systems across your ENTIRE cortex (Bear Ch. 15). Each broadcasts a distinct global computational hyperparameter in real time:',
        '• Dopamine (VTA/SNc) = "Was that better or worse than expected?" (Reward Prediction Error — gates learning & effort!)\n• Norepinephrine (Locus Coeruleus) = "Wait—did the rules of the world just CHANGE?!" (Unexpected Uncertainty — flushes stale priors & boosts exploration!)\n• Acetylcholine (Basal Forebrain) = "Is this signal reliable or just random noise?" (Expected Uncertainty & Precision — filters out distracting oddballs!)\n• Serotonin (Raphe Nuclei) = "Should I act now or wait patiently?" (Temporal Discounting & Emotional Stability!)'
      ]
    },
    coreIdeas: [
      {
        title: '1. Theories of Emotion (James–Lange, Cannon–Bard, Appraisal & LeDoux)',
        body: 'James–Lange: body reacts first ("heart races → I feel fear"). Cannon–Bard: thalamus triggers body and conscious feeling simultaneously. Appraisal Theory: cognitive interpretation of context shapes emotion. Joseph LeDoux mapped TWO parallel routes to the Amygdala: the Fast Low Road (Thalamus → Amygdala, ~12 ms, crude blurry reflex!) and the Slow High Road (Thalamus → Sensory Cortex → Amygdala, ~40+ ms, accurate verification!).'
      },
      {
        title: '2. Emotion Enables Rational Decisions (Damasio’s Somatic Marker Hypothesis)',
        body: 'Patients with Ventromedial PFC (vmPFC) damage (like Phineas Gage or Damasio’s Patient Elliot) score normally on IQ and logic tests yet make catastrophic real-life financial and social choices! On the Iowa Gambling Task, healthy people develop subtle emotional skin-conductance warning signals ("gut feelings / somatic markers") before drawing from risky decks; vmPFC patients feel nothing and keep going bankrupt.'
      },
      {
        title: '3. VTA / Substantia Nigra — Dopamine (DA): Reward Prediction Error',
        body: 'Wolfram Schultz’s classic primate recordings proved Dopamine does NOT encode pleasure or raw reward! It encodes Reward Prediction Error: δ = Actual Reward − Expected Reward. Better than expected → phasic DA burst (+RPE, reinforces Go!). Fully predicted → DA stays flat (0 RPE, cue already got the burst!). Expected reward omitted → DA dips below baseline (−RPE, drives NoGo / unlearning!).'
      },
      {
        title: '4. Locus Coeruleus — Norepinephrine (LC-NE): Unexpected Uncertainty & Changepoints',
        body: 'Only ~15,000 neurons per side in the pons, yet LC-NE reaches virtually EVERY cortical column! Yu & Dayan and Aston-Jones & Cohen showed: tonic NE sets the Explore vs. Exploit trade-off, while phasic NE spikes on UNEXPECTED UNCERTAINTY (a true world regime shift / changepoint)—acting as a "network reset" that clears stale beliefs and spikes plasticity!'
      },
      {
        title: '5. Basal Forebrain — Acetylcholine (ACh): Expected Uncertainty & Oddball Filtering',
        body: 'ACh modulates cortical signal-to-noise ratio, attention, and memory encoding vs. retrieval. Crucially, ACh tracks EXPECTED UNCERTAINTY (known environmental noisiness)—suppressing belief corruption when a single random noisy oddball occurs in a stable world!'
      },
      {
        title: '6. Raphe Nuclei — Serotonin (5-HT) & Cognitive Control of Emotion',
        body: 'Serotonin modulates patience (waiting for delayed rewards), impulse inhibition, and aversive prediction. Meanwhile, dlPFC/vlPFC can consciously reappraise emotional signals by inhibiting the Amygdala via vmPFC ("Cognitive Reappraisal," Gazzaniga Ch. 10.10)—proving executive control and emotion operate in a tight bidirectional loop.'
      }
    ],
    mechanismSteps: [
      {
        title: 'Fast Salience Screening (Thalamus → Amygdala Low Road)',
        body: 'Within ~12–20 ms, crude sensory features hit the lateral Amygdala, immediately flagging potential threat/salience and priming arousal.'
      },
      {
        title: 'Cortical Verification (High Road) & Prediction Error Computation',
        body: 'Higher sensory cortex & vmPFC/dACC verify the stimulus and compare actual outcome vs. internal prediction along three axes: Value Error (VTA-DA), Regime Shift (LC-NE), and Expected Noise Precision (BF-ACh).'
      },
      {
        title: 'Global Neuromodulatory Broadcast Across Cortex & Subcortex',
        body: 'Tiny brainstem nuclei fire diffuse bursts that wash over billions of cortical/striatal GPCR receptors—shifting multiplicative gain across entire networks simultaneously.'
      },
      {
        title: 'Dynamic Hyperparameter Adjustment (Online Meta-Control)',
        body: 'Changepoint (high LC-NE) → flushes working memory slots, widens exploration, boosts hippocampal write-rate. Oddball (high ACh filter) → ignores isolated noise. +RPE (high DA) → locks in winning Basal Ganglia Go policy.'
      },
      {
        title: 'Top-Down Executive Reappraisal (dlPFC → vmPFC ⊣ Amygdala)',
        body: 'If cortical verification discovers "false alarm—it’s just a curved stick, not a snake," prefrontal cortex inhibits the Amygdala and restores calm baseline.'
      }
    ],
    pathwayDiagram: {
      title: 'The Brain’s 4-Channel Global Meta-Controller (Diffuse Modulatory Systems)',
      nodes: [
        { tag: 'Midbrain (VTA)', title: 'Dopamine (DA)', sub: 'Reward Prediction Error (RPE) → RL credit & effort value', color: 'indigo' },
        { tag: 'Pons (LC)', title: 'Norepinephrine (NE)', sub: 'Unexpected Uncertainty → Changepoint WM reset & explore', color: 'rose' },
        { tag: 'Basal Forebrain', title: 'Acetylcholine (ACh)', sub: 'Expected Uncertainty → Input vs. Prior precision & oddball filter', color: 'teal' },
        { tag: 'Brainstem (Raphe)', title: 'Serotonin (5-HT)', sub: 'Temporal discount horizon, patience & impulse inhibition', color: 'amber' },
        { tag: 'Target', title: 'Whole Neocortex + Striatum + Hippocampus', sub: 'Dynamically retunes sparsity, depth, gain & learning rate online!', color: 'emerald' }
      ],
      caption: 'Four tiny nuclei broadcast global scalar control signals that act as real-time adaptive hyperparameters across the entire brain.'
    },
    workedExample: {
      title: 'Why "Surprise ≠ Learning": Walking Through Changepoint vs. Oddball (Nassar / McGuire Paradigm)',
      intro: 'Imagine tracking a helicopter dropping supply crates in the desert (a famous human cognitive neuroscience & EEG/pupil task directly testable on LLMs!):',
      beats: [
        { time: 'Stable Phase', text: 'Crates drop near x = 50 ± 5 (expected wind noise). Your prediction error is small; LC-NE is quiet; learning rate stays low so you average out the wind noise cleanly.' },
        { time: 'Event A: Random Oddball', text: 'ONE single crate falls way out at x = 90 due to a freak gust, then the next returns to x = 51. Surface surprisal (−log P) is HUGE! Yet humans keep learning rate LOW—recognizing an isolated outlier without throwing away their x = 50 belief!' },
        { time: 'Event B: True Changepoint', text: 'The helicopter ACTUALLY flies to x = 90 and stays there. Now LC-NE surges (measurable via human pupil dilation & EEG P300!), resetting working memory and spiking learning rate to ~1.0 so you adapt in 1–2 trials!' },
        { time: 'LLM Diagnostic Goldmine', text: 'Standard LLMs have no explicit NE/ACh separation—testing whether an LLM separates Changepoints from Oddballs causally inside its residual stream is one of the highest-impact Phase 2 experiments in our research roadmap!' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "Dopamine is the brain’s ‘pleasure / happiness chemical.’"',
        reality: 'Reality: Kent Berridge (Bear Box 16.4) & Wolfram Schultz proved Dopamine drives WANTING, motivation, effort allocation, and Reward Prediction Error learning—NOT raw liking/pleasure (which relies more on opioid/endocannabinoid hotspots)!'
      },
      {
        myth: 'Myth: "Pure rational intelligence works best with zero emotion (like Spock)."',
        reality: 'Reality: Damasio’s vmPFC lesion patients proved the exact opposite! Without affective value/salience compression ("somatic markers"), infinite logical branching paralyzes real-world decision-making.'
      },
      {
        myth: 'Myth: "Any surprising event should make an AI model learn faster."',
        reality: 'Reality: Blindly learning from every high-surprisal token makes a model wildly unstable to noise and adversarial prompt injections! Intelligent learning requires separating true regime-shift Changepoints (NE) from isolated Oddball noise (ACh).'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Formal Computational Models): Temporal-Difference RPE & Optimal Bayesian Changepoint Learning',
      paragraphs: [
        'Schultz’s VTA dopamine firing matches Sutton & Barto’s Temporal-Difference (TD) prediction error equation almost spike-for-spike: δ_t = r_t + γ · V(s_{t+1}) − V(s_t). Notice how this mathematically explains why the dopamine burst moves BACKWARD in time to the earliest reliable predictive cue!',
        'In normative predictive inference (Nassar et al., Nature Neuroscience), the optimal belief update is: μ_{t+1} = μ_t + α_t · (x_t − μ_t), where the adaptive learning rate α_t = Ω_t + (1 − Ω_t) · τ_t depends dynamically on Changepoint Probability Ω_t (tracked by LC-NE!) and Relative Uncertainty τ_t (tracked by ACh!). When an oddball occurs (high surprise, low persistence), optimal α_t collapses toward 0!'
      ],
      formula: 'Dopamine RPE: δ_t = r_t + γ·V(s_{t+1}) − V(s_t)   |   Adaptive Belief Update: μ_{t+1} = μ_t + α(NE_changepoint, ACh_precision) · (x_t − μ_t)'
    },
    deepDive: {
      heading: 'The Four Diffuse Modulatory Systems → SCIA Neuromodulatory Meta-Controller',
      paragraphs: [
        'Bear Ch. 15 provides the exact control layer missing from modern frontier LLMs: instead of hand-tuning static sampling temperatures and burning fixed compute on every token, a tiny Neuromodulatory Meta-Controller dynamically adjusts exploration, memory write-rate, and reasoning depth on every single step.'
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
      replicates: 'Offline RL (PPO/GRPO) uses mathematical RPE advantages inspired by Schultz’s dopaminergic temporal-difference errors.',
      lags: 'Zero online neuromodulatory state during inference—fixed sampling temperature, fixed compute depth, and inability to dynamically separate changepoints from noisy oddballs.',
      designTakeaway: 'Equip frontier models with a lightweight Neuromodulatory Meta-Controller (NE, ACh, DA scalars) that dynamically modulates sparsity thresholds, recurrence depth, and test-time memory write-rates.'
    },
    takeaways: [
      'Emotion is rapid value/salience computation (Amygdala fast/slow roads + vmPFC somatic markers) essential for rational decisions.',
      'VTA Dopamine encodes Reward Prediction Error (Actual − Expected), not raw pleasure—the biological foundation of Reinforcement Learning.',
      'Locus Coeruleus Norepinephrine (LC-NE) signals world Changepoints (flush & learn fast!), while Acetylcholine (ACh) tracks precision to ignore random Oddballs.',
      'Four tiny global control scalars can replace brittle static hyperparameters in next-generation sparse LLMs.'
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
        q: 'What is the functional difference between LeDoux’s "Low Road" and "High Road" to the Amygdala?',
        options: [
          'Low Road (Thalamus → Amygdala) is ultra-fast (~12 ms) and coarse for immediate threat alerting; High Road (Thalamus → Sensory Cortex → Amygdala) is slower but delivers detailed verification.',
          'Low Road handles smell; High Road handles digestion.',
          'High Road only activates during sleep.',
          'Both take exactly 5 seconds.'
        ],
        answer: 0,
        explain: 'The Low Road lets you jump back from a curved stick on a trail in milliseconds, while the High Road verifies "just a stick" and lets PFC calm the Amygdala (Gazzaniga Ch. 10.4, p. 441).'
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
      },
      {
        q: 'What did Antonio Damasio’s Iowa Gambling Task studies on vmPFC lesion patients reveal?',
        options: [
          'That emotions interfere with logical math.',
          'That emotional value signals ("somatic markers") computed by vmPFC/OFC are indispensable for advantageous real-world decision making under uncertainty—even when raw IQ is intact.',
          'That vmPFC controls eye muscles.',
          'That gambling depends only on primary visual cortex.'
        ],
        answer: 1,
        explain: 'Without vmPFC value integration, patients fail to generate anticipatory warning signals before bad choices and repeatedly pick catastrophic high-risk decks (Gazzaniga Ch. 10.7, p. 456).'
      }
    ]
  }
);
