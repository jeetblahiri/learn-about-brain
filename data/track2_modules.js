// ==========================================================================
// TRACK II: PERCEPTION, ATTENTION & ACTION LOOPS (Modules 04, 05, 06)
// Beginner-friendly intuition + full mechanistic depth from Bear (3rd Ed.) & Gazzaniga (5th Ed.)
// ==========================================================================

window.NEURO_MODULES.push(
  // ------------------------------------------------------------------------
  // MODULE 04
  // ------------------------------------------------------------------------
  {
    id: 'm4',
    number: '04',
    track: 'track-2',
    color: 'amber',
    title: 'Sensation, Hierarchical Perception & Object Recognition',
    readTime: '21 min',
    summary: 'How raw photons become stable 3D objects: V1 edge detectors, the famous Ventral ("What") vs. Dorsal ("Where/How") split, Patient D.F., sparse ensemble coding, and top-down visual inference.',
    citations: [
      'Bear Ch. 9–10 (pp. 277–340): Retina, LGN, V1 Retinotopy, Simple/Complex Cells, Dorsal & Ventral Streams',
      'Gazzaniga Ch. 5–6 (pp. 168–273): Sensory Transduction, What/Where Pathways, Visual Agnosia (Patient D.F.), Ensemble Coding, Top-Down Feedback & Mind Reading'
    ],
    intuition: {
      heading: 'Before Any Jargon: Your Brain Doesn’t "Record" Reality Like a Camera—It Hallucinates Controlled Hypotheses',
      paragraphs: [
        'A digital camera records a flat 2D grid of RGB pixels. If you turn a coffee mug 30 degrees or dim the lights, almost every single pixel value changes completely—yet you effortlessly see the exact SAME coffee mug. Solving this "invariance problem" (recognizing the same object despite huge changes in lighting, angle, distance, and clutter) is one of the hardest computational problems in nature.',
        'The brain solves it in two brilliant ways. First, it splits vision into TWO parallel highways: a Ventral ("What") pathway running down into the Temporal Lobe that strips away exact position to recognize object identity, and a Dorsal ("Where/How") pathway running up into the Parietal Lobe that tracks exact 3D coordinates and motion so your hand can grab the mug without spilling coffee.',
        'Second, perception is a TWO-WAY street! When an object is clear, a lightning-fast 150-millisecond bottom-up sweep recognizes it instantly. When an object is blurry, half-hidden, or ambiguous, massive top-down feedback flows BACKWARD from memory and frontal cortex to test hypotheses until the scene snaps into focus.'
      ]
    },
    coreIdeas: [
      {
        title: '1. Transduction, Labeled Lines & Receptive Fields',
        body: 'Every sense converts physical energy (photons, air pressure waves, skin stretch, chemical molecules) into identical action potentials ("transduction"). Your brain knows light from sound purely by WHICH wire the spike arrives on ("labeled lines"). A neuron’s Receptive Field is the exact patch of visual space (or skin/frequency) that makes it fire.'
      },
      {
        title: '2. Center-Surround Contrast (Retina & LGN) → Edge Detectors (V1)',
        body: 'Retinal ganglion cells don’t waste spikes reporting flat uniform brightness—they use center-surround lateral inhibition to fire ONLY at edges and contrast changes (early predictive compression!). In Primary Visual Cortex (V1), Hubel & Wiesel discovered Simple Cells (detecting a bar at one exact angle and spot) and Complex Cells (detecting that angle anywhere within a small region—the birth of shift invariance!).'
      },
      {
        title: '3. Retinotopy & Cortical Magnification',
        body: 'V1 preserves a literal spatial map of your retina ("retinotopy"), with a twist: your tiny central fovea (where you read text) gets HUGE cortical real estate ("cortical magnification"), while peripheral vision gets very little. Evolution spends neurons only where high resolution matters.'
      },
      {
        title: '4. The Two Visual Streams: Ventral ("What") vs. Dorsal ("Where/How")',
        body: 'Leaving V1, visual processing bifurcates. Ventral Stream (V1 → V2 → V4 → Inferotemporal Cortex [IT]): builds viewpoint-invariant identity (shapes, colors, faces in FFA, places in PPA, words in VWFA). Dorsal Stream (V1 → MT/V5 → Posterior Parietal Cortex): computes real-time 3D spatial relationships, optic flow, and egocentric motor coordinates.'
      },
      {
        title: '5. Grandmother Cells vs. Sparse Ensemble Coding',
        body: 'Could you have one single neuron solely for your grandmother ("grandmother cell")? No—if it died you’d forget her, and you couldn’t represent novel objects! Instead, IT cortex uses Sparse Ensemble (Population) Coding: each object activates a unique small team (~1–5%) of broadly tuned feature neurons—combinatorial, fault-tolerant, and generalizable.'
      },
      {
        title: '6. Top-Down Feedback & Neural Decoding ("Mind Reading")',
        body: 'Gazzaniga Ch. 6.3 highlights Jack Gallant’s landmark fMRI encoding/decoding studies: by mapping how V1–IT voxels respond to thousands of natural images, researchers can reconstruct rough movies—and even dream categories—from brain activity alone! Yet human recognition under occlusion critically relies on recurrent top-down feedback that pure feedforward CNNs/ViTs still lack.'
      }
    ],
    mechanismSteps: [
      {
        title: 'Retina & Lateral Inhibition (Predictive Compression)',
        body: 'Photoreceptors (rods/cones) transduce light; bipolar & ganglion cells subtract surrounding brightness so the optic nerve transmits ONLY spatial/temporal contrast changes.'
      },
      {
        title: 'Thalamic Gate (LGN)',
        body: '90% of optic tract fibers synapse in the Lateral Geniculate Nucleus (LGN) of the Thalamus—which keeps left/right eye streams segregated and already receives 80% feedback modulation from cortex!'
      },
      {
        title: 'Primary Visual Cortex (V1 / BA17)',
        body: 'Simple & complex cells extract local edge orientations, spatial frequency, motion direction, and binocular depth inside organized vertical hypercolumns.'
      },
      {
        title: 'Mid-Level Grouping (V2 / V4 / MT)',
        body: 'V4 combines edges into contours, textures, and color constancy (Ventral); Area MT/V5 integrates local motion vectors into coherent 3D velocity (Dorsal).'
      },
      {
        title: 'High-Level Invariance (IT / FFA / ATL) & Recurrent Disambiguation',
        body: 'Inferotemporal (IT) neurons fire for whole objects/faces across sizes and angles, projecting into the Anterior Temporal Lobe (amodal semantic hub). If ambiguity persists, PFC & IT send top-down predictions back down to V4/V1.'
      }
    ],
    pathwayDiagram: {
      title: 'The Dual-Stream Visual Hierarchy (And Top-Down Feedback Loop)',
      nodes: [
        { tag: 'Sensor', title: 'Retina → LGN (Thalamus)', sub: 'Center-surround contrast compression & thalamic gating', color: 'rose' },
        { tag: 'Early Cortex', title: 'V1 (Simple & Complex Cells)', sub: 'Oriented edges, binocular depth & retinotopic map', color: 'amber' },
        { tag: 'Ventral ("What")', title: 'V2 → V4 → IT / FFA / PPA', sub: 'Viewpoint-invariant object, face & scene identity', color: 'teal' },
        { tag: 'Dorsal ("Where/How")', title: 'MT/V5 → Posterior Parietal', sub: '3D egocentric geometry, motion & real-time grasping', color: 'indigo' },
        { tag: 'Top-Down Loop', title: 'PFC / IT ↺ V4 ↺ V1', sub: 'Recurrent hypothesis testing under occlusion & noise', color: 'emerald' }
      ],
      caption: 'Ventral vision names the world; Dorsal vision interacts physically with the world. Modern VLMs strongly mirror the Ventral stream but struggle with Dorsal 3D physics.'
    },
    workedExample: {
      title: 'Patient D.F. (Visual Form Agnosia): Watching the Ventral/Dorsal Split in Action',
      intro: 'Carbon monoxide poisoning damaged Patient D.F.’s ventral Lateral Occipital Complex while sparing her dorsal parietal stream:',
      beats: [
        { time: 'Test 1: Perception', text: 'The examiner holds up a circular disc with a mail slot rotated to 45° and asks D.F. to turn a handheld card to match the slot’s angle. D.F. guesses completely randomly—she consciously cannot perceive orientation or shape!' },
        { time: 'Test 2: Action', text: 'Next, the examiner says: "Go ahead and post this card through the slot." Immediately, D.F. reaches out and smoothly rotates her wrist to the exact 45° angle mid-flight, sliding the card cleanly through!' },
        { time: 'Opposite Patient (Optic Ataxia)', text: 'Patients with DORSAL parietal lesions show the exact mirror image: they can accurately describe the 45° angle verbally, yet awkwardly miss and fumble when reaching to post the card.' },
        { time: 'Scientific Proof', text: 'Together, D.F. and Optic Ataxia form a classic Double Dissociation proving conscious object recognition ("What") and visually guided 3D interaction ("How") are distinct neural systems!' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "The brain has a single ‘movie screen’ inside V1 where a little person watches the world."',
        reality: 'Reality: There is no homunculus! Visual features (color, motion, shape, identity, action affordance) are processed across 30+ specialized parallel areas bound together through recurrent loops and attention.'
      },
      {
        myth: 'Myth: "The Fusiform Face Area (FFA) only fires for faces because of a single hardwired ‘face gene.’"',
        reality: 'Reality: While faces have strong innate/evolutionary scaffolding, expertise studies (Gazzaniga Ch. 6.4, e.g., birdwatchers, car experts, "Greebles") show FFA also supports fine-grained subordinate-level individuation—blending domain specificity with experience-driven plasticity.'
      },
      {
        myth: 'Myth: "Modern Vision Transformers (ViTs) have completely solved human vision."',
        reality: 'Reality: ViTs match human feedforward ventral recognition on clean photos, but degrade dramatically under unnatural occlusion, adversarial textures, and 3D physical manipulation because they lack dorsal action loops and iterative top-down feedback.'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Computational & Biophysical Rigor): Feedforward Timing vs. Recurrent Solving',
      paragraphs: [
        'Simon Thorpe’s ultra-rapid categorization EEG experiments proved humans detect whether an animal is in a flash photograph in ~150 ms—fast enough for roughly ONE feedforward sweep across ~10 synaptic stages (~10–15 ms per cortical area: Retina → LGN → V1 → V2 → V4 → IT → PFC).',
        'However, DiCarlo’s lab (Kar et al., Nature Neuroscience) proved that "challenge images" (heavily occluded, odd poses, cluttered backgrounds) take an extra ~30–100 ms in primate IT cortex—and deep feedforward CNNs fail precisely on those challenge images until explicit RECURRENT connections are added!',
        'Category-Specific Semantic Agnosia (Warrington & Shallice; Gazzaniga Ch. 6.5): Some patients lose recognition of LIVING things (animals/fruits) while sparing NONLIVING tools—revealing that semantic categories self-organize by underlying sensory vs. motor-functional feature structure (living things distinguished by visual texture/shape; tools by dorsal motor manipulation affordances).'
      ],
      formula: 'Feedforward Recognition Latency ≈ 150 ms (clean stimuli)   |   Recurrent Disambiguation Latency ≈ 180–300 ms (occluded/OOD stimuli)'
    },
    deepDive: {
      heading: 'Visual Pathways vs. Multimodal AI (VLMs)',
      paragraphs: [
        'Studying Bear Ch. 10 and Gazzaniga Ch. 6 reveals why multimodal LLMs (VLMs) feel simultaneously brilliant and strangely clumsy: contrastive image-text pretraining builds an extraordinary Ventral ("What") stream that names objects in any photo, while leaving them nearly blind to Dorsal ("How") 3D spatial physics and real-time action feedback.'
      ],
      table: {
        headers: ['Visual Pathway / Principle', 'Cortical Anatomy', 'Core Computation', 'VLM / LLM Status'],
        rows: [
          ['Retinal Lateral Inhibition', 'Retina / LGN', 'Subtracts predictable uniform background; sends contrast errors only', 'Absent — ViTs tokenize raw redundant pixel patches uniformly'],
          ['Ventral Stream ("What")', 'V1 → V2 → V4 → IT / FFA / PPA', 'Invariant semantic object & category recognition', 'HIGH alignment in modern ViTs & VLMs'],
          ['Dorsal Stream ("Where/How")', 'V1 → MT/V5 → Posterior Parietal (PPC)', '3D egocentric geometry, motion, real-time motor guidance', 'LOW — static frame encoders struggle with 3D physics & action'],
          ['Top-Down Perceptual Feedback', 'PFC / IT → V4 → V1 (recurrent)', 'Hypothesis-driven disambiguation of occluded/noisy scenes', 'ABSENT in standard single-pass vision encoders']
        ]
      }
    },
    llmBridge: {
      replicates: 'Hierarchical composition from low-level features to viewpoint-invariant semantic manifolds; strong Ventral-stream alignment and emerging cross-modal concept hubs.',
      lags: 'Weak Dorsal-stream 3D spatial/physical reasoning, zero early predictive compression of uniform inputs, and no recurrent top-down perceptual disambiguation.',
      designTakeaway: 'World models need both streams plus feedback: predictive error filtering at the input, recurrent top-down apical disambiguation for hard inputs, and action-conditioned transition losses.'
    },
    takeaways: [
      'Perception is not passive photography—early lateral inhibition compresses away predictable uniformity and sends contrast/error upward.',
      'Patient D.F. and Optic Ataxia prove a double dissociation between Ventral ("What": identity) and Dorsal ("Where/How": 3D action).',
      'Sparse ensemble coding gives IT cortex massive combinatorial object capacity with graceful robustness.',
      'Clean recognition happens in a 150 ms feedforward sweep; ambiguous/OOD recognition requires recurrent top-down feedback.'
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
        q: 'How do V1 Complex Cells advance beyond V1 Simple Cells (Hubel & Wiesel)?',
        options: [
          'Complex cells only see color while simple cells see motion.',
          'Simple cells fire only for an edge at one exact orientation AND exact position, whereas Complex cells fire for that orientation anywhere across a small spatial window—introducing translation invariance.',
          'Complex cells are located in the cerebellum.',
          'Complex cells do not have receptive fields.'
        ],
        answer: 1,
        explain: 'Pooling across several shifted simple cells gives complex cells position invariance (analogous to spatial pooling in deep vision networks) (Bear Ch. 10, p. 327).'
      },
      {
        q: 'Why does IT cortex use sparse ensemble (population) coding instead of one dedicated "grandmother cell" per object?',
        options: [
          'Because humans cannot recognize their grandmothers.',
          'Because sparse overlapping teams of feature neurons provide huge combinatorial capacity, graceful fault tolerance if a neuron dies, and instant generalization to novel objects.',
          'Because IT cortex has only 10 neurons.',
          'Because ensemble coding uses 100% dense activation.'
        ],
        answer: 1,
        explain: 'Sparse ensemble coding solves the fragility and combinatorial explosion of grandmother cells while remaining clean and interference-free (Gazzaniga Ch. 6.3, p. 237).'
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

  // ------------------------------------------------------------------------
  // MODULE 05
  // ------------------------------------------------------------------------
  {
    id: 'm5',
    number: '05',
    track: 'track-2',
    color: 'amber',
    title: 'Attention, Biased Competition & The Thalamocortical Hub',
    readTime: '21 min',
    summary: 'Why attention is the brain’s survival filter: Early vs. Late selection, Biased Competition, Hemispatial Neglect, Dorsal vs. Ventral networks, Pulvinar thalamus, and how it differs from Transformer softmax.',
    citations: [
      'Gazzaniga Ch. 7 (pp. 274–323): Neglect, Bálint’s, Cocktail Party, Early/Late Selection, Dorsal & Ventral Attention Networks, Pulvinar & Oscillations',
      'Bear Ch. 21 (pp. 643–658): Behavioral Attention, Neglect Syndrome, V4 Receptive Field Modulation & Pulvinar'
    ],
    intuition: {
      heading: 'Before Any Jargon: Your Senses Flood You With ~11 Million Bits/Sec—Attention Is the Bouncer at the Door',
      paragraphs: [
        'Right now, millions of visual, auditory, and tactile signals are slamming into your nervous system—the feel of your shoes, the hum of the room, every pixel on this screen—yet your conscious executive mind can only process a few dozen bits per second. Without an aggressive filter, your brain would drown in noise and blow its 20W energy budget.',
        'Attention is NOT just a passive spotlight—it is an active competition ("Biased Competition"). Imagine two objects sitting inside the same visual neuron’s receptive field: they fight to control that neuron’s firing rate. When your Prefrontal/Parietal cortex says "focus on the red mug," it sends a top-down bias that boosts the red mug’s neurons AND actively inhibits the competing distractors, shrinking the neuron’s receptive field around the mug!',
        'Just as crucial: you need a way to be INTERRUPTED if a fire alarm goes off while you’re deeply reading! So the brain runs TWO cooperating attention networks: a Dorsal Network (voluntary top-down focus) and a Ventral Network (an automatic salience "circuit breaker" that snaps your focus to unexpected danger or novelty).'
      ]
    },
    coreIdeas: [
      {
        title: '1. Covert Attention & The Posner Cueing Paradigm',
        body: 'Hermann von Helmholtz proved you can shift your mental spotlight WITHOUT moving your eyes ("covert attention"). Michael Posner quantified it: flashing a valid cue where a target will appear speeds reaction time and lowers detection threshold; an invalid cue slows you down—because you must disengage, move, and re-engage your attentional spotlight!'
      },
      {
        title: '2. The Cocktail Party Effect: Early vs. Late Selection',
        body: 'At a noisy party you can tune into one voice (Cherry, 1953), yet if someone across the room whispers YOUR NAME, it breaks right through! This settled the Early (Broadbent: rigid early gate) vs. Late (Deutsch & Deutsch) debate in favor of Treisman’s Attenuation / Flexible Selection: unattended channels are turned DOWN early in sensory cortex, not completely deleted, so high-salience items can still break through.'
      },
      {
        title: '3. Biased Competition & Receptive Field Shrinking (Moran & Desimone)',
        body: 'In Bear Ch. 21 (p. 654), single-unit recordings in visual area V4 showed something mind-blowing: when BOTH a preferred stimulus (red bar) and a non-preferred distractor (green bar) sit inside ONE neuron’s receptive field, attending to the red bar makes the neuron fire strongly as if the green bar were NOT EVEN THERE—literally shrinking the receptive field around the target!'
      },
      {
        title: '4. Hemispatial Neglect & Bálint’s Syndrome',
        body: 'Right posterior parietal stroke causes Left Hemispatial Neglect: patients shave only the right side of their face, draw all 12 clock numbers squished onto the right half, and even ignore the left side of recalled mental landmarks (Bisiach’s Piazza del Duomo experiment!). Yet V1 is completely intact! Bilateral parietal damage causes Bálint’s syndrome (simultanagnosia: seeing only 1 object at a time).'
      },
      {
        title: '5. Dorsal vs. Ventral Attention Networks (Corbetta & Shulman)',
        body: 'Bilateral Dorsal Attention Network (Frontal Eye Fields [FEF] + Intraparietal Sulcus [IPS]) controls voluntary, goal-directed top-down attention. Right-lateralized Ventral Attention Network (rTPJ + Ventral Frontal Cortex) monitors unexpected, behaviorally salient stimuli and acts as a "circuit breaker" to interrupt and redirect the Dorsal network!'
      },
      {
        title: '6. The Pulvinar Thalamus & Binding by Oscillatory Synchrony',
        body: 'How do distant lobes (e.g., V4 color + MT motion + PFC goal) communicate selectively without cross-talk? The Pulvinar nucleus of the higher-order Thalamus synchronizes their fast gamma (~40–80 Hz) rhythms while raising alpha (~10 Hz) waves to actively inhibit unattended areas ("Communication Through Coherence," Fries).'
      }
    ],
    mechanismSteps: [
      {
        title: 'Goal Formulation (PFC → Dorsal Attention Network)',
        body: 'Your goal ("find my keys on the messy desk") activates Frontal Eye Fields (FEF) and Intraparietal Sulcus (IPS), forming a top-down spatial & feature priority map.'
      },
      {
        title: 'Top-Down Gain & Pulvinar Synchronization',
        body: 'FEF/IPS and the Thalamic Pulvinar broadcast top-down biasing signals downward to sensory areas (V4, IT, auditory cortex), boosting gain on key-like metallic features and aligning gamma phase coherence.'
      },
      {
        title: 'Biased Competition & Distractor Suppression',
        body: 'Inside sensory cortex, attended features win local lateral inhibition; competing clutter (papers, pens) is actively shunted/suppressed via GABAergic interneurons and alpha-band inhibition.'
      },
      {
        title: 'Continuous Salience Monitoring (Ventral Circuit-Breaker)',
        body: 'In parallel, the right-lateralized Ventral Attention Network (rTPJ + VFC) watches for unexpected high-priority anomalies (a sudden movement, your name, a logical contradiction).'
      },
      {
        title: 'Dynamic Interrupt & Reorientation',
        body: 'If a salient anomaly hits, rTPJ fires a circuit-breaker signal that disengages the Dorsal focus and reorients working memory and eyes to the new event in <200 ms.'
      }
    ],
    pathwayDiagram: {
      title: 'The Dual-Network Cortico-Thalamic Attention Architecture',
      nodes: [
        { tag: 'Top-Down Focus', title: 'Dorsal Network (FEF + IPS)', sub: 'Voluntary goal-directed spatial & feature priority maps', color: 'indigo' },
        { tag: 'Circuit Breaker', title: 'Ventral Network (rTPJ + VFC)', sub: 'Detects unexpected salience & interrupts current focus', color: 'rose' },
        { tag: 'Switchboard', title: 'Pulvinar Thalamus', sub: 'Synchronizes gamma coherence between active cortical hubs', color: 'violet' },
        { tag: 'Target Cortex', title: 'Sensory Cortex (V4 / IT)', sub: 'Biased competition: amplifies target, shrinks RF, suppresses clutter', color: 'amber' },
        { tag: 'Result', title: 'Clean Global Broadcast', sub: 'Only high-signal attended items enter PFC Working Memory', color: 'emerald' }
      ],
      caption: 'Biological attention actively SAVES energy by silencing clutter early and features a dedicated salience interrupt—both absent in vanilla Transformer softmax.'
    },
    workedExample: {
      title: 'Why Transformer Self-Attention ≠ Biological Attention: The "Lost in the Middle" Test',
      intro: 'Compare how a human reader vs. a standard LLM handles a 50-page technical document containing one crucial rule buried on page 24 surrounded by irrelevant chatter:',
      beats: [
        { time: 'Human Brain (Dorsal + Pulvinar)', text: 'As you scan pages 1–23, top-down goal bias from FEF/IPS suppresses irrelevant paragraphs early—they never consume working memory slots. When page 24 matches your goal template, biased competition amplifies it and gates it cleanly into dlPFC.' },
        { time: 'Standard LLM (Softmax KV-Cache)', text: 'Every single irrelevant token from pages 1–50 stays permanently stored in the KV-cache. Softmax(QKᵀ/√d) must assign positive probability mass to EVERY key—diluting signal-to-noise ratio and wasting O(N²) compute!' },
        { time: 'Unexpected Contradiction (Page 40)', text: 'If page 40 suddenly contradicts page 24, the human Ventral Attention Network (rTPJ) + dACC fires an immediate circuit-breaker interrupt—stopping reading to re-check! An autoregressive LLM keeps generating fluently unless explicitly trained to pause.' },
        { time: 'Design Lesson', text: 'To cure context bloat and prompt injection, LLMs need active early filtering (Thalamocortical Precision Routing) + explicit Salience Interrupts.' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "Transformer self-attention is a faithful implementation of human brain attention."',
        reality: 'Reality: Aside from sharing the word "attention," they are fundamentally different! Transformer attention is passive, all-to-all quadratic memory lookup over raw history; human attention is capacity-limited top-down gain modulation + inhibitory suppression + salience interruption.'
      },
      {
        myth: 'Myth: "Hemispatial neglect patients are blind in their left eye."',
        reality: 'Reality: Their eyes and primary visual cortex (V1) work perfectly! Even when picturing a familiar city square purely from memory with eyes closed, they omit landmarks on the left—proving neglect is a deficit of attentional representation, not eyesight.'
      },
      {
        myth: 'Myth: "Brain oscillations (alpha, beta, gamma waves) are just useless electrical exhaust."',
        reality: 'Reality: Oscillations act as dynamic routing clocks: synchronized gamma (~40–80 Hz) opens communication windows between co-attending cortical areas, while elevated alpha (~10 Hz) actively inhibits irrelevant sensory regions (Gazzaniga Ch. 7.4).'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Electrophysiology & Theory): Feature Integration, Pop-Out vs. Serial Search & P1/N1 ERPs',
      paragraphs: [
        'Anne Treisman’s Visual Search experiments (Gazzaniga Ch. 7.4, p. 297) revealed a crisp behavioral split: finding a single red O among green Os ("Feature Search") pops out effortlessly in constant O(1) time regardless of how many distractors exist (parallel pre-attentive processing). Finding a red O among red Xs and green Os ("Conjunction Search") requires binding color + shape—forcing serial O(N) attentional scanning (~20–30 ms per item) driven by parietal cortex!',
        'ERP studies by Steven Hillyard & George Mangun proved attention modulates sensory cortex remarkably early: attending to a visual location boosts the P1 ERP wave in extrastriate visual cortex at just ~80–100 ms after stimulus onset—confirming early sensory gain amplification long before conscious decision-making.',
        'Why is Neglect much more severe after RIGHT parietal damage than LEFT? Because the right parietal lobe monitors BOTH left and right visual hemifields, whereas the left parietal lobe mainly attends to the right hemifield. Damage the left → right covers for it; damage the right → the left half of space vanishes!'
      ],
      formula: 'Feature Search RT = O(1) [Parallel]   |   Conjunction Binding Search RT = O(N) [Serial Attention]   |   Sensory Gain Modulation starts at P1 (~80–100 ms)'
    },
    deepDive: {
      heading: 'Biological Cortico-Thalamic Attention vs. Transformer Self-Attention',
      paragraphs: [
        'Understanding Gazzaniga Ch. 7 & Bear Ch. 21 equips you to see straight through the superficial name overlap between brain attention and Transformer attention—revealing four huge architectural upgrades waiting to be built.'
      ],
      table: {
        headers: ['Property', 'Human Cortical–Thalamic Attention', 'Transformer Multi-Head Self-Attention'],
        rows: [
          ['Computational Cost', 'Saves energy by suppressing unattended streams early', 'Computes <code>O(N²)</code> dot products across the entire context window'],
          ['Salience Circuit-Breaker', 'Ventral Attention Network (rTPJ) interrupts & reorients focus dynamically', 'No dynamic interrupt—generation proceeds token-by-token blindly'],
          ['Distractor Suppression', 'Active lateral inhibition & biased competition shrink receptive fields', 'Softmax always assigns nonzero probability mass to distractors ("lost in the middle")'],
          ['Long-Range Routing', 'Higher-order Thalamus (Pulvinar) switches functional connectome via synchrony', 'Static layer-to-layer residual stream wiring']
        ]
      }
    },
    llmBridge: {
      replicates: 'Context-dependent dynamic weighting of relevant past items (analogous to soft selective retrieval).',
      lags: 'No energy-saving early suppression, no Ventral-Network "circuit breaker" to halt and reorient mid-reasoning, and severe attention dilution as context length grows.',
      designTakeaway: 'Add a Thalamocortical Precision Router (filtering out predictable signals early) and a Salience Interrupt that dynamically shifts the model from fast habitual output into deep executive deliberation.'
    },
    takeaways: [
      'Attention operates via Biased Competition: top-down goals boost target firing while local inhibition silences distractors and shrinks receptive fields.',
      'Two networks share control: Dorsal (FEF/IPS, voluntary focus) and Ventral (rTPJ/VFC, unexpected salience circuit-breaker).',
      'Right parietal lesions cause Hemispatial Neglect (ignoring the left half of space and even mental imagery) despite intact eyes and V1.',
      'The Pulvinar thalamus and gamma/alpha oscillations dynamically route information between cortical lobes—far smarter than passive quadratic softmax.'
    ],
    quiz: [
      {
        q: 'In Moran & Desimone’s V4 recordings (Bear Ch. 21), what happens when both an attended target and an ignored distractor sit inside ONE neuron’s receptive field?',
        options: [
          'The neuron shuts down permanently.',
          'The neuron’s receptive field effectively shrinks around the attended target, responding as if the distractor were not there (Biased Competition).',
          'The neuron averages both equally no matter what you attend to.',
          'The neuron switches to processing auditory sound.'
        ],
        answer: 1,
        explain: 'Biased competition resolves sensory clutter by amplifying the attended item and inhibiting the competing distractor inside the exact same receptive field (Bear Ch. 21, p. 654).'
      },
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
        q: 'Why does right parietal lobe damage cause severe left Hemispatial Neglect, whereas left parietal damage rarely causes severe right neglect?',
        options: [
          'Because the left parietal lobe does not exist.',
          'Because the right parietal lobe monitors BOTH left and right visual hemifields, whereas the left parietal lobe mainly covers the right—so right damage leaves the left hemifield unmonitored.',
          'Because the right hemisphere controls the left eye’s lens.',
          'Because language is on the left side.'
        ],
        answer: 1,
        explain: 'Asymmetric hemispheric coverage of spatial attention (Gazzaniga Ch. 7.2) means an intact right hemisphere can compensate for left damage, but not vice versa.'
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

  // ------------------------------------------------------------------------
  // MODULE 06
  // ------------------------------------------------------------------------
  {
    id: 'm6',
    number: '06',
    track: 'track-2',
    color: 'amber',
    title: 'Action, Basal Ganglia Gating & Cerebellar Forward Models',
    readTime: '22 min',
    summary: 'Demystifying the brain’s two most underrated subcortical superpowers: the Basal Ganglia Go/NoGo/Stop gatekeeper (Parkinson’s vs. Huntington’s) and the Cerebellum’s ultra-sparse forward error simulator.',
    citations: [
      'Gazzaniga Ch. 8 (pp. 324–377): Motor Hierarchy, Population Vectors, Basal Ganglia Gatekeeper, Parkinson’s/Huntington’s & Cerebellar Forward Models',
      'Bear Ch. 14 (pp. 451–477): Motor Cortex, Basal Ganglia Direct/Indirect Loops & Lateral Cerebellum'
    ],
    intuition: {
      heading: 'Before Any Jargon: Why Choosing a Thought Uses the EXACT Same Circuit as Choosing a Movement',
      paragraphs: [
        'Beginners often skip the "Motor Control" chapters of neuroscience textbooks thinking "I care about AI reasoning, not biceps!" That is a massive mistake—because evolution recycled the exact same subcortical machinery that gates physical actions to gate ABSTRACT THOUGHTS and WORKING MEMORY!',
        'Picture your cortex constantly proposing dozens of competing ideas or actions at once ("say this," "check that," "grab the cup," "scratch your nose"). If all fired at once, you’d freeze in chaos. Enter the Basal Ganglia—the brain’s disciplined gatekeeper! By default, the Basal Ganglia holds a tight inhibitory BRAKE on the thalamus. To launch ONE winning action or load ONE new rule into working memory, the Direct ("Go") pathway releases the brake on that specific channel while the Indirect ("NoGo") pathway clamps down even harder on all competing channels!',
        'Meanwhile, sitting at the back of your brain, the Cerebellum packs OVER HALF of all neurons in your entire brain into an ultra-sparse, massively parallel expansion circuit. Its superpower? Running lightning-fast "forward internal simulations" that predict the exact outcome of every command milliseconds before it happens—catching and correcting errors effortlessly!'
      ]
    },
    coreIdeas: [
      {
        title: '1. The Action Hierarchy (Goals → Sequences → Muscle Vectors)',
        body: 'Action flows down a clean hierarchy: Prefrontal Cortex picks the high-level goal ("drink water"); Premotor Cortex (externally cued) & Supplementary Motor Area [SMA] (internally sequenced) organize the multi-step plan; Primary Motor Cortex (M1 / BA4) encodes movement direction via Population Vectors (Georgopoulos: averaging many broadly tuned neurons predicts exact arm angle!); Spinal Central Pattern Generators (CPGs) handle rhythmic walking automatically.'
      },
      {
        title: '2. Basal Ganglia Anatomy & The Magic of "Disinhibition"',
        body: 'Key nuclei: Striatum (Caudate + Putamen = input hub), Globus Pallidus internal (GPi = output brake), Globus Pallidus external (GPe), Subthalamic Nucleus (STN = fast global stop), and Substantia Nigra pars compacta (SNc = dopamine supply). Here is the key rule beginners must memorize: Inhibiting an inhibitor = EXCITATION ("Disinhibition" = releasing the parking brake!).'
      },
      {
        title: '3. Three Basal Ganglia Pathways: Direct (Go), Indirect (NoGo) & Hyperdirect (Emergency Stop)',
        body: 'Direct ("Go"): Cortex → Striatum (D1) ⊣ GPi ⊣ Thalamus → Cortex (two inhibitions cancel → releases ONE winning plan!). Indirect ("NoGo"): Cortex → Striatum (D2) ⊣ GPe ⊣ STN → GPi ⊣ Thalamus (three inhibitions = net EXTRA braking, suppressing rival plans!). Hyperdirect ("Stop"): PFC → STN → GPi ⊣ Thalamus (instant global emergency freeze when a stop-signal flashes!).'
      },
      {
        title: '4. Clinical Double Dissociation: Parkinson’s vs. Huntington’s',
        body: 'Dopamine from SNc EXCITES D1 ("Go") and INHIBITS D2 ("NoGo"). In Parkinson’s disease, SNc dopamine neurons die → Go weakens + NoGo dominates → excessive thalamic braking → hypokinesia (tremor, rigid slow initiation, cognitive inflexibility). In Huntington’s disease, D2 ("NoGo") striatal neurons degenerate → brake fails → hyperkinesia (unstoppable involuntary movements).'
      },
      {
        title: '5. The Cerebellum: Ultra-Sparse Expansion & Forward Internal Models',
        body: 'Why does the cerebellum hold ~69 billion of your ~86 billion neurons? Input mossy fibers fan out onto tens of billions of tiny Granule Cells (massive ultra-sparse expansion, making complex patterns linearly separable!). Parallel fibers synapse onto giant Purkinje Cells. Whenever you plan an action, an "efference copy" goes to the cerebellum, which predicts the exact sensory outcome; if reality disagrees, Climbing Fibers from the inferior olive fire a supervised error signal driving Purkinje LTD to recalibrate!'
      },
      {
        title: '6. From Slow Deliberation to Fast Automatic Habits (Skill Shift)',
        body: 'When you first learn to drive or play piano, PFC + Cerebellum work furiously (high effort, error-driven). After weeks of practice, neuroimaging shows control physically migrates from PFC to Basal Ganglia–Premotor loops—converting slow expensive deliberation into fast, ultra-low-energy automatic skills (Gazzaniga Section 8.8).'
      }
    ],
    mechanismSteps: [
      {
        title: 'Cortical Proposals Compete in the Striatum',
        body: 'Multiple candidate motor plans—or competing hypotheses/rules in dlPFC—project simultaneously onto the Striatum.'
      },
      {
        title: 'Dopamine Weights the Bet (D1 Go vs. D2 NoGo)',
        body: 'Past dopaminergic Reward Prediction Errors have strengthened D1 ("Go") synapses on historically successful plans and D2 ("NoGo") synapses on poor/distracting plans.'
      },
      {
        title: 'Selective Thalamic Disinhibition ("Release the Winner")',
        body: 'The winning striatal D1 channel inhibits its matching GPi brake cell → disinhibiting a specific Thalamus → Cortex loop while D2 indirect pathways suppress competing runners-up.'
      },
      {
        title: 'Cerebellar Forward Prediction & Millisecond Calibration',
        body: 'An efference copy of the chosen command hits the Cerebellum’s sparse granule-Purkinje circuit, predicting the exact expected consequence milliseconds ahead. Any mismatch triggers Climbing Fiber error correction.'
      },
      {
        title: 'Emergency Override (Hyperdirect STN Stop) if Context Flips',
        body: 'If a sudden hazard or logical contradiction appears mid-execution, right Inferior Frontal Cortex fires straight into the Subthalamic Nucleus (STN) → GPi, slamming the global brake in <150 ms!'
      }
    ],
    pathwayDiagram: {
      title: 'Basal Ganglia Push–Pull Gating (Direct Go vs. Indirect NoGo vs. Hyperdirect Stop)',
      nodes: [
        { tag: 'Proposals', title: 'Cortex (PFC / Motor)', sub: 'Proposes competing candidate actions or working-memory updates', color: 'indigo' },
        { tag: 'Direct ("Go")', title: 'Striatum (D1) ⊣ GPi', sub: 'Double inhibition = Disinhibits Thalamus → RELEASES winner', color: 'emerald' },
        { tag: 'Indirect ("NoGo")', title: 'Striatum (D2) ⊣ GPe ⊣ STN → GPi', sub: 'Triple inhibition = Extra GPi braking → SUPPRESSES rivals', color: 'rose' },
        { tag: 'Emergency Brake', title: 'PFC → STN → GPi (Hyperdirect)', sub: 'Bypasses striatum for instant global STOP (<150 ms)', color: 'amber' },
        { tag: 'Output Gate', title: 'Thalamus → Cortex', sub: 'Only the selected, verified plan executes or updates WM!', color: 'violet' }
      ],
      caption: 'Symbol key: "→" = Excitatory (Glutamate), "⊣" = Inhibitory (GABA). Count the "⊣" signs: two negatives make a positive (Go); three negatives stay negative (NoGo)!'
    },
    workedExample: {
      title: 'Everyday Walkthrough: Almost Stepping Into a Crosswalk When a Car Runs a Red Light',
      intro: 'Trace how all three Basal Ganglia pathways + Cerebellum save your life in under 300 milliseconds:',
      beats: [
        { time: 't = 0 ms (Go)', text: 'The pedestrian sign turns green. Cortex proposes "step forward." Striatal D1 cells inhibit GPi, releasing the thalamic brake → M1 sends your leg moving smoothly.' },
        { time: 't = 60 ms (Cerebellum)', text: 'An efference copy reaches your Cerebellum, which predicts exact balance shifts and ankle torque so your step feels effortless.' },
        { time: 't = 120 ms (Salience Alert)', text: 'Out of the corner of your eye, a speeding car blows the red light. Ventral Attention Network (rTPJ) alerts right Inferior Frontal Cortex (rIFC).' },
        { time: 't = 180 ms (Hyperdirect Stop)', text: 'rIFC blasts the Subthalamic Nucleus (STN) → exciting GPi → instantly clamping an inhibitory brake across the Thalamus! Your leg freezes mid-stride before hitting the street.' }
      ]
    },
    misconceptions: [
      {
        myth: 'Myth: "The Basal Ganglia and Cerebellum are strictly for physical movement and have nothing to do with cognition or language."',
        reality: 'Reality: Parallel closed loops link BOTH the Basal Ganglia and the lateral Cerebellum directly to dorsolateral Prefrontal Cortex! Cerebellar lesions cause subtle cognitive timing/sequencing deficits, and Basal Ganglia gating controls which thoughts enter working memory.'
      },
      {
        myth: 'Myth: "Because GPi is inhibitory, activating the Direct pathway must slow you down."',
        reality: 'Reality: Remember double-negative disinhibition! GPi is ALWAYS holding the brake down at rest. The Direct pathway inhibits the brake (inhibiting GPi), which RELEASES movement/thought.'
      },
      {
        myth: 'Myth: "Once an LLM is trained with RLHF/GRPO, it already has a Basal Ganglia."',
        reality: 'Reality: Offline RL only bakes static preferences into weights. It gives the model NO online Go/NoGo working-memory gating, NO Hyperdirect STN emergency stop-brake mid-generation, and NO online habit compilation.'
      }
    ],
    goingDeeper: {
      title: 'Going Deeper (Computational Neuroscience): PBWM (Prefrontal–Basal Ganglia Working Memory) & Cerebellar Albus–Marr Theory',
      paragraphs: [
        'O’Reilly & Frank’s landmark PBWM (Prefrontal Cortex–Basal Ganglia Working Memory) model unified action selection and executive cognition: it showed that dopamine-trained Striatal Go/NoGo stripes selectively open "input gates" (letting new task-relevant items into dlPFC working memory), "keep gates" (protecting them against distractors), and "output gates" (applying the right rule at the right moment).',
        'Marr (1969) & Albus (1971) mathematically explained WHY the cerebellum has >50 billion tiny granule cells fed by only ~200 million mossy fibers (a ~250× sparse expansion ratio!): by Cover’s Theorem, projecting dense tangled inputs into an ultra-high-dimensional sparse space makes almost ANY nonlinear sensory-motor error mapping linearly learnable by a single Purkinje cell layer using climbing-fiber LTD!'
      ],
      formula: 'Cerebellar Expansion Ratio ≈ 250 : 1 (Mossy → Granule, ~1% active)   |   PBWM Slot Update: W_t = g_keep ⊙ W_{t-1} + g_Go ⊙ W_new'
    },
    deepDive: {
      heading: 'Subcortical Control Engines & What LLMs Are Missing',
      paragraphs: [
        'Bear Ch. 14 and Gazzaniga Ch. 8 hand AI engineers two ready-made architectural blueprints: (1) Basal Ganglia Go/NoGo/Stop gating for protected working memory and hallucination braking, and (2) Cerebellar ultra-sparse forward predictors for fast, low-cost internal verification.'
      ],
      table: {
        headers: ['Subcortical Engine', 'Core Algorithm', 'Cognitive Extension (Beyond Muscles)', 'Missing Primitive in LLMs'],
        rows: [
          ['Basal Ganglia Direct ("Go")', 'Selective thalamic disinhibition of winning plan', 'Gating a new rule/item INTO PFC working memory', 'Online executive gating of working memory & tool selection'],
          ['Basal Ganglia Indirect / STN ("NoGo / Stop")', 'Active suppression & rapid global braking', 'Inhibiting impulsive hallucinations or stale hypotheses', 'No fast online "Stop & backtrack" inhibitory brake mid-token'],
          ['Cerebellum (Granule + Purkinje)', '250× sparse expansion + supervised forward predictor', 'Fast internal verification of mental steps & speech timing', 'No ultra-cheap internal forward simulator checking steps before output'],
          ['PFC → Striatum Skill Shift', 'Distilling slow deliberation into fast procedural habits', 'Turning multi-step reasoning into instant intuition', 'LLMs must re-derive the same long CoT chain repeatedly']
        ]
      }
    },
    llmBridge: {
      replicates: 'Offline RL post-training (PPO/GRPO) mirrors dopaminergic reward shaping; speculative decoding loosely parallels fast draft prediction.',
      lags: 'Zero online Go/NoGo working-memory gating, no Hyperdirect STN emergency stop-brake during generation, and no online compilation of repeated slow reasoning into fast habits.',
      designTakeaway: 'Pair the recurrent MD workspace with a lightweight Basal Ganglia controller (Go/Keep/Clear/Stop gates) and an ultra-sparse cerebellar-style forward step verifier.'
    },
    takeaways: [
      'Disinhibition (inhibiting a tonic brake) is the core trick of the Basal Ganglia: Direct ("Go") releases one winner, Indirect ("NoGo") suppresses rivals, Hyperdirect STN slams an emergency Stop.',
      'Parkinson’s (lost DA → stuck brake) vs. Huntington’s (lost NoGo → broken brake) form a classic clinical double dissociation.',
      'The Cerebellum’s >50% of all brain neurons perform an ultra-sparse expansion to run millisecond forward outcome predictions and error corrections.',
      'Parallel Basal Ganglia and Cerebellar loops connect straight to PFC—making them general-purpose cognitive engines, not just muscle controllers.'
    ],
    quiz: [
      {
        q: 'In the Basal Ganglia, why does activating the Direct ("Go") pathway INCREASE cortical activity even though Striatum → GPi and GPi → Thalamus are BOTH inhibitory?',
        options: [
          'Because GPi releases glutamate instead of GABA.',
          'Because of disinhibition (a double negative): GPi normally brakes the thalamus; inhibiting GPi releases the brake, letting the thalamus excite cortex!',
          'Because the Direct pathway bypasses the thalamus completely.',
          'Because action potentials reverse sign inside the cerebellum.'
        ],
        answer: 1,
        explain: 'Two inhibitory synapses in series (Striatum ⊣ GPi ⊣ Thalamus) cancel out into net disinhibition—selectively releasing the winning cortical plan (Bear Ch. 14, p. 466).'
      },
      {
        q: 'Why does loss of Substantia Nigra dopamine in Parkinson’s disease cause severe difficulty initiating movements and switching mental sets?',
        options: [
          'Because dopamine normally excites the Direct (Go) D1 pathway and inhibits the Indirect (NoGo) D2 pathway—so losing dopamine leaves the NoGo brake overpowering Go.',
          'Because dopamine directly contracts leg muscles.',
          'Because Parkinson’s destroys primary visual cortex.',
          'Because losing dopamine permanently turns off the Direct pathway’s brake on the spinal cord.'
        ],
        answer: 0,
        explain: 'SNc dopamine pushes the balance toward Go (exciting D1, suppressing D2). Without it, GPi excessively inhibits the thalamus (Gazzaniga Ch. 8.7, p. 361).'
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
      },
      {
        q: 'According to Marr–Albus theory, why does the Cerebellum expand ~200 million mossy fiber inputs onto >50 billion tiny sparse Granule Cells?',
        options: [
          'To waste metabolic energy.',
          'Sparse high-dimensional expansion separates overlapping context patterns so downstream Purkinje cells can learn complex error-correction mappings linearly and rapidly.',
          'To store autobiographical childhood memories.',
          'To replace the optic nerve.'
        ],
        answer: 1,
        explain: 'High-dimensional sparse expansion (Cover’s Theorem) turns tangled input combinations into nearly orthogonal, linearly separable codes—the exact same principle behind Dentate Gyrus pattern separation and sparse cortical coding!'
      }
    ]
  }
);
