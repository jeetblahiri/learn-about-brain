// Track I (Modules 1-3) & Track II (Modules 4-6)
// Distilled from Bear, Connors & Paradiso (3rd Ed.) and Gazzaniga, Ivry & Mangun (5th Ed.)

window.NEURO_TRACKS = [
  {
    id: 'track-1',
    num: 'Track I',
    title: 'Biological Hardware & The Dual Microscope',
    subtitle: 'How single neurons compute, how the 6-layer neocortex is wired, and how we causally inspect living brains vs. LLMs.',
    color: 'indigo',
    sources: 'Bear Ch. 2–7 · Gazzaniga Ch. 1–3'
  },
  {
    id: 'track-2',
    num: 'Track II',
    title: 'Perception, Attention & Action Loops',
    subtitle: 'Hierarchical world encoding, selective routing via thalamocortical attention, basal ganglia gating, and cerebellar forward models.',
    color: 'amber',
    sources: 'Bear Ch. 10, 14, 21 · Gazzaniga Ch. 5–8'
  },
  {
    id: 'track-3',
    num: 'Track III',
    title: 'Memory, Plasticity & Neuromodulation',
    subtitle: 'Complementary Learning Systems (hippocampus + neocortex), local Hebbian/LTP plasticity, critical periods, and global neuromodulators.',
    color: 'violet',
    sources: 'Bear Ch. 15, 19, 23–25 · Gazzaniga Ch. 9–10'
  },
  {
    id: 'track-4',
    num: 'Track IV',
    title: 'Higher Cognition: Language, Executive Control & Mind',
    subtitle: 'Language vs. thought dissociation, prefrontal working memory & conflict monitoring, Theory of Mind, The Interpreter, and consciousness.',
    color: 'teal',
    sources: 'Bear Ch. 20 · Gazzaniga Ch. 4, 11–14'
  }
];

