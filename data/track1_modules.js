// ==========================================================================
// TRACK I: BIOLOGICAL HARDWARE & THE DUAL MICROSCOPE (Modules 01, 02, 03)
// Beginner-friendly intuition + full mechanistic depth from Bear (3rd Ed.) & Gazzaniga (5th Ed.)
// ==========================================================================

window.NEURO_MODULES.push(
  // ------------------------------------------------------------------------
  // MODULE 01
  // ------------------------------------------------------------------------
  {
    id: 'm1',
    number: '01',
    track: 'track-1',
    color: 'indigo',
    title: 'Neurons, Membrane Electricity, Dendrites & 20W Sparse Coding',
    readTime: '22 min',
    summary: 'Start from zero: how salty water and protein gates create electricity, why a single cortical neuron is a miniature two-layer computer, and why 1–5% sparse firing lets the brain run on 20 watts.',
    citations: [
      'Bear Ch. 2 (pp. 23–48): Neurons, Dendritic Spines & Glia',
      'Bear Ch. 3–4 (pp. 51–99): Resting Potential, Nernst/Goldman & Action Potentials',
      'Bear Ch. 5–6 (pp. 101–164): Chemical Synapses, Dendritic Integration, Shunting Inhibition & Neurotransmitters',
      'Gazzaniga Ch. 2.1–2.2 (pp. 24–38): Neuronal Signaling & Synaptic Transmission'
    ],
    labLink: 'dendrite',
    intuition: {
      heading: 'Before Any Jargon: Think of a Neuron as a Salty Battery Wired to a Contextual Vote-Counter',
      paragraphs: [
        'If you learned AI first, you were taught that a "neuron" is just a single dot product: multiply inputs by weights, add them up, apply ReLU. That cartoon was inspired by 1940s neuroscience—and real biology is far cooler and smarter.',
        'Your brain sits in salty water containing charged atoms (ions: sodium Na⁺, potassium K⁺, chloride Cl⁻, calcium Ca²⁺). Every neuron uses tiny molecular pumps to keep slightly more negative charge inside than outside—like a charged AA battery sitting at −65 millivolts. When inputs push that charge up to a trigger point (−55 mV), spring-loaded sodium gates snap open, creating a sharp, digital 1-millisecond electrical pulse (an Action Potential) that races down the neuron’s output cable (the axon).',
        'Here is the plot twist for LLM researchers: a real cortical pyramidal neuron does NOT just blindly add all its inputs together. It has two separate tree-like antenna zones: bottom-up evidence arrives at its base (basal dendrites), while top-down predictions and goals from higher brain areas arrive at its crown (apical dendrites). When both agree, the neuron erupts in a burst of spikes. Meanwhile, local inhibitory "referee" neurons immediately silence 95–99% of neighboring neurons so only the clearest winners speak—which is why your brain thinks on 20 watts (a dim light bulb) instead of a megawatt GPU cluster.'
      ]
    },
    coreIdeas: [
      {
        title: '1. Anatomy of a Neuron (Input → Integrator → Cable → Output)',
        body: 'Dendrites are branched antennae covered in thousands of tiny mushroom-shaped "dendritic spines" (where excitatory synapses land). The Soma (cell body) integrates signals. The Axon Hillock decides whether to fire. The Axon (often wrapped in fatty insulating Myelin by oligodendrocytes for 100 m/s "saltatory" jumping conduction) carries spikes to Axon Terminals.'
      },
      {
        title: '2. Resting Membrane Potential (−65 mV)',
        body: 'Two forces push ions across the fatty cell membrane: Diffusion (high concentration → low concentration) and Electricity (opposites attract). The ATP-powered Na⁺/K⁺ pump pushes 3 Na⁺ out and 2 K⁺ in. At rest, the membrane is mostly leaky to K⁺; as K⁺ leaks out down its concentration gradient, it leaves negative protein charge behind until electrical pull balances diffusion near −65 mV.'
      },
      {
        title: '3. Chemical Synapses: Electricity → Chemistry → Electricity',
        body: 'Neurons rarely touch physically; they communicate across a 20-nanometer gap (synaptic cleft). When a spike reaches the terminal, voltage-gated Ca²⁺ channels open; Ca²⁺ causes SNARE proteins to fuse neurotransmitter packets (vesicles) with the membrane. Transmitters cross the gap and bind receptors on the next neuron—converting a digital spike into a graded local voltage wave.'
      },
      {
        title: '4. Fast Ionotropic vs. Slow Metabotropic (GPCR) Receptors',
        body: 'Ionotropic receptors are direct gates: Glutamate opens AMPA/NMDA channels (letting Na⁺/Ca²⁺ in → Excitatory Postsynaptic Potential, EPSP); GABA opens Cl⁻ channels (Inhibitory Postsynaptic Potential, IPSP). Metabotropic G-protein-coupled receptors (GPCRs) trigger internal chemical cascades that slowly change a neuron’s excitability/gain for seconds to minutes—this is how neuromodulators tune the brain.'
      },
      {
        title: '5. Shunting Inhibition & The Interneuron Trio (PV, SST, VIP)',
        body: 'Inhibition is NOT just subtraction! Opening Cl⁻ channels near the soma drops membrane resistance, creating a leaky "drain" (shunting inhibition) that divisively vetoes incoming excitatory currents. Three specialized GABA interneurons sculpt computation: PV cells enforce fast somatic k-Winner-Take-All (k-WTA) sparsity; SST cells gate top-down apical dendrites; VIP cells inhibit SST cells ("disinhibition") to open learning gates during novelty.'
      },
      {
        title: '6. Active Two-Compartment Dendrites & Metabolic Sparsity',
        body: 'Individual dendritic branches have voltage-gated NMDA and Ca²⁺ channels, meaning each branch computes local nonlinear conjunctions (AND-like coincidence). In Layer 5 pyramidal neurons, coincident basal (bottom-up) + apical (top-down) inputs trigger calcium bursts. Because spikes are metabolically expensive (~50–80% of the brain’s 20W power), cortex maintains ~1–5% active population sparsity—keeping representations orthogonal and interference-free.'
      }
    ],
    mechanismSteps: [
      {
        title: 'Resting Baseline (−65 mV)',
        body: 'High K⁺ inside, high Na⁺ and Ca²⁺ outside. K⁺ leak channels hold the cell polarized at −65 mV; voltage-gated Na⁺ channels are closed and armed.'
      },
      {
        title: 'Dendritic Integration & Spatial/Temporal Summation',
        body: 'Hundreds of excitatory EPSPs (glutamate → AMPA) and inhibitory IPSPs (GABA → GABA_A) arrive across dendritic branches. Inputs that arrive close together in space (same branch) or time (<10 ms) sum nonlinearly, modulated by top-down apical context.'
      },
      {
        title: 'Threshold Crossing (−55 mV) & Rising Phase',
        body: 'If net depolarization at the axon hillock reaches −55 mV, voltage-gated Na⁺ channels snap open in an explosive positive-feedback loop. Na⁺ floods inward, shooting voltage up to +40 mV in <0.5 ms.'
      },
      {
        title: 'Falling Phase & Refractory Period (One-Way Travel)',
        body: 'Within 1 ms, Na⁺ channels automatically lock into an inactivated state while delayed voltage-gated K⁺ channels open. K⁺ rushes out, dropping voltage briefly below −65 mV (afterhyperpolarization). The refractory period prevents backward propagation and caps firing rate.'
      },
      {
        title: 'Saltatory Conduction & Vesicle Exocytosis',
        body: 'The spike jumps rapidly between bare gaps in myelin (Nodes of Ranvier) to the axon terminal. Ca²⁺ influx triggers SNARE-mediated vesicle fusion, releasing neurotransmitter onto the next neuron—completing one biological computational step.'
      }
    ],
    pathwayDiagram: {
      title: 'Signal Flow Inside a Layer 5 Cortical Pyramidal Neuron (Two-Compartment Coincidence)',
      nodes: [
        { tag: 'Bottom-Up Input', title: 'Basal Dendrites', sub: 'Sensory / lower-layer evidence via Glutamate (AMPA/NMDA)', color: 'indigo' },
        { tag: 'Top-Down Context', title: 'Apical Tuft (Layer 1)', sub: 'Higher-layer predictions & goals; gated by SST/VIP interneurons', color: 'teal' },
        { tag: 'Local Referee', title: 'PV Shunting Inhibition', sub: 'GABA_A divisive veto enforcing 1–5% k-WTA lateral competition', color: 'rose' },
        { tag: 'Decision Gate', title: 'Axon Hillock (−55 mV)', sub: 'Coincidence of Basal × Apical triggers high-frequency burst', color: 'amber' },
        { tag: 'Sparse Output', title: 'Myelinated Axon → Synapse', sub: 'All-or-none digital spikes broadcast to downstream columns', color: 'emerald' }
      ],
      caption: 'Unlike a flat Transformer point-neuron that sums everything uniformly, a cortical pyramidal cell requires contextual coincidence and competes against neighbors via local inhibition.'
    },
    workedExample: {
      title: 'Tracing One Real-World Event: Spotting Your Friend’s Face in a Dim, Crowded Café',
      intro: 'Watch how resting potentials, active dendrites, and PV/SST inhibition work together over ~100 milliseconds:',
      beats: [
        { time: 't = 0–30 ms', text: 'Dim, noisy light hits your retina and reaches visual cortex basal dendrites. Because the café is dark, bottom-up sensory evidence alone is weak (+6 mV depolarization)—not enough to cross the −55 mV firing threshold by itself.' },
        { time: 't = 30–50 ms', text: 'Meanwhile, you EXPECT to meet your friend here. Your prefrontal cortex sends a top-down predictive signal down to the apical tufts of neurons tuned to your friend’s facial features.' },
        { time: 't = 50–65 ms', text: 'Apical × Basal coincidence! The weak bottom-up edge/eye pattern matches the top-down expectation. Apical Ca²⁺ channels ignite, amplifying the neuron into a burst of 4 spikes.' },
        { time: 't = 65–80 ms', text: 'Immediately, local PV inhibitory interneurons driven by the winning ensemble release GABA onto surrounding cells representing competing faces—shunting them below threshold so only ~2% of the column stays active. You instantly recognize your friend with crisp certainty.' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "Inhibitory neurons just shut the brain down or slow it down."',
        reality: 'Reality: Inhibition is the sculptor of intelligence. Without GABAergic PV/SST inhibition enforcing 1–5% k-WTA sparsity, excitation explodes into useless epileptic seizures and concepts blur together into dense noise.'
      },
      {
        myth: 'Myth: "A stronger stimulus creates a bigger (taller) action potential."',
        reality: 'Reality: Action potentials are strictly all-or-none (~100 mV amplitude). Stronger inputs are encoded by higher firing FREQUENCY (rate coding), precise spike timing/bursts, and recruiting additional neurons.'
      },
      {
        myth: 'Myth: "Artificial neural network neurons are basically identical to biological neurons."',
        reality: 'Reality: A single cortical pyramidal neuron with nonlinear dendritic branches has the computational capacity of a 5-to-8-layer artificial deep network (Beniaguev et al., Neuron 2021)—plus built-in top-down contextual gating.'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Quantitative & Biophysical Rigor): Nernst, Goldman & Cable Equations',
      paragraphs: [
        'For any single ion species, the Nernst Equation gives the exact equilibrium voltage where electrical pull balances diffusion: E_ion = (RT / zF) · ln([ion]_out / [ion]_in). At body temperature (37°C), for monovalent K⁺ (~140 mM inside vs. ~5 mM outside), E_K ≈ −80 mV; for Na⁺ (~15 mM inside vs. ~145 mM outside), E_Na ≈ +62 mV.',
        'Because real membranes leak multiple ions simultaneously, the Goldman-Hodgkin-Katz equation weights each ion by its relative permeability P_ion. At rest, P_K ≫ P_Na, pulling V_m to ~−65 mV. During an action potential peak, voltage-gated channels flip permeability so P_Na ≫ P_K, swinging V_m transiently toward +62 mV.',
        'On dendrites, Bear Ch. 5 introduces the length constant λ = √(r_m / r_a), measuring how far a passive voltage spreads before decaying by 63%. Active dendritic Na⁺/NMDA/Ca²⁺ channels overcome passive decay, turning distal apical tufts into genuine nonlinear logic gates.'
      ],
      formula: 'E_ion = (61.5 mV / z) · log10([ion]_out / [ion]_in)   |   SCIA Sparse Dendritic Analogue: h = TopK_k( ReLU(W_basal · x) ⊙ (1 + β · σ(W_apical · z_top)) ),  k/D ∈ [0.01, 0.05]'
    },
    deepDive: {
      heading: 'Biological Micro-Hardware vs. Transformer Building Blocks',
      paragraphs: [
        'Dense Transformers pack millions of real-world concepts into narrow hidden vectors (e.g., 4,096 floats). Because there are far more features than dimensions, the network is forced into polysemantic superposition—storing multiple unrelated features along nearly overlapping directions. Every dense matrix multiplication activates 100% of weights and must spend extra layers cleaning up interference noise.',
        'Biological cortex solves both energy efficiency and interference in one stroke: overcomplete wide layers + fast PV lateral inhibition keeping 95–99% of neurons silent at any instant.'
      ],
      table: {
        headers: ['Biological Element', 'Core Function', 'Standard Transformer Analogue', 'Key Computational Gap'],
        rows: [
          ['Pyramidal Basal + Apical Dendrites', 'Multiplicative bottom-up × top-down coincidence detection', 'SwiGLU MLP (gating within one layer)', 'Transformers lack top-down apical feedback from higher layers during a forward pass.'],
          ['PV Interneurons (Fast Inhibition)', 'Divisive normalization & local k-WTA sparsity (~1–5% active)', 'RMSNorm + coarse MoE routing', 'Dense Transformers activate 100% of neurons; even MoE is coarse-grained (10–25%).'],
          ['AMPA vs. NMDA Receptors', 'Fast transmission (AMPA) vs. coincidence-gated plasticity (NMDA)', 'Static frozen weights during inference', 'No online coincidence-gated fast weight updates at test time.'],
          ['GPCR Neuromodulation', 'Slow, multiplicative gain shifts across whole circuits', 'Fixed temperature / static layernorm gain', 'No internal uncertainty-driven dynamic gain control.']
        ]
      }
    },
    llmBridge: {
      replicates: 'Weighted synaptic summation, nonlinear thresholds (ReLU/GELU/SwiGLU), and coarse gain normalization (RMSNorm roughly mirrors divisive normalization).',
      lags: 'Dense polysemantic superposition (100% activation), megawatt power consumption, zero top-down apical modulation within a forward pass, and frozen weights.',
      designTakeaway: 'Replace dense FFNs with wide, natively sparse (1–5% k-WTA) two-compartment dendritic cortical blocks to eliminate superposition and achieve intrinsic monosemanticity + 10× active FLOP savings.'
    },
    takeaways: [
      'Resting potential (−65 mV) and action potentials (+40 mV) arise purely from ion concentration gradients and voltage-gated protein channels.',
      'A cortical pyramidal neuron is a two-compartment contextual coincidence detector (basal evidence × apical prediction), not a flat scalar dot product.',
      'GABAergic inhibition (PV, SST, VIP) is essential—it drives 1–5% sparse coding, prevents seizures/interference, and enables 20W computing.',
      'Native 1–5% sparsity in silicon is both an efficiency revolution AND a cure for polysemantic superposition.'
    ],
    quiz: [
      {
        q: 'Why is the inside of a resting neuron electrically negative (~−65 mV) relative to the outside?',
        options: [
          'Because neurons contain tiny copper batteries.',
          'Because the Na⁺/K⁺ pump concentrates K⁺ inside, and at rest the membrane is mostly leaky to K⁺—so positively charged K⁺ diffuses out until the resulting negative electrical pull balances diffusion.',
          'Because Na⁺ channels stay permanently open at rest.',
          'Because DNA carries a positive charge outside the cell.'
        ],
        answer: 1,
        explain: 'At rest, potassium leak channels dominate membrane permeability. As K⁺ diffuses down its concentration gradient out of the cell, it leaves net negative charge behind, pulling membrane voltage near E_K (~−65 mV) (Bear Ch. 3, pp. 61–68).'
      },
      {
        q: 'Why does shunting inhibition near the soma act differently from simple subtraction?',
        options: [
          'It permanently deletes the synapse via apoptosis.',
          'By opening Cl⁻ channels near the resting potential, it drops membrane resistance and divisively/multiplicatively vetoes incoming EPSPs.',
          'It converts inhibitory signals into excitatory glutamate bursts.',
          'It only works in the spinal cord and never in neocortex.'
        ],
        answer: 1,
        explain: 'Shunting inhibition opens Cl⁻ conductance near the resting potential, acting as a "current sink" that divisively scales down or vetoes incoming dendritic EPSPs—crucial for local competition and sparse gating (Bear Ch. 5, p. 126).'
      },
      {
        q: 'What makes a Layer 5 cortical pyramidal neuron fundamentally more expressive than a classic artificial perceptron?',
        options: [
          'It operates at 5 GHz clock speed.',
          'It separates bottom-up sensory evidence (basal dendrites) from top-down contextual predictions (apical tuft) and triggers burst firing when both coincide.',
          'It has only one single synapse.',
          'It computes exact floating-point matrix inverses.'
        ],
        answer: 1,
        explain: 'Larkum’s two-compartment pyramidal model shows apical and basal compartments integrate top-down context and bottom-up evidence multiplicatively via active dendritic Ca²⁺ spikes.'
      },
      {
        q: 'How does the human cortex avoid the "polysemantic superposition" problem seen in dense Transformer MLPs?',
        options: [
          'By running full backpropagation across every synapse simultaneously.',
          'By using wide overcomplete populations with strict 1–5% sparse lateral inhibition (k-WTA) so co-active features remain nearly orthogonal.',
          'By keeping all neurons firing at 100% rate at all times.',
          'By using only 12 neurons per cortical area.'
        ],
        answer: 1,
        explain: 'Superposition occurs when a dense network must represent far more concepts than dimensions. Wide sparse biological populations keep active representations nearly orthogonal, reducing interference and metabolic cost.'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // MODULE 02
  // ------------------------------------------------------------------------
  {
    id: 'm2',
    number: '02',
    track: 'track-1',
    color: 'indigo',
    title: 'Brain Architecture, Anatomy & The 6-Layer Cortical Column',
    readTime: '22 min',
    summary: 'Master neuroanatomy from scratch: directional axes, the evolutionary 3-tier brain plan, lobes & Brodmann maps, white-matter highways, and the universal 6-layer neocortical microcircuit.',
    citations: [
      'Bear Ch. 7 (pp. 167–200): Anatomical Directions, Brain Development, Forebrain/Midbrain/Hindbrain & Neocortex',
      'Gazzaniga Ch. 2.3–2.6 (pp. 39–63): Navigating the Brain (Box 2.1), Lobes, Brodmann Cytoarchitectonics & Large-Scale Networks'
    ],
    atlasLink: true,
    intuition: {
      heading: 'Before Any Jargon: The Brain Is an Evolutionary Skyscraper Built From One Repeating Circuit Tile',
      paragraphs: [
        'Looking at a neuroscience diagram for the first time can feel overwhelming because of Latin names (gyri, sulci, diencephalon, telencephalon). Here is the simple mental map that unlocks everything:',
        'Think of the brain from bottom to top like an evolutionary skyscraper. The basement (Brainstem: medulla, pons, midbrain) keeps you breathing, awake, and broadcasts global chemical mood/uncertainty signals. The mezzanine (Cerebellum & Subcortex: Thalamus, Basal Ganglia, Hippocampus, Amygdala) acts as your switchboard, action gatekeeper, fast memory indexer, and precision timing engine. The massive crinkled roof (the Cerebral Cortex / Neocortex—a ~2–4 mm thin sheet folded like a crumpled newspaper so ~2,500 cm² fits inside your skull) handles perception, language, reasoning, and planning.',
        'Even more astonishing: under a microscope, virtually the ENTIRE neocortex is built by stamping out millions of copies of ONE universal 6-layer vertical chip—the Canonical Cortical Microcircuit! What makes visual cortex "visual" and prefrontal cortex "executive" is mostly WHAT they are wired to (their inputs, outputs, and subcortical loops), just like identical Transformer blocks specialize depending on depth and routing!'
      ]
    },
    coreIdeas: [
      {
        title: '1. How to Read Any Brain Map (The 6 Directional Axes)',
        body: 'In Gazzaniga Box 2.1: Rostral/Anterior = toward the forehead; Caudal/Posterior = toward the back of the head; Dorsal/Superior = toward the top of the head; Ventral/Inferior = toward the chin/belly; Medial = toward the midline between hemispheres; Lateral = toward the ears/sides. (Now "dorsolateral prefrontal cortex" literally decodes itself: top-side-front cortex!)'
      },
      {
        title: '2. Gray Matter vs. White Matter',
        body: 'Gray matter (the thin outer cortical ribbon + deep subcortical nuclei) consists of neuron cell bodies, dendrites, and synapses—where COMPUTATION happens. White matter (underneath cortex) consists of myelinated long-range axon cables—the high-speed fiber-optic NETWORK linking distant brain hubs (e.g., Corpus Callosum linking left↔right hemispheres, Arcuate Fasciculus linking frontal↔temporal language hubs).'
      },
      {
        title: '3. The Four Lobes (+ Insula & Limbic Ring)',
        body: 'Occipital (back: vision), Temporal (temples/sides: hearing, language meaning, object recognition, and deep inside lies the Hippocampus/Amygdala), Parietal (top-back: 3D space, touch, attention, numeracy), Frontal (front: motor control, speech grammar, and the massive Prefrontal Cortex for planning/working memory). Tucked inside the lateral fissure sits the Insula (body interoception & salience).'
      },
      {
        title: '4. Gyri, Sulci & Brodmann Cytoarchitectonics',
        body: 'Outward folds are Gyri (ridges); inward grooves are Sulci/Fissures (valleys). Two major landmarks divide the cortex: the Central Sulcus separates Frontal (motor) from Parietal (touch), and the Lateral/Sylvian Fissure separates Temporal from Frontal/Parietal. Korbinian Brodmann (1909) stained cells to map 52 distinct areas (e.g., BA17 = primary visual, BA4 = primary motor, BA44/45 = Broca’s, BA46 = dlPFC).'
      },
      {
        title: '5. The Universal 6-Layer Neocortical Column',
        body: 'Every patch of neocortex has 6 horizontal cellular sheets stacked into vertical functional columns (~0.5 mm wide). Layer 4 is the input port from the thalamus; Layers 2/3 connect horizontally and send feedforward signals upward; Layer 5 projects output to basal ganglia/brainstem/spinal cord; Layer 6 sends top-down predictive feedback backward to thalamus and lower cortex.'
      },
      {
        title: '6. Large-Scale Functional Networks Beat "Phrenology"',
        body: '19th-century phrenology wrongly imagined isolated single-purpose bumps. Modern connectomics (Gazzaniga Section 2.6) proves cognition emerges from interacting DISTRIBUTED NETWORKS spanning multiple lobes (e.g., Frontoparietal Multiple Demand Network, Perisylvian Language Network, Default Mode Network, Salience Network) coupled to subcortical loops.'
      }
    ],
    mechanismSteps: [
      {
        title: 'Sensory / Contextual Input Enters via Thalamus → Layer 4',
        body: 'Almost every sensory signal (except smell) stops first at the Thalamus (the brain’s active switchboard), which routes gated input into Layer 4 (granular layer) of a cortical column.'
      },
      {
        title: 'Local Column Processing & Feedforward Error (Layer 4 → Layers 2/3)',
        body: 'Layer 4 excites superficial pyramidal neurons in Layers 2/3, which mix information horizontally with neighboring columns and compare bottom-up data against top-down expectations—sending unexplained prediction errors upward to the next higher cortical area’s Layer 4.'
      },
      {
        title: 'Two-Compartment Integration & Action/Decision Output (Layers 2/3 → Layer 5)',
        body: 'Layer 5 large pyramidal neurons integrate L2/3 bottom-up signals (basal dendrites) with Layer 1 top-down goals (apical tufts). When matched, Layer 5 broadcasts decisions to the Basal Ganglia, Brainstem, or distant cortical hubs.'
      },
      {
        title: 'Top-Down Predictive Feedback (Layer 6 → Thalamus & Lower Cortex)',
        body: 'Layer 6 sends massive reciprocal feedback projections BACK DOWN to the Thalamus and lower-level cortical Layer 1—actually outnumbering feedforward axons by ~10:1! This top-down prediction suppresses expected sensory input ("explaining away").'
      },
      {
        title: 'Cortico-Subcortical Loop Closure',
        body: 'Simultaneously, closed loops through Basal Ganglia (action/WM gating), Hippocampus (episodic indexing), and Cerebellum (timing/error prediction) coordinate which columns stay active and what gets learned.'
      }
    ],
    pathwayDiagram: {
      title: 'The Canonical 6-Layer Cortical Microcircuit (Vertical Signal Loop)',
      nodes: [
        { tag: 'Layer 1', title: 'Apical Feedback Zone', sub: 'Receives top-down predictions & goals from higher cortical areas', color: 'teal' },
        { tag: 'Layers 2 / 3', title: 'Feedforward & Horizontal', sub: 'Computes prediction errors → sends UP to higher cortex Layer 4', color: 'indigo' },
        { tag: 'Layer 4', title: 'Thalamic Input Port', sub: 'Receives gated bottom-up evidence from Thalamus / lower L2/3', color: 'amber' },
        { tag: 'Layer 5', title: 'Coincidence & Output', sub: 'Integrates L1 × L4; sends decisions to Basal Ganglia & Brainstem', color: 'emerald' },
        { tag: 'Layer 6', title: 'Corticothalamic Feedback', sub: 'Sends predictions DOWN to Thalamus & lower cortex (~10:1 feedback!)', color: 'violet' }
      ],
      caption: 'Notice the bidirectional loop: bottom-up evidence climbs via L4 → L2/3, while top-down predictions descend via L6 → L1. Standard Transformers only implement the upward half!'
    },
    workedExample: {
      title: 'Decoding Any Scary Neuroscience Term Using the 6-Axis Map',
      intro: 'Watch how a beginner can instantly locate and understand any brain area mentioned in a NeuroAI paper:',
      beats: [
        { time: 'Term 1: dlPFC', text: 'Dorso- (top) + lateral (outer side) + Pre- (in front of motor) + Frontal Cortex → upper outer front of the brain (BA9/46). Role: active working memory & task rules.' },
        { time: 'Term 2: vmPFC', text: 'Ventro- (bottom) + medial (inner midline between hemispheres) + Prefrontal Cortex → tucked right above your eyes at the midline. Role: emotional value, risk & social decision-making.' },
        { time: 'Term 3: rTPJ', text: 'Right + Temporo-Parietal Junction → where the Temporal and Parietal lobes meet on the right side. Role: Salience "circuit breaker" and Theory of Mind (modeling others’ beliefs).' },
        { time: 'Term 4: MTL', text: 'Medial (inner core) + Temporal Lobe → tucked deep inside the inner wall of the temporal lobe. Houses the Hippocampus and Entorhinal Cortex for rapid episodic memory.' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "Each lobe does one single job, and Transformer Layer 1–40 map 1-to-1 onto occipital → temporal → frontal lobes."',
        reality: 'Reality: This is the "Phrenology Trap." Cortex is a recurrent, massively interconnected graph of large-scale networks with ~10:1 top-down feedback. Map computational motifs and functional networks, never simplistic lobe-to-layer boxes.'
      },
      {
        myth: 'Myth: "Humans only use 10% of their brain."',
        reality: 'Reality: You use 100% of your brain regions across a normal day—what IS true is that at any single millisecond, only ~1–5% of neurons fire simultaneously (sparse coding) to prevent metabolic meltdown and interference!'
      },
      {
        myth: 'Myth: "Cortex alone produces human intelligence; subcortex is just primitive lizard-brain reflexes."',
        reality: 'Reality: Cortex is helpless without subcortex! Damage to tiny subcortical hubs (Hippocampus, Basal Ganglia, Thalamus, Locus Coeruleus) causes complete amnesia, paralysis of thought/action, or coma.'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Evolution & Structural Scaling): Why Human Cortex Grew Outward, Not Thicker',
      paragraphs: [
        'From mouse to macaque to human, neocortical thickness stays remarkably constant (~2–4 mm, always 6 layers!). Instead of making cortex thicker, evolution expanded its SURFACE AREA over 1,000-fold by tiling more canonical cortical columns horizontally and folding them into gyri and sulci (Bear Ch. 7, Box 7.5 by Leah Krubitzer).',
        'Crucially, human expansion was NOT uniform: primary sensory areas (V1, A1, S1) grew modestly, whereas Association Cortex—especially Prefrontal Cortex (~30% of human cortex!) and Posterior Parietal/Temporal association hubs—exploded disproportionately, creating deep multi-hop hierarchies insulated from raw sensory inputs.',
        'Cytoarchitectonic thickness tells you what a cortical region computes: Primary sensory cortex (BA17/V1) has a giant Layer 4 ("granular cortex") to ingest dense sensory input; Primary motor cortex (BA4/M1) has almost no Layer 4 ("agranular") and gigantic Layer 5 Betz cells projecting straight to the spinal cord.'
      ],
      formula: 'Cortical Scaling Law: Thickness ≈ Constant (2–4 mm, 6 layers)  |  Surface Area scales 1,000×+  |  Feedback / Feedforward Axon Ratio ≈ 10 : 1'
    },
    deepDive: {
      heading: 'The 6 Layers of Neocortex vs. A Standard Transformer Block',
      paragraphs: [
        'Viewing the Transformer through Mountcastle’s canonical microcircuit explains why Transformers succeeded so wildly: repeating one universal parameterized block echoes nature’s greatest architectural trick!',
        'Simultaneously, it pinpoints exactly what Transformers left behind on the drafting table: Layer 6 top-down predictive feedback within a forward pass and closed subcortical control loops.'
      ],
      table: {
        headers: ['Cortical Layer', 'Primary Connectivity', 'Predictive Processing Role', 'Transformer Equivalent?'],
        rows: [
          ['Layer 1 (Molecular)', 'Apical dendritic tufts + long-range top-down feedback', 'Delivers high-level contextual predictions & goals', 'Absent inside a single forward pass'],
          ['Layers 2 / 3 (Superficial)', 'Local horizontal connections + feedforward to higher cortex', 'Computes & forwards unexplained prediction errors', 'Multi-Head Self-Attention (dense mixing, not error-filtered)'],
          ['Layer 4 (Granular)', 'Primary recipient of thalamic/feedforward input', 'Sparse input expansion & gating', 'Residual stream entry + RMSNorm'],
          ['Layer 5 (Internal Pyramidal)', 'Two-compartment coincidence; outputs to striatum/brainstem', 'Executes decisions & actions when evidence matches context', 'MLP / Output projection'],
          ['Layer 6 (Multiform)', 'Reciprocal feedback to Thalamus & lower cortical areas', 'Sends top-down predictions & suppresses expected inputs', 'Absent (no intra-pass backward predictive loop)']
        ]
      }
    },
    llmBridge: {
      replicates: 'Uniform repeating computational blocks (Transformer layer stacks accidentally rediscovered nature’s canonical cortical column strategy!).',
      lags: 'Strictly unidirectional bottom-up forward passes (zero Layer 6 feedback), zero subcortical control organs, and uniform computation on every token.',
      designTakeaway: 'Keep the repeating canonical block elegance, but upgrade it with L6 top-down predictive feedback, sparse k-WTA columns, and modular subcortical loops (Thalamus, Basal Ganglia, Hippocampus).'
    },
    takeaways: [
      'Master the 6 directional terms (rostral/caudal, dorsal/ventral, medial/lateral) and every anatomical name becomes self-explanatory.',
      'Gray matter computes (cell bodies/synapses); white matter connects (myelinated long-range highways linking distributed networks).',
      'Neocortex repeats one 6-layer vertical microcircuit where top-down feedback (L6 → L1) outnumbers bottom-up input by ~10:1.',
      'Never equate lobes 1-to-1 with Transformer layers; map large-scale functional networks and cortico-subcortical computational motifs.'
    ],
    quiz: [
      {
        q: 'Using neuroanatomical directions (Gazzaniga Box 2.1), where is the "ventromedial prefrontal cortex" (vmPFC) located?',
        options: [
          'At the very top-back outer edge of the brain.',
          'At the bottom (ventral), inner midline (medial) surface of the very front (prefrontal) lobe, just above the eyes.',
          'Deep inside the spinal cord.',
          'On the outer side of the occipital lobe.'
        ],
        answer: 1,
        explain: 'Ventral = bottom/belly, medial = inner midline, prefrontal = anterior frontal lobe. Breaking anatomical names into directional prefixes makes all of neuroanatomy transparent!'
      },
      {
        q: 'In the canonical 6-layer neocortical microcircuit, which layers primarily send feedforward signals upward vs. top-down feedback downward?',
        options: [
          'Layer 1 sends feedforward; Layer 4 sends feedback.',
          'Layers 2/3 carry feedforward (prediction error) signals upward; Layers 5/6 carry feedback predictions and subcortical outputs.',
          'Layer 6 carries feedforward sensory input from the eye.',
          'All six layers connect randomly without laminar directionality.'
        ],
        answer: 1,
        explain: 'Classic cortical microcircuitry (Bear Ch. 7 & 10; Bastos et al.): Layer 4 receives bottom-up input, Layers 2/3 project feedforward to higher areas, while Layers 5/6 send top-down feedback and subcortical outputs.'
      },
      {
        q: 'How did human evolution primarily expand the neocortex compared to rodents?',
        options: [
          'By increasing the cortex from 6 layers to 60 layers.',
          'By keeping the 6-layer thickness roughly constant (~2–4 mm) while expanding surface area 1,000×+ (especially association/prefrontal cortex) and folding it into gyri and sulci.',
          'By eliminating white matter completely.',
          'By shrinking the prefrontal cortex.'
        ],
        answer: 1,
        explain: 'Neocortex retains its canonical 6-layer architecture across mammals; human cognitive expansion came from massively multiplying cortical columns horizontally, especially in prefrontal and parieto-temporal association cortex (Bear Ch. 7, p. 198).'
      },
      {
        q: 'Why is mapping "frontal lobe = top Transformer layers, temporal lobe = middle layers" considered a methodological trap?',
        options: [
          'Because Transformers do not have layers.',
          'Because the human brain operates via recurrent, distributed functional networks and cortico-subcortical loops rather than a strictly feedforward stack of isolated lobe boxes.',
          'Because the temporal lobe has no role in language.',
          'Because fMRI cannot measure frontal cortex.'
        ],
        answer: 1,
        explain: 'Modern cognitive neuroscience (Gazzaniga Ch. 2.6; Fedorenko) shows cognition arises from interacting distributed networks and recurrent cortico-subcortical loops—so comparisons must target Marr Level-2 computational motifs and causal circuits.'
      }
    ]
  },

  // ------------------------------------------------------------------------
  // MODULE 03
  // ------------------------------------------------------------------------
  {
    id: 'm3',
    number: '03',
    track: 'track-1',
    color: 'indigo',
    title: 'Methods of Cognitive Neuroscience & The Dual Microscope',
    readTime: '21 min',
    summary: 'How do we actually prove what a brain area—or an LLM circuit—does? Master double dissociations, fMRI, EEG/MEG, ECoG, TMS, and their exact white-box LLM interpretability twins.',
    citations: [
      'Gazzaniga Ch. 3 (pp. 72–123): Behavioral Chronometry, Single/Double Dissociations (Box 3.1), TMS, Single-Unit, ECoG, EEG/MEG, fMRI, Connectivity & Computational Models',
      'Bear Ch. 7 Boxes 7.2–7.3 (pp. 177–178): Physics of MRI, PET & fMRI'
    ],
    labLink: 'microscope',
    intuition: {
      heading: 'Before Any Jargon: Why Watching Lights Blink Never Proves Which Wire Runs the Engine',
      paragraphs: [
        'Imagine trying to understand how a car engine works without opening the hood. You could listen to it with a stethoscope (fast timing, blurry location—like EEG), take a thermal heat photo (sharp location, slow lag—like fMRI), or look at cars that broke down after a rock hit one specific part (natural lesion studies).',
        'Every single neuroscience tool faces a fundamental trade-off between Spatial Resolution (how tiny a spot you can see), Temporal Resolution (how fast in milliseconds you can track change), and Invasiveness/Causality (merely watching correlation vs. actively poking a circuit to see if behavior breaks).',
        'Now here is the superpower that makes YOUR research field extraordinary: inside an LLM, we have NO skull, NO blood-flow delay, and NO ethical barrier against reversible lesions! Every method cognitive neuroscientists spent a century perfecting maps onto a noiseless, single-feature, reversible Mechanistic Interpretability tool—creating a "Dual Microscope" linking brains and AI.'
      ]
    },
    coreIdeas: [
      {
        title: '1. Cognitive Psychology: Inferring Hidden Representations & Steps',
        body: 'Before touching a scanner, behavioral experiments measure reaction time (RT) and accuracy to reveal hidden internal transformations. Classic example (Gazzaniga Ch. 3.1): Saul Sternberg’s memory-scanning task proved humans scan short-term memory lists serially (~38 ms per item), while Posner’s letter-matching task proved physical visual matching is faster than abstract phonetic/category matching.'
      },
      {
        title: '2. Single vs. Double Dissociation (The Logic of Causality)',
        body: 'Suppose Stroke Patient A fails Task X (e.g., grammar) but passes Task Y (e.g., logic). That Single Dissociation is ambiguous—maybe Task X is just harder! Now find Patient B (lesion elsewhere) who PASSES Task X and FAILS Task Y. That crossed pattern—a Double Dissociation—mathematically rules out global difficulty and proves X and Y rely on at least partially independent neural circuits!'
      },
      {
        title: '3. Noninvasive Causal Perturbation: TMS & tDCS',
        body: 'Transcranial Magnetic Stimulation (TMS) holds a figure-8 coil over the scalp and fires a brief magnetic pulse that induces tiny electrical currents in ~1 cm³ of underlying cortex—creating a safe, reversible, 50-millisecond "virtual lesion." If zapping Broca’s area disrupts speech timing but not face recognition, you have causal proof in a healthy brain.'
      },
      {
        title: '4. Electrical & Magnetic Recording: EEG, ERPs, MEG & ECoG',
        body: 'EEG records tiny voltage ripples on the scalp generated by thousands of synchronously firing cortical pyramidal dendrites. Averaging EEG across many trials time-locked to an event cancels noise to reveal crisp Event-Related Potentials (ERPs, e.g., N400, P600, P300) at 1 ms precision. MEG detects the tiny magnetic fields of those currents (less distorted by the skull!). Intracranial ECoG places electrodes directly on cortex in epilepsy patients—achieving BOTH ~1 mm and ~1 ms clarity!'
      },
      {
        title: '5. Functional Neuroimaging: fMRI (BOLD) & Its Hidden Catch',
        body: 'fMRI does NOT measure neurons firing directly! It measures the BOLD (Blood Oxygen Level–Dependent) signal: when a brain region works hard, local blood vessels over-deliver fresh oxygenated hemoglobin ~4–6 seconds later, altering magnetic susceptibility. Amazing whole-brain spatial maps (~1–2 mm), terrible millisecond timing—and strictly CORRELATIONAL.'
      },
      {
        title: '6. Structural & Functional Connectomics (DTI, RSA, Encoding Models)',
        body: 'Diffusion Tensor Imaging (DTI) tracks water diffusing along myelinated axons to map white-matter highways. Resting-state functional connectivity finds regions whose BOLD signals rise and fall together (exposing large-scale networks like DMN). Modern Representational Similarity Analysis (RSA) and voxel Encoding Models compare the geometric similarity of brain patterns directly against artificial neural networks!'
      }
    ],
    mechanismSteps: [
      {
        title: 'Level 0 — Behavioral Paradigm Design',
        body: 'Design tightly matched minimal-pair stimuli (same length, frequency, and surface difficulty) that isolate ONE cognitive variable (e.g., semantic surprise vs. syntactic anomaly; changepoint vs. oddball).'
      },
      {
        title: 'Level 1 — Correlational Mapping (fMRI / Linear Probes / Brain-Score)',
        body: 'Ask: "Where is information about X linearly decodable?" In brains: voxel encoding / MVPA decoding. In LLMs: layer-wise linear probes, Logit Lens, and ridge-regression Brain-Score.'
      },
      {
        title: 'Level 2 — Feature & Geometry Decomposition (Single-Unit / SAEs / RSA)',
        body: 'Ask: "In what geometric format is X encoded?" Decompose dense populations into monosemantic sparse features (Sparse Autoencoders / Cross-Layer Transcoders) and measure manifold geometry (RSA, CKA, CCGP, Participation Ratio).'
      },
      {
        title: 'Level 3 — Causal Circuit Perturbation (TMS / Lesions ↔ Patching / Ablation)',
        body: 'Ask: "Is this circuit CAUSALLY NECESSARY and SUFFICIENT?" Run Activation Patching (swap clean activations into corrupted prompt → restores behavior?) and Directional Subspace Ablation (zero out direction → causes targeted deficit while sparing matched control task = Double Dissociation!).'
      },
      {
        title: 'Level 4 — Converging Evidence & Computational Theory',
        body: 'Combine behavioral chronometry, circuit tracing (Attribution Graphs), developmental checkpoints, and human neuroimaging data so no single method’s blind spot fools you (Gazzaniga Section 3.9).'
      }
    ],
    pathwayDiagram: {
      title: 'The Evidence Escalation Ladder (From Correlation to Causal Proof)',
      nodes: [
        { tag: 'Level 0', title: 'Matched Behavior', sub: 'Same cognitive task & minimal-pair controls in humans and LLMs', color: 'amber' },
        { tag: 'Level 1', title: 'Encoding / Probing', sub: 'fMRI Brain-Score ↔ Linear Probes & Logit Lens (Correlational)', color: 'indigo' },
        { tag: 'Level 2', title: 'Sparse Features & Geometry', sub: 'Single-Unit / RSA ↔ SAEs, Transcoders & Manifold Geometry', color: 'teal' },
        { tag: 'Level 3', title: 'Causal Virtual Lesions', sub: 'TMS / Stroke ↔ Activation Patching & Double-Dissociation Ablation', color: 'rose' },
        { tag: 'Level 4–5', title: 'Bidirectional Synthesis', sub: 'Fix LLM architecture → test new falsifiable predictions in human brain!', color: 'emerald' }
      ],
      caption: 'Never mistake Level 1 ("a linear regression predicts fMRI") for Level 3 ("the LLM uses the same causal algorithm as the human brain").'
    },
    workedExample: {
      title: 'Avoiding "Reverse Inference": A Worked Example of Good vs. Bad Neuro-LLM Science',
      intro: 'Suppose you see an area light up in fMRI—or a layer achieve high Brain-Score—during a math problem:',
      beats: [
        { time: 'Bad Claim (Fallacy)', text: '"Layer 18 predicts human PFC fMRI with r = 0.65 during math, so Layer 18 implements human prefrontal mathematical reasoning!" (Reverse inference fallacy—maybe both just track sentence length or word frequency!)' },
        { time: 'Control 1 (Minimal Pair)', text: 'Match a math prompt against an equally long, equally surprising non-math verbal prompt. Check whether Layer 18’s subspace specifically tracks numerical operations rather than surface surprisal.' },
        { time: 'Control 2 (Ablation)', text: 'Surgically project out the candidate "math rule subspace" in Layer 18 (compared against 100 matched random subspaces of the exact same rank).' },
        { time: 'Double Dissociation', text: 'Verify that ablating Subspace A breaks math while sparing grammar, AND ablating Subspace B breaks grammar while sparing math. NOW you have genuine Level 3 causal proof!' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "A glowing colorful fMRI blob means ONLY that spot was active while the rest of the brain was off."',
        reality: 'Reality: The whole brain is always active! An fMRI map shows a statistical SUBTRACTION (Task A minus Control Task B). Choosing a sloppy control task produces totally misleading blobs.'
      },
      {
        myth: 'Myth: "High Brain-Score correlation proves an LLM thinks the same way humans do."',
        reality: 'Reality: High linear encoding scores can be driven heavily by surface lexical co-occurrence and word predictability. True mechanistic equivalence requires testing representational geometry and causal double dissociations.'
      },
      {
        myth: 'Myth: "EEG can tell you precisely which deep millimeter of the brain generated a signal."',
        reality: 'Reality: Due to the "inverse problem" (electrical currents smear through skull and scalp), scalp EEG has amazing 1 ms timing but poor spatial precision (~2–3 cm). Use MEG, fMRI, or ECoG for spatial localization.'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Statistical & Mathematical Rigor): How RSA, Encoding Models & Attribution Graphs Work',
      paragraphs: [
        'Representational Similarity Analysis (RSA, Kriegeskorte): Given N stimuli (say 100 sentences), compute the N×N Representational Dissimilarity Matrix (RDM) of pairwise distances in human brain activity (e.g., 1 − Pearson r) and the N×N RDM in an LLM layer. Correlating the two RDMs compares representational GEOMETRY directly across completely different substrates (voxels vs. neurons) without fitting millions of free weights!',
        'Cross-Layer Transcoders (CLTs) & Attribution Graphs (Anthropic, 2025): Standard Sparse Autoencoders (SAEs) decompose activations at one layer but don’t explain how Layer L computes Layer L+1. Transcoders approximate the MLP computation itself using sparse interpretable features—letting us construct exact directed causal wiring diagrams (Attribution Graphs) for any single forward pass.',
        'Statistical Hygiene: When testing 32 layers × 32 heads = 1,024 hypotheses, naive p < 0.05 guarantees ~50 false positives! Always apply Benjamini–Hochberg False Discovery Rate (FDR) correction, cluster-based permutation tests across adjacent layers, and matched random-subspace null controls.'
      ],
      formula: 'RSA Score = Spearman( triu(RDM_brain), triu(RDM_LLM) )   |   Patching Causal Effect = [LogitDiff(patched) − LogitDiff(corrupted)] / [LogitDiff(clean) − LogitDiff(corrupted)]'
    },
    deepDive: {
      heading: 'The Dual Microscope: Complete Methodological Equivalence Table',
      paragraphs: [
        'Keep this table close as your everyday reference. Whenever you read a cognitive neuroscience paper using one of the tools on the left, you immediately know the exact experimental protocol to run on an open-weights LLM on the right.'
      ],
      table: {
        headers: ['Neuroscience Tool', 'Resolution (Space / Time)', 'LLM Interpretability Equivalent', 'What It Proves'],
        rows: [
          ['fMRI (BOLD) + MVPA', '~1–2 mm / ~2–6 s (slow)', 'Residual stream probes, Logit Lens, Brain-Score, RSA/CKA', 'Where information is linearly/geometrically represented (Level 1–2)'],
          ['Single-Unit / Neuropixels', '~0.01 mm / ~1 ms', 'Sparse Autoencoders (SAEs) & Cross-Layer Transcoders (CLTs)', 'Individual monosemantic feature tuning curves (Level 2)'],
          ['EEG / ERPs & MEG', '~10–30 mm / ~1 ms', 'Token-by-token surprisal, entropy & layer-evolution trajectories', 'Millisecond predictive timing & conflict/error dynamics'],
          ['Intracranial ECoG / iEEG', '~1–3 mm / ~1 ms', 'Exact per-layer, per-token residual stream recordings', 'Gold-standard spatio-temporal neural alignment'],
          ['DTI / Viral Connectomics', '~1 mm tracts / Structural', 'Attribution Graphs & Path Patching', 'Which specific circuits route information to which outputs'],
          ['TMS / Lesions / Optogenetics', '~1–15 mm / Reversible or Fixed', 'Activation Patching, Subspace Ablation & Feature Clamping', 'CAUSAL necessity & double dissociations (Level 3)']
        ]
      }
    },
    llmBridge: {
      replicates: 'Linear probing, RSA, and encoding models directly mirror neuroimaging analyses; SAEs and Transcoders mirror single-unit sparse tuning discovery.',
      lags: 'Too much NeuroAI literature stops at Level 1 correlation (fMRI regression) without performing Level 3 causal double dissociations.',
      designTakeaway: 'Exploit the LLM’s white-box advantage: run exact, reversible, matched-control virtual lesions and attribution graphs that are physically impossible in living human brains—then translate discoveries into testable human neuroimaging predictions.'
    },
    takeaways: [
      'Every brain tool trades off space, time, and causality—never rely on a single method alone (Converging Methods).',
      'A Double Dissociation (two crossed deficits) is the gold standard for proving two cognitive functions use independent circuits.',
      'fMRI measures slow hemodynamic blood-oxygen lag (~4–6 s), not direct electrical spiking; EEG/MEG capture millisecond timing.',
      'Mechanistic interpretability (SAEs, Transcoders, Attribution Graphs, Patching) gives us a noiseless, reversible "Dual Microscope" over artificial cortex.'
    ],
    quiz: [
      {
        q: 'Why is a double dissociation far stronger evidence of modular brain organization than a single dissociation?',
        options: [
          'Because it uses twice as many fMRI scanners.',
          'Because it rules out the confound that one task is simply globally harder or more resource-demanding than the other.',
          'Because single dissociations only occur in animals.',
          'Because double dissociations require no control subjects.'
        ],
        answer: 1,
        explain: 'If Lesion A impairs Task X while sparing Y, X might just be harder. Finding Lesion B that impairs Y while sparing X eliminates the global-difficulty confound and proves distinct underlying mechanisms (Gazzaniga Box 3.1, p. 83).'
      },
      {
        q: 'What physical quantity does fMRI (BOLD) actually measure?',
        options: [
          'Direct millisecond voltage spikes inside individual axons.',
          'Slow (~4–6 second) local blood oxygenation changes driven by metabolic demand following neural activity.',
          'Permanent changes in skull bone density.',
          'Magnetic fields directly emitted by neurotransmitters crossing synapses.'
        ],
        answer: 1,
        explain: 'fMRI measures the Blood Oxygen Level–Dependent (BOLD) hemodynamic response, giving ~1–2 mm spatial maps but slow multi-second temporal resolution (Gazzaniga Ch. 3.6, p. 106).'
      },
      {
        q: 'Why is Representational Similarity Analysis (RSA) so useful for comparing a human brain to an LLM?',
        options: [
          'It requires the human brain and the LLM to have the exact same number of neurons.',
          'It compares the pairwise geometric dissimilarity matrices (RDMs) across stimuli—bridging totally different physical substrates (fMRI voxels vs. Transformer dimensions) without fitting huge linear maps.',
          'It eliminates the need for any stimuli.',
          'It directly proves causal necessity without perturbations.'
        ],
        answer: 1,
        explain: 'RSA compares geometry-to-geometry (how similar pairs of stimuli are in neural space vs. model space), bypassing dimensionality mismatches between brains and AI.'
      },
      {
        q: 'Which LLM mechanistic interpretability technique is the closest causal equivalent to Transcranial Magnetic Stimulation (TMS) or reversible optogenetic silencing?',
        options: [
          'Measuring token perplexity on a validation set.',
          'Computing cosine similarity between word embeddings.',
          'Targeted subspace ablation, activation patching, or feature clamping during a forward pass.',
          'Counting the total number of parameters in the checkpoint.'
        ],
        answer: 2,
        explain: 'Just as TMS/optogenetics test causal necessity by transiently perturbing a neural population, activation patching and subspace ablation test whether an internal LLM feature causally drives behavior.'
      }
    ]
  }
);