window.NEURO_MODULES_PART1 = [
  {
    id: 'm1',
    number: '01',
    track: 'track-1',
    color: 'indigo',
    title: 'Neurons, Dendritic Computation & Sparse Coding',
    readTime: '12 min',
    summary: 'Why a biological neuron is a miniature two-compartment nonlinear computer—not a scalar perceptron—and why 1–5% sparse firing enables 20W intelligence.',
    citations: [
      'Bear Ch. 2–5 (pp. 23–130): Resting Potential, Action Potentials, Dendritic Integration & Shunting Inhibition',
      'Bear Ch. 6 (pp. 133–164): Glutamate (AMPA/NMDA), GABA & GPCR Modulation',
      'Gazzaniga Ch. 2.1–2.2 (pp. 24–38): Neuronal Signaling & Synaptic Transmission'
    ],
    labLink: 'dendrite',
    coreIdeas: [
      {
        title: 'All-or-None Spikes & Rate/Timing Codes',
        body: 'Neurons maintain a resting potential near −65 mV (via Na+/K+ pumps and K+ leak channels). When net depolarization crosses threshold (~−55 mV) at the axon hillock, voltage-gated Na+ channels trigger a stereotypical ~1 ms action potential. Information travels via firing rate, burst timing, and precise spike-phase relationships.'
      },
      {
        title: 'Excitatory vs. Inhibitory Balance (E/I & Shunting)',
        body: 'Glutamate opens AMPA/NMDA channels (EPSPs, depolarizing); GABA opens Cl− channels (IPSPs, hyperpolarizing or "shunting"). Shunting inhibition located near the soma acts as a multiplicative veto—silencing entire dendritic branches and enforcing sharp lateral winner-take-all (k-WTA) sparsity.'
      },
      {
        title: 'Active Dendrites: Two-Compartment Coincidence',
        body: 'Cortical Layer 5 pyramidal neurons are NOT simple point sums (Σ w_i x_i). Basal dendrites receive bottom-up sensory evidence, while distal apical tufts receive top-down contextual predictions. Coincident arrival triggers calcium spikes—turning a single neuron into a multi-layer contextual gate.'
      },
      {
        title: 'Metabolic Sparsity (The 20-Watt Constraint)',
        body: 'Generating spikes and pumping ions back across membranes consumes ~50–80% of the brain’s ~20W budget. Evolution therefore enforces extreme population sparsity: only ~1–5% of cortical neurons fire at any moment, making representations orthogonal, compositional, and low-interference.'
      }
    ],
    deepDive: {
      heading: 'Why Synaptic Integration Beats Scalar Dot Products',
      paragraphs: [
        'In Bear Ch. 5 ("Principles of Synaptic Integration"), two cable properties govern how inputs combine: the length constant (λ) and time constant (τ). Inputs arriving synchronously on the same dendritic branch trigger local NMDA spikes—computing nonlinear logical conjunctions BEFORE signals even reach the cell body.',
        'Meanwhile, inhibitory interneurons come in specialized classes: Parvalbumin (PV) cells deliver fast somatic/perisomatic gain normalization and k-WTA competition; Somatostatin (SST) cells selectively gate apical top-down dendrites; Vasoactive Intestinal Peptide (VIP) cells inhibit SST cells ("disinhibition") to open windows for learning when something novel occurs.'
      ],
      table: {
        headers: ['Biological Element', 'Core Function', 'Standard Transformer Analogue', 'Key Computational Gap'],
        rows: [
          ['Pyramidal Basal + Apical Dendrites', 'Multiplicative bottom-up × top-down coincidence detection', 'SwiGLU MLP (gating within one layer)', 'Transformers lack top-down apical feedback from higher layers during a forward pass.'],
          ['PV Interneurons (Fast Inhibition)', 'Divisive normalization & local k-WTA sparsity (~1–5% active)', 'RMSNorm + coarse MoE routing', 'Dense Transformers activate 100% of neurons; even MoE is coarse-grained (10–25%).'],
          ['AMPA vs. NMDA Receptors', 'Fast linear transmission (AMPA) vs. coincidence-gated plasticity (NMDA)', 'Static frozen weights during inference', 'No online Hebbian/coincidence-gated fast weight updates at test time.'],
          ['GPCR Neuromodulation', 'Slow, multiplicative gain shifts across whole circuits', 'Fixed temperature / static layernorm gain', 'No internal uncertainty-driven dynamic gain control.']
        ]
      }
    },
    llmBridge: {
      replicates: 'Weighted summation, nonlinear activation thresholds (ReLU/GELU/SwiGLU), and coarse normalization (RMSNorm roughly parallels divisive normalization).',
      lags: 'Dense hidden layers pack millions of concepts into a few thousand dimensions (polysemantic superposition), creating interference noise and burning megawatts instead of using 1–5% natively sparse overcomplete features.',
      designTakeaway: 'Replace dense FFNs with wide, natively sparse (1–5% k-WTA) two-compartment dendritic cortical blocks to eliminate superposition and achieve intrinsic interpretability + 10× active FLOP savings.'
    },
    takeaways: [
      'A cortical pyramidal neuron is a two-compartment contextual coincidence detector, not a point-neuron linear sum.',
      'Inhibition (GABAergic PV/SST/VIP interneurons) is as important as excitation—it sculpts sparse coding, gain control, and gating.',
      'Sparsity (1–5% active neurons) is simultaneously the secret to 20W efficiency AND clean, interference-free compositional features.'
    ],
    quiz: [
      {
        q: 'Why does shunting inhibition near the soma act differently from simple subtraction?',
        options: [
          'It permanently deletes the synapse via apoptosis.',
          'By opening Cl− channels near the resting potential, it drops membrane resistance and divisively/multiplicatively vetoes incoming EPSPs.',
          'It converts inhibitory signals into excitatory glutamate bursts.',
          'It only works in the spinal cord and never in neocortex.'
        ],
        answer: 1,
        explain: 'Shunting inhibition opens Cl− conductance near the resting potential, acting as a "current sink" that divisively scales down or vetoes incoming dendritic EPSPs—crucial for local competition and sparse gating (Bear Ch. 5, p. 126).'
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
  {
    id: 'm2',
    number: '02',
    track: 'track-1',
    color: 'indigo',
    title: 'Brain Architecture & The 6-Layer Cortical Column',
    readTime: '14 min',
    summary: 'From gross lobes and Brodmann areas to the universal 6-layer neocortical canonical microcircuit—and why mapping lobes 1-to-1 to Transformer layers is a trap.',
    citations: [
      'Bear Ch. 7 (pp. 167–200): Gross CNS Structure, Forebrain/Midbrain/Hindbrain & Guide to Neocortex',
      'Gazzaniga Ch. 2.3–2.6 (pp. 39–63): Lobes, Cytoarchitectonics (Brodmann), Subcortex & Systems Connectivity'
    ],
    atlasLink: true,
    coreIdeas: [
      {
        title: 'The Four Lobes Are Anatomical Landmarks, Not Isolated Boxes',
        body: 'Occipital (visual), Temporal (auditory, semantic hub, episodic MTL), Parietal (spatial transforms, attention, numeracy), and Frontal (motor, speech production, executive control & planning). Higher cognition arises from long-range white-matter networks linking multiple lobes.'
      },
      {
        title: 'Brodmann Areas & Cytoarchitectonics',
        body: 'Korbinian Brodmann mapped ~52 cortical regions based on cellular layering thickness (e.g., thick sensory Layer 4 in primary visual cortex BA17 vs. giant motor Layer 5 Betz cells in BA4). Structure predicts computational role.'
      },
      {
        title: 'The Universal 6-Layer Canonical Microcircuit',
        body: 'Across almost the entire neocortex, the same 6-layer vertical column repeats: Layer 4 receives bottom-up thalamic input; Layers 2/3 compute horizontal associations & send feedforward error signals upward; Layer 5 drives subcortical/motor output; Layer 6 sends top-down predictive feedback back down to thalamus and lower areas.'
      },
      {
        title: 'Cortico-Subcortical Loops Are Essential',
        body: 'Cortex never computes in isolation. Every cortical area participates in closed loops with the Thalamus (routing/gain), Basal Ganglia (action/WM gating), Hippocampus (fast episodic indexing), and Cerebellum (fast forward prediction).'
      }
    ],
    deepDive: {
      heading: 'The 6 Layers of Neocortex vs. A Transformer Block',
      paragraphs: [
        'One of Mountcastle’s and Douglas & Martin’s most profound insights is cortical uniformity: evolution scaled human intelligence not by inventing 100 unrelated algorithms, but by expanding a repeating canonical microcircuit wired into specialized loops.',
        'Notice what is missing in standard Transformers: while attention + MLP loosely resemble horizontal L2/3 mixing and L5 readout, standard autoregressive Transformers completely lack Layer 6 top-down corticothalamic feedback within a forward pass.'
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
      replicates: 'Uniform repeating computational blocks (the Transformer layer stack mirrors the evolutionary discovery of a repeating canonical cortical microcircuit!).',
      lags: 'Strictly bottom-up feedforward information flow per token, zero subcortical control organs, and uniform full-layer activation even for completely predictable tokens.',
      designTakeaway: 'Never map lobes 1-to-1 to Transformer layers ("phrenology trap"). Instead, upgrade the repeating block with L6-style top-down predictive feedback and plug it into subcortical-inspired routing and memory loops.'
    },
    takeaways: [
      'Avoid phrenology: cognition emerges from distributed large-scale networks, not isolated single-function lobes.',
      'Neocortex achieves general intelligence by repeating a canonical 6-layer microcircuit specialized by its connectivity.',
      'Layer 6 top-down feedback and subcortical loops (Thalamus, Basal Ganglia, Hippocampus) are the major architectural pieces missing from vanilla Transformers.'
    ],
    quiz: [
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
  {
    id: 'm3',
    number: '03',
    track: 'track-1',
    color: 'indigo',
    title: 'Methods of Cognitive Neuroscience & The Dual Microscope',
    readTime: '13 min',
    summary: 'Single vs. double dissociations, fMRI, MEG, EEG/ERPs, ECoG, TMS—and how every brain inspection tool maps directly onto LLM mechanistic interpretability.',
    citations: [
      'Gazzaniga Ch. 3 (pp. 72–123): Cognitive Psychology, Lesion Logic, TMS, Single-Unit, EEG/MEG, ECoG, fMRI, Connectivity & Computational Models',
      'Bear Ch. 7 Boxes 7.2–7.3 (pp. 177–178): MRI, PET & fMRI Principles'
    ],
    labLink: 'microscope',
    coreIdeas: [
      {
        title: 'Double Dissociation: The Gold Standard of Causal Modularity',
        body: 'A single dissociation (Patient A fails Task X, passes Task Y) could just mean Task X is harder. A DOUBLE dissociation (Patient A fails X/passes Y; Patient B passes X/fails Y) proves that Tasks X and Y rely on at least partially independent neural mechanisms.'
      },
      {
        title: 'Spatial vs. Temporal Trade-offs',
        body: 'fMRI measures hemodynamic BOLD response (~1–2 mm spatial accuracy, slow ~2–6 s temporal lag). EEG/MEG measure synchronized postsynaptic potentials (millisecond temporal precision, coarse spatial localization). Intracranial ECoG/single-unit recordings achieve both—but require surgery.'
      },
      {
        title: 'Correlation vs. Causal Perturbation',
        body: 'fMRI/EEG/MEG show which areas CORRELATE with a cognitive state; lesion studies, TMS (transcranial magnetic stimulation), optogenetics, and deep brain stimulation test NECESSITY and CAUSALITY.'
      },
      {
        title: 'Converging Methods & Computational Models',
        body: 'No single neuroimaging tool tells the whole story (Gazzaniga Section 3.9). True understanding requires converging behavioral, neuroimaging, causal perturbation, and computational modeling evidence.'
      }
    ],
    deepDive: {
      heading: 'The Dual Microscope: Neuroimaging ↔ Mechanistic Interpretability',
      paragraphs: [
        'For an LLM cognition researcher, Gazzaniga Chapter 3 is your experimental bible. Every technique cognitive neuroscientists invented over 100 years has an exact—and noiseless, reversible—mathematical counterpart inside an LLM.',
        'Just as cognitive neuroscience rejects relying solely on fMRI correlation ("reverse inference"), rigorous LLM cognition must move beyond Brain-Score correlation to causal double dissociations via activation patching, directional ablation, and cross-layer attribution graphs.'
      ],
      table: {
        headers: ['Neuroscience Tool', 'Measures / Perturbs', 'LLM Interpretability Equivalent', 'Causal Power'],
        rows: [
          ['fMRI / BOLD Encoding', 'Regional metabolic blood flow (slow, whole-brain)', 'Residual stream norms, Logit Lens, linear probes, RSA/CKA', 'Correlational (Level 1–2)'],
          ['Single-Unit / Neuropixels', 'Individual neuron tuning curves', 'Sparse Autoencoders (SAEs) & Cross-Layer Transcoders (CLTs)', 'Feature Decomposition (Level 2)'],
          ['DTI / Viral Connectomics', 'Anatomical & functional circuit wiring', 'Attribution Graphs & Path Patching (Anthropic Circuits)', 'Circuit Tracing (Level 2–3)'],
          ['TMS / Stroke Lesions / Optogenetics', 'Reversible or permanent targeted disruption', 'Activation Patching, Subspace Ablation, Feature Steering', 'Causal Necessity (Level 3)']
        ]
      }
    },
    llmBridge: {
      replicates: 'Linear probing & Brain-Score mirror voxel encoding models; SAEs mirror single-unit sparse feature discovery.',
      lags: 'Much current LLM-brain literature stops at Level 1 correlation (fitting ridge regression to fMRI) without running Level 3 double-dissociation ablations.',
      designTakeaway: 'Treat every LLM like a noiseless, reversible neuropsychology preparation: never claim an LLM "implements Mechanism X" until you run a matched virtual lesion & patching double dissociation.'
    },
    takeaways: [
      'Always demand a DOUBLE dissociation (not single) to prove two cognitive capacities use independent circuits.',
      'fMRI has high spatial / low temporal resolution; EEG/MEG have high temporal / low spatial resolution; ECoG bridges both.',
      'Mechanistic interpretability (SAEs, transcoders, attribution graphs, patching) gives us the "ultimate microscope" neuroscience always dreamed of.'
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
  },
  {
    id: 'm4',
    number: '04',
    track: 'track-2',
    color: 'amber',
    title: 'Sensation, Hierarchical Perception & Object Recognition',
    readTime: '13 min',
    summary: 'How cortex builds invariant representations from raw edges to concepts via Dorsal ("Where/How") and Ventral ("What") streams, sparse ensemble codes, and top-down feedback.',
    citations: [
      'Bear Ch. 10 (pp. 309–340): LGN, Striate Cortex V1, Simple/Complex Cells, Dorsal & Ventral Streams',
      'Gazzaniga Ch. 5–6 (pp. 168–273): Sensory Hierarchies, What/Where Pathways, Agnosia (Patient D.F.), Ensemble Coding & Top-Down Feedback'
    ],
    coreIdeas: [
      {
        title: 'Hierarchical Feature Composition (V1 → V2 → V4 → IT)',
        body: 'Hubel & Wiesel showed visual cortex transforms retinal pixels into oriented edges (V1 simple/complex cells), curvature & color (V4), and viewpoint-invariant objects/faces in Inferotemporal (IT) cortex and the Fusiform Face Area (FFA).'
      },
      {
        title: 'Two Visual Streams: Ventral ("What") vs. Dorsal ("Where/How")',
        body: 'Ungerleider & Mishkin / Milner & Goodale revealed a famous double dissociation: Ventral occipitotemporal stream supports conscious object identification; Dorsal occipitoparietal stream computes 3D spatial geometry and guides real-time motor action.'
      },
      {
        title: 'Ensemble / Sparse Population Coding (Not "Grandmother Cells")',
        body: 'Instead of one fragile neuron per object ("grandmother cell") or fully dense chaos, IT cortex represents objects via sparse distributed ensembles—combining high capacity, graceful degradation under noise, and generalization to novel objects.'
      },
      {
        title: 'Top-Down Feedback Resolves Ambiguity',
        body: 'Pure feedforward sweeps suffice for clear, unoccluded objects (~150 ms). When stimuli are noisy, occluded, or ambiguous, massive recurrent feedback from PFC and higher visual areas refines lower-level percepts (Gazzaniga Section 6.3).'
      }
    ],
    deepDive: {
      heading: 'Patient D.F. & Why Embodied Action Differs From Passive Recognition',
      paragraphs: [
        'Patient D.F. suffered carbon monoxide damage to her ventral stream (lateral occipital complex). She developed severe visual form agnosia—unable to consciously report or match the orientation of a mail slot. Yet when asked to REACH and post a letter through the slot, her hand rotated accurately in midair! Her intact dorsal ("how") stream still computed 3D action geometry.',
        'Gazzaniga Ch. 6 also highlights deep neural networks as strong models of the feedforward ventral stream—and points directly to where deep nets diverge: biological vision heavily exploits recurrent top-down predictions, active eye movements (saccades), and dorsal action-contingent geometry.'
      ],
      table: {
        headers: ['Visual Pathway / Principle', 'Cortical Anatomy', 'Core Computation', 'VLM / LLM Status'],
        rows: [
          ['Ventral Stream ("What")', 'V1 → V2 → V4 → IT / FFA / PPA', 'Invariant semantic object & category recognition', 'HIGH alignment in modern ViTs & VLMs'],
          ['Dorsal Stream ("Where/How")', 'V1 → MT/V5 → Posterior Parietal (PPC)', '3D egocentric geometry, motion, real-time motor guidance', 'LOW — static frame encoders struggle with 3D physics & action'],
          ['Top-Down Perceptual Feedback', 'PFC / IT → V4 → V1 (recurrent)', 'Hypothesis-driven disambiguation of occluded/noisy scenes', 'ABSENT in standard single-pass vision encoders'],
          ['Multimodal Binding', 'STS, Anterior Temporal Lobe (ATL)', 'Cross-modal conceptual hub (sight + sound + language)', 'EMERGING — VLMs show cross-modal concept alignment']
        ]
      }
    },
    llmBridge: {
      replicates: 'Hierarchical abstraction from low-level tokens/patches to high-level amodal semantic manifolds; strong ventral-stream alignment in VLMs.',
      lags: 'Lack of dorsal-stream causal physics & active sensorimotor loops; failure to run recurrent top-down hypothesis testing when input is ambiguous or out-of-distribution.',
      designTakeaway: 'World models cannot rely purely on ventral-style passive recognition; add recurrent top-down predictive feedback and action-conditioned dorsal transition objectives.'
    },
    takeaways: [
      'Perception is active inference: feedforward hierarchies propose rapid guesses, and top-down feedback resolves ambiguity.',
      'Patient D.F. proves a double dissociation between conscious semantic identification (ventral) and spatial action guidance (dorsal).',
      'Sparse ensemble coding balances representational capacity, fault tolerance, and compositional generalization.'
    ],
    quiz: [
      {
        q: 'What did Patient D.F. (visual form agnosia) prove about the visual system?',
        options: [
          'That vision happens entirely inside the retina.',
          'That conscious object recognition (ventral stream) is causally dissociable from visually guided 3D motor action (dorsal stream).',
          'That faces are processed in the spinal cord.',
          'That top-down feedback does not exist in human vision.'
        ],
        answer: 1,
        explain: 'Despite ventral stream damage preventing conscious orientation matching, D.F.’s intact dorsal stream accurately oriented her hand to post a card through a slot (Gazzaniga Ch. 6.2, p. 229).'
      },
      {
        q: 'When does human visual object recognition shift from a fast feedforward sweep (~150 ms) to recurrent top-down feedback?',
        options: [
          'Only while asleep.',
          'When images are degraded, occluded, ambiguous, or require fine-grained contextual disambiguation.',
          'Never—human vision is strictly feedforward.',
          'Only when reading English text.'
        ],
        answer: 1,
        explain: 'Clear isolated objects are recognized in a fast feedforward sweep, whereas occlusion, clutter, and ambiguity recruit recurrent top-down loops from higher cortex and PFC.'
      }
    ]
  },
  {
    id: 'm5',
    number: '05',
    track: 'track-2',
    color: 'amber',
    title: 'Attention, Predictive Routing & The Thalamocortical Hub',
    readTime: '13 min',
    summary: 'How the brain selectively routes limited compute via Dorsal (voluntary) and Ventral (salience) attention networks, pulvinar thalamic gating, and neural synchrony.',
    citations: [
      'Gazzaniga Ch. 7 (pp. 274–323): Neglect, Early/Late Selection, Dorsal & Ventral Attention Networks, Pulvinar & Oscillatory Synchrony',
      'Bear Ch. 21 (pp. 643–658): Attention, Neglect Syndrome, V4 Receptive Field Modulation & Pulvinar Nucleus'
    ],
    coreIdeas: [
      {
        title: 'Attention Is Active Gain Modulation, Not Passive Lookup',
        body: 'In area V4 and parietal cortex (Bear Ch. 21), attending to a location or feature amplifies target firing rates and SHRINKS/SHIFTS receptive fields around the attended item while suppressing competing distractors ("biased competition").'
      },
      {
        title: 'Dorsal vs. Ventral Attention Networks (Corbetta & Shulman)',
        body: 'The Dorsal Attention Network (bilateral FEF + IPS) drives goal-directed, top-down voluntary focus. The Ventral Attention Network (right-lateralized TPJ + VFC) acts as a "circuit breaker"—interrupting current focus when an unexpected, behaviorally salient event occurs.'
      },
      {
        title: 'Hemispatial Neglect & Bálint’s Syndrome',
        body: 'Right parietal lesions cause contralateral neglect—patients fail to attend to the left half of space (even in mental imagery!), despite intact primary visual cortex. Bilateral parietal damage causes Bálint’s syndrome (simultanagnosia: unable to perceive >1 object at once).'
      },
      {
        title: 'The Pulvinar Thalamus & Oscillatory Synchrony',
        body: 'The pulvinar (higher-order thalamus) dynamically synchronizes distant cortical areas (e.g., V4 ↔ IT ↔ PFC) via gamma/alpha phase coherence—opening communication channels selectively for relevant information and closing them for noise.'
      }
    ],
    deepDive: {
      heading: 'Biological Attention vs. Transformer Self-Attention (Crucial Distinction!)',
      paragraphs: [
        'Although Transformers borrowed the word "attention," softmax self-attention (<code>softmax(QKᵀ / √d)V</code>) operates very differently from biological cortical-thalamic attention.',
        'Biological attention is an active, top-down, capacity-limited routing and suppression controller that saves energy by silencing irrelevant signals early and interrupting ongoing thought via the Ventral "circuit-breaker" network. Transformer attention computes pairwise dot products across EVERY token in the context window without an active salience interrupt or early metabolic cutoff.'
      ],
      table: {
        headers: ['Property', 'Human Cortical–Thalamic Attention', 'Transformer Multi-Head Self-Attention'],
        rows: [
          ['Computational Cost', 'Saves energy by suppressing unattended streams early', 'Computes <code>O(N²)</code> dot products across the entire context window'],
          ['Salience Circuit-Breaker', 'Ventral Attention Network (rTPJ) interrupts & reorients focus dynamically', 'No dynamic interrupt—generation proceeds token-by-token blindly'],
          ['Distractor Suppression', 'Active lateral inhibition & biased competition shrink receptive fields', 'Softmax always assigns nonzero probability mass to distractors ("lost in the middle")'],
          ['Long-Range Routing', 'Higher-order Thalamus (Pulvinar) switches functional connectome on the fly', 'Static layer-to-layer residual stream wiring']
        ]
      }
    },
    llmBridge: {
      replicates: 'Context-dependent dynamic weighting of relevant past items (analogous to soft selective retrieval).',
      lags: 'No energy-saving early suppression, no Ventral-Network "circuit breaker" to halt and reorient mid-reasoning, and severe attention dilution as context length grows.',
      designTakeaway: 'Add a Thalamocortical Precision Router (filtering out predictable signals early) and a Salience Interrupt that dynamically shifts the model from fast habitual output into deep executive deliberation.'
    },
    takeaways: [
      'Biological attention operates by biased competition: amplifying goal-relevant signals while actively suppressing distractors.',
      'Two complementary systems coordinate focus: Dorsal (top-down goal focus) and Ventral (salience circuit-breaker).',
      'The higher-order Thalamus (pulvinar) is not a dumb relay—it is the brain’s dynamic inter-cortical switchboard.'
    ],
    quiz: [
      {
        q: 'What is the functional difference between the Dorsal Attention Network and the Ventral Attention Network?',
        options: [
          'Dorsal handles hearing; Ventral handles smell.',
          'Dorsal (FEF/IPS) controls voluntary, goal-directed top-down attention; Ventral (right TPJ/VFC) detects unexpected salient events and acts as a "circuit breaker" to reorient attention.',
          'Dorsal operates only during sleep; Ventral operates only during reading.',
          'They have identical functions in opposite hemispheres.'
        ],
        answer: 1,
        explain: 'Corbetta & Shulman’s model (Gazzaniga Ch. 7.5, pp. 308–317): the bilateral Dorsal network directs top-down focus, while the right-lateralized Ventral network interrupts and reorients attention toward unexpected salient stimuli.'
      },
      {
        q: 'Why does Transformer self-attention suffer from distractor dilution ("lost in the middle") compared to primate cortical attention?',
        options: [
          'Because Transformers have too few layers.',
          'Because softmax spreads attention weights across the entire passive KV-cache without active inhibitory suppression or gated early filtering.',
          'Because Transformers cannot compute dot products.',
          'Because human brains use softmax over infinite context.'
        ],
        answer: 1,
        explain: 'Primate attention uses active GABAergic suppression and pulvinar gating to exclude distractors early, whereas passive softmax KV-caches keep every distractor token permanently competing for probability mass.'
      }
    ]
  },
  {
    id: 'm6',
    number: '06',
    track: 'track-2',
    color: 'amber',
    title: 'Action, Basal Ganglia Gating & Cerebellar Forward Models',
    readTime: '13 min',
    summary: 'How the brain selects competing plans via Basal Ganglia Go/NoGo loops, compiles slow thoughts into fast habits, and predicts errors via Cerebellar forward models.',
    citations: [
      'Gazzaniga Ch. 8 (pp. 324–377): Hierarchical Action Plans, Basal Ganglia Gatekeeper, Parkinson’s/Huntington’s & Cerebellar Forward Models',
      'Bear Ch. 14 (pp. 451–477): Motor Cortex, Basal Ganglia Motor Loop & Lateral Cerebellum'
    ],
    coreIdeas: [
      {
        title: 'Hierarchical Representation of Action & Thought',
        body: 'Action is organized hierarchically: PFC selects abstract goals → Premotor/SMA sequences subgoals → Primary Motor Cortex (M1) encodes population vectors of movement direction (Georgopoulos). Remarkably, the SAME frontal-subcortical loops govern abstract cognitive actions!'
      },
      {
        title: 'The Basal Ganglia: Dopamine-Modulated Gatekeeper (Go vs. NoGo)',
        body: 'The striatum receives competing candidate plans from the entire cortex. The Direct ("Go") pathway disinhibits the thalamus to release the winning action; the Indirect ("NoGo") pathway suppresses competing alternatives; the Subthalamic Nucleus (STN) acts as an emergency global "Stop" brake.'
      },
      {
        title: 'Clinical Double Dissociation: Parkinson’s vs. Huntington’s',
        body: 'Loss of substantia nigra dopamine (Parkinson’s) weakens the Go pathway and over-activates NoGo → hypokinesia (difficulty initiating actions/thoughts). Striatal indirect-pathway degeneration (Huntington’s) weakens NoGo → hyperkinesia (unwanted involuntary movements).'
      },
      {
        title: 'The Cerebellum: Ultra-Fast Forward Internal Models',
        body: 'Holding >50% of all neurons in the brain in a massively sparse granule-cell expansion layer, the cerebellum receives an "efference copy" of every motor/cognitive command and predicts its exact sensory outcome milliseconds ahead—computing supervised error signals (climbing fibers) to refine timing and precision.'
      }
    ],
    deepDive: {
      heading: 'Why Subcortical Motor Loops Are Actually General-Purpose Cognitive Engines',
      paragraphs: [
        'A watershed discovery in systems neuroscience is that Basal Ganglia and Cerebellar loops are NOT limited to moving muscles. Parallel closed loops connect the Basal Ganglia and Cerebellum directly to dorsolateral Prefrontal Cortex—gating which thoughts enter working memory, braking impulsive responses, and compiling slow deliberative reasoning into effortless automatic skills (Gazzaniga Section 8.7–8.8).',
        'Notice how skill learning shifts anatomical control: novice tasks strongly activate PFC and Cerebellum (slow, error-driven control); once mastered, control migrates to Basal Ganglia–Motor/Premotor loops (fast, low-energy habit execution).'
      ],
      table: {
        headers: ['Subcortical Engine', 'Core Algorithm', 'Cognitive Extension (Beyond Muscles)', 'Missing Primitive in LLMs'],
        rows: [
          ['Basal Ganglia Direct ("Go")', 'Selective thalamic disinhibition of winning plan', 'Gating a new rule/item INTO PFC working memory', 'Online executive gating of working memory & tool selection'],
          ['Basal Ganglia Indirect / STN ("NoGo / Stop")', 'Active suppression & rapid global braking', 'Inhibiting impulsive hallucinations or stale hypotheses', 'No fast online "Stop & backtrack" inhibitory brake mid-token'],
          ['Cerebellum (Granule + Purkinje)', 'Sparse expansion + supervised forward outcome predictor', 'Fast internal verification of mental steps & speech timing', 'No ultra-cheap internal forward simulator checking steps before output'],
          ['PFC → Striatum Skill Shift', 'Distilling slow deliberation into fast procedural habits', 'Turning multi-step reasoning into instant intuition', 'LLMs must re-derive the same long CoT chain repeatedly']
        ]
      }
    },
    llmBridge: {
      replicates: 'Offline RL post-training (PPO/GRPO) loosely mimics dopaminergic reinforcement shaping action policies; speculative decoding loosely parallels fast draft prediction.',
      lags: 'Zero online Go/NoGo working-memory gating, no STN inhibitory stop-brake during generation, and no automatic online compilation of repeated slow reasoning into fast sparse habits.',
      designTakeaway: 'Pair the recurrent MD workspace with a lightweight Basal Ganglia gating controller (input/maintain/clear/stop gates) and an internal forward-model verifier.'
    },
    takeaways: [
      'The Basal Ganglia is the brain’s universal Go/NoGo gatekeeper—selecting winning actions AND gating what enters prefrontal working memory.',
      'The Cerebellum uses extreme sparse expansion to run fast forward internal models that predict and correct errors in real time.',
      'Learning shifts execution from slow, expensive prefrontal deliberation to fast, energy-cheap striatal/cortical automaticity.'
    ],
    quiz: [
      {
        q: 'In the Basal Ganglia circuit, what is the computational role of the Direct ("Go") vs. Indirect ("NoGo") pathways?',
        options: [
          'Direct encodes vision; Indirect encodes audition.',
          'Direct disinhibits the thalamus to release a selected cortical plan; Indirect increases thalamic inhibition to suppress competing alternatives.',
          'Direct stores long-term episodic memories; Indirect erases them during sleep.',
          'Both pathways always excite the spinal cord directly.'
        ],
        answer: 1,
        explain: 'Because basal ganglia output (GPi) tonically inhibits the thalamus, the Direct pathway inhibits GPi (disinhibition = "Go"), while the Indirect pathway excites GPi (stronger inhibition = "NoGo") (Bear Ch. 14, p. 466; Gazzaniga Ch. 8.7).'
      },
      {
        q: 'What is a Cerebellar "forward internal model" (Gazzaniga Ch. 8.8)?',
        options: [
          'A model that predicts the expected sensory/cognitive consequence of a planned command so discrepancies immediately drive error-based learning.',
          'A purely retrospective diary of childhood episodes.',
          'A random noise generator for exploration.',
          'A passive sensory relay with no plasticity.'
        ],
        answer: 0,
        explain: 'Receiving an efference copy of the motor/cognitive plan, the cerebellum predicts its expected outcome; mismatches with actual feedback generate error signals (via climbing fibers) for rapid calibration.'
      }
    ]
  }
];
