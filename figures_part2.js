// ==========================================================================
// Textbook-Grade Illustrated Figures — Part 2 (Modules 07–12, Figures 7.1–12.2)
// Pure theme-aware vector SVG plates with anatomical contours, labels & legends
// ==========================================================================

window.NEURO_FIGURES = window.NEURO_FIGURES || {};

Object.assign(window.NEURO_FIGURES, {
  // ------------------------------------------------------------------------
  // MODULE 07 FIGURES
  // ------------------------------------------------------------------------
  m7: {
    fig1: {
      num: 'Figure 7.1',
      title: 'The Hippocampal Trisynaptic Loop (Cross-Section Anatomy & Computations)',
      caption: 'Classic hippocampal slice (Bear Ch. 24–25): Entorhinal input enters the Dentate Gyrus (1–2% sparse Pattern Separation) → projects via Mossy Fibers to recurrent Area CA3 (Pattern Completion) → compares in CA1 → returns to Neocortex.',
      svg: `
      <svg viewBox="0 0 760 330" width="100%" role="img" aria-label="Hippocampal trisynaptic loop cross section">
        <defs>
          <marker id="hArr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-indigo)"/></marker>
          <marker id="hArr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-violet)"/></marker>
          <marker id="hArr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-teal)"/></marker>
          <marker id="hArr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-emerald)"/></marker>
        </defs>
        <rect x="0" y="0" width="760" height="330" rx="12" fill="var(--bg-surface)"/>

        <!-- Left: Anatomical Interlocking C-Shapes of Hippocampus -->
        <rect x="18" y="18" width="440" height="294" rx="12" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>
        <text x="34" y="40" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="var(--text-muted)">HIPPOCAMPAL CROSS-SECTION (TRISYNAPTIC CIRCUIT)</text>

        <!-- Entorhinal Cortex Box bottom-left -->
        <rect x="34" y="228" width="128" height="62" rx="9" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2.2"/>
        <text x="98" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-indigo)">Entorhinal (EC)</text>
        <text x="98" y="268" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Grid Cells + "What/Where"</text>

        <!-- Dentate Gyrus (C-shape opening right) -->
        <path d="M 272 198 C 228 212, 198 184, 206 150 C 214 116, 250 106, 286 122" fill="none" stroke="var(--accent-violet)" stroke-width="20" stroke-linecap="round" opacity="0.28"/>
        <path d="M 272 198 C 228 212, 198 184, 206 150 C 214 116, 250 106, 286 122" fill="none" stroke="var(--accent-violet)" stroke-width="3" stroke-linecap="round"/>
        <text x="150" y="152" font-size="11" font-weight="700" fill="var(--accent-violet)">Dentate Gyrus</text>
        <text x="148" y="166" font-size="9.2" fill="var(--text-secondary)">(1–2% Sparse)</text>

        <!-- Cornu Ammonis (CA3 -> CA1 outer arch) -->
        <path d="M 262 156 C 296 156, 336 142, 344 108 C 350 76, 306 62, 248 68 C 194 74, 150 96, 114 114" fill="none" stroke="var(--accent-teal)" stroke-width="20" stroke-linecap="round" opacity="0.25"/>
        <path d="M 262 156 C 296 156, 336 142, 344 108" fill="none" stroke="var(--accent-teal)" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M 344 108 C 350 76, 306 62, 248 68 C 194 74, 150 96, 114 114" fill="none" stroke="var(--accent-emerald)" stroke-width="3.2" stroke-linecap="round"/>

        <!-- CA3 Recurrent Self-Loop! -->
        <circle cx="342" cy="128" r="24" fill="none" stroke="var(--accent-teal)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="380" y="128" font-size="11.5" font-weight="700" fill="var(--accent-teal)">CA3</text>
        <text x="372" y="142" font-size="9" fill="var(--text-secondary)">Recurrent</text>
        <text x="372" y="153" font-size="9" fill="var(--text-secondary)">Collaterals</text>

        <text x="234" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-emerald)">Area CA1 (Comparator)</text>

        <!-- Synapse 1: Perforant Path EC -> DG -->
        <path d="M 118 228 C 138 200, 174 188, 200 176" fill="none" stroke="var(--accent-indigo)" stroke-width="2.6" marker-end="url(#hArr1)"/>
        <text x="166" y="218" font-size="9.2" font-weight="700" fill="var(--accent-indigo)">① Perforant Path</text>

        <!-- Synapse 2: Mossy Fibers DG -> CA3 -->
        <path d="M 244 156 L 318 140" fill="none" stroke="var(--accent-violet)" stroke-width="2.6" marker-end="url(#hArr2)"/>
        <text x="256" y="182" font-size="9.2" font-weight="700" fill="var(--accent-violet)">② Mossy Fibers</text>

        <!-- Synapse 3: Schaffer Collaterals CA3 -> CA1 -->
        <path d="M 332 96 C 314 78, 286 72, 252 74" fill="none" stroke="var(--accent-teal)" stroke-width="2.6" marker-end="url(#hArr3)"/>
        <text x="342" y="76" font-size="9.2" font-weight="700" fill="var(--accent-teal)">③ Schaffer</text>

        <!-- Output: CA1 -> Subiculum -> EC/Cortex -->
        <path d="M 114 114 C 82 134, 72 184, 76 224" fill="none" stroke="var(--accent-emerald)" stroke-width="2.6" marker-end="url(#hArr4)"/>
        <text x="30" y="178" font-size="9.2" font-weight="700" fill="var(--accent-emerald)">To Neocortex</text>

        <!-- Right: 3-Step Computational Role Legend -->
        <g transform="translate(476, 22)">
          <rect x="0" y="0" width="266" height="84" rx="9" fill="var(--soft-violet)" stroke="var(--accent-violet)"/>
          <text x="12" y="21" font-size="10.5" font-weight="700" fill="var(--accent-violet)">① DENTATE GYRUS: PATTERN SEPARATION</text>
          <text x="12" y="38" font-size="9.5" fill="var(--text-primary)">Ultra-sparse (~1–2% active) projection</text>
          <text x="12" y="53" font-size="9.5" fill="var(--text-secondary)">turns similar memories ("Gate 3" vs "Gate 4")</text>
          <text x="12" y="68" font-size="9.5" fill="var(--text-secondary)">into orthogonal keys so they don’t collide.</text>

          <rect x="0" y="98" width="266" height="90" rx="9" fill="var(--soft-teal)" stroke="var(--accent-teal)"/>
          <text x="12" y="119" font-size="10.5" font-weight="700" fill="var(--accent-teal)">② AREA CA3: PATTERN COMPLETION</text>
          <text x="12" y="136" font-size="9.5" fill="var(--text-primary)">Dense recurrent Hopfield-like wiring</text>
          <text x="12" y="151" font-size="9.5" fill="var(--text-secondary)">binds Person + Place + Event in ONE shot.</text>
          <text x="12" y="166" font-size="9.5" fill="var(--text-secondary)">One partial cue restores the full episode!</text>

          <rect x="0" y="202" width="266" height="86" rx="9" fill="var(--soft-emerald)" stroke="var(--accent-emerald)"/>
          <text x="12" y="223" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">③ AREA CA1: NOVELTY &amp; REPLAY OUTPUT</text>
          <text x="12" y="240" font-size="9.5" fill="var(--text-primary)">Compares CA3 recall vs. live EC reality;</text>
          <text x="12" y="255" font-size="9.5" fill="var(--text-secondary)">fires sharp-wave ripples during sleep to</text>
          <text x="12" y="270" font-size="9.5" fill="var(--text-secondary)">consolidate knowledge into Neocortex.</text>
        </g>
      </svg>`
    },
    fig2: {
      num: 'Figure 7.2',
      title: 'Complementary Learning Systems (CLS): Awake Fast Indexing → Sleep Replay Consolidation',
      caption: 'Day vs. Night consolidation solves the Stability–Plasticity Dilemma: fast sparse hippocampal indexing protects slow neocortical weights from catastrophic forgetting until Non-REM sleep ripples gently interleave new facts with old.',
      svg: `
      <svg viewBox="0 0 740 220" width="100%" role="img" aria-label="Complementary Learning Systems awake encoding and sleep replay diagram">
        <rect x="0" y="0" width="740" height="220" rx="12" fill="var(--bg-surface)"/>

        <!-- Awake Panel -->
        <rect x="18" y="18" width="340" height="184" rx="10" fill="var(--soft-amber)" stroke="var(--accent-amber)"/>
        <text x="34" y="42" font-size="11.5" font-weight="700" fill="var(--accent-amber)">☀️ AWAKE: FAST ONE-SHOT INDEXING</text>
        <rect x="34" y="58" width="130" height="58" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>
        <text x="99" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-primary)">Neocortex</text>
        <text x="99" y="98" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Weights FROZEN / Slow</text>
        <text x="188" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="var(--accent-amber)">→</text>
        <rect x="210" y="58" width="130" height="58" rx="8" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
        <text x="275" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-violet)">Hippocampus</text>
        <text x="275" y="98" text-anchor="middle" font-size="9.2" fill="var(--text-primary)">Fast 1-Shot Sparse Bind!</text>
        <text x="188" y="146" text-anchor="middle" font-size="9.8" fill="var(--text-primary)">New episodes encoded safely in DG/CA3</text>
        <text x="188" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">ZERO catastrophic forgetting of prior skills!</text>

        <!-- Sleep Panel -->
        <rect x="382" y="18" width="340" height="184" rx="10" fill="var(--soft-indigo)" stroke="var(--accent-indigo)"/>
        <text x="398" y="42" font-size="11.5" font-weight="700" fill="var(--accent-indigo)">🌙 NON-REM SLEEP: RIPPLE REPLAY</text>
        <rect x="398" y="58" width="130" height="58" rx="8" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
        <text x="463" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-violet)">Hippocampus</text>
        <path d="M 418 102 l 8 -10 l 8 14 l 8 -16 l 8 14 l 8 -10 l 8 10 l 8 -12 l 8 10" fill="none" stroke="var(--accent-violet)" stroke-width="1.8"/>
        <text x="552" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="var(--accent-emerald)">→</text>
        <rect x="574" y="58" width="130" height="58" rx="8" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-width="2"/>
        <text x="639" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">Neocortex</text>
        <text x="639" y="98" text-anchor="middle" font-size="9.2" fill="var(--text-primary)">Interleaved Consolidation</text>
        <text x="552" y="146" text-anchor="middle" font-size="9.8" fill="var(--text-primary)">10×-speed Sharp-Wave Ripples + Prior Replay</text>
        <text x="552" y="164" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Extracts generalized schemas into slow weights!</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 08 FIGURES
  // ------------------------------------------------------------------------
  m8: {
    fig1: {
      num: 'Figure 8.1',
      title: 'The NMDA Receptor Coincidence Gate: Rest (Mg²⁺ Plugged) vs. LTP Induction',
      caption: 'Molecular basis of Hebb’s rule (Bear Ch. 25): At rest, Mg²⁺ plugs the NMDA pore. Only when presynaptic glutamate AND postsynaptic depolarization coincide does Mg²⁺ pop out—letting Ca²⁺ drive Early LTP (new AMPA) and Late LTP (CREB spine growth).',
      svg: `
      <svg viewBox="0 0 740 275" width="100%" role="img" aria-label="NMDA receptor coincidence detector at rest versus LTP">
        <rect x="0" y="0" width="740" height="275" rx="12" fill="var(--bg-surface)"/>

        <!-- Left: Rest / No Coincidence -->
        <rect x="18" y="18" width="340" height="240" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="34" y="42" font-size="11.5" font-weight="700" fill="var(--text-secondary)">A. WEAK INPUT AT REST (−65 mV): NO LTP</text>
        <!-- Membrane Bar -->
        <rect x="34" y="128" width="308" height="22" rx="4" fill="var(--border-strong)" opacity="0.5"/>
        <!-- AMPA Channel -->
        <rect x="82" y="112" width="44" height="54" rx="8" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2"/>
        <text x="104" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-indigo)">AMPA</text>
        <text x="104" y="96" text-anchor="middle" font-size="9.5" fill="var(--accent-indigo)">Na⁺ ↓</text>
        <!-- NMDA Channel with Mg2+ cork! -->
        <rect x="210" y="112" width="52" height="54" rx="8" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
        <text x="236" y="106" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-violet)">NMDA</text>
        <circle cx="236" cy="138" r="14" fill="var(--accent-rose)"/>
        <text x="236" y="142" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">Mg²⁺</text>
        <text x="236" y="186" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--accent-rose)">BLOCKED! (Ca²⁺ cannot enter)</text>
        <text x="188" y="232" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Glutamate binds, but cell isn’t depolarized → Weight unchanged</text>

        <!-- Right: Coincident Firing -> LTP! -->
        <rect x="382" y="18" width="340" height="240" rx="10" fill="var(--soft-emerald)" stroke="var(--accent-emerald)"/>
        <text x="398" y="42" font-size="11.5" font-weight="700" fill="var(--accent-emerald)">B. COINCIDENT FIRING (Pre + Post): LTP!</text>
        <rect x="398" y="128" width="308" height="22" rx="4" fill="var(--border-strong)" opacity="0.5"/>
        <!-- Extra AMPA channels inserted -->
        <rect x="424" y="112" width="38" height="54" rx="7" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2"/>
        <rect x="470" y="112" width="38" height="54" rx="7" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2" stroke-dasharray="3 2"/>
        <text x="466" y="102" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-indigo)">+ New AMPA (Early LTP!)</text>

        <!-- Open NMDA Channel! Mg2+ expelled! -->
        <rect x="572" y="112" width="52" height="54" rx="8" fill="var(--bg-surface)" stroke="var(--accent-violet)" stroke-width="2.4"/>
        <circle cx="645" cy="82" r="11" fill="var(--accent-rose)" opacity="0.75"/>
        <text x="645" y="86" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">Mg²⁺</text>
        <text x="648" y="104" text-anchor="middle" font-size="8.5" fill="var(--accent-rose)">Ejected! ↗</text>

        <text x="598" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">Ca²⁺ ↓↓</text>
        <line x1="598" y1="104" x2="598" y2="184" stroke="var(--accent-emerald)" stroke-width="3.2"/>
        <rect x="420" y="188" width="268" height="44" rx="7" fill="var(--bg-surface)" stroke="var(--accent-emerald)"/>
        <text x="554" y="206" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--accent-emerald)">Ca²⁺ → CaMKII (Early AMPA) → CREB (Late Spines)</text>
        <text x="554" y="222" text-anchor="middle" font-size="9" fill="var(--text-secondary)">Synaptic weight physically strengthens &amp; consolidates!</text>
      </svg>`
    },
    fig2: {
      num: 'Figure 8.2',
      title: 'Spike-Timing-Dependent Plasticity (STDP): Causal Millisecond Learning Window',
      caption: 'Bi & Poo curve (Bear Box 25.1): Presynaptic firing 5–20 ms BEFORE postsynaptic firing ("causal prediction") triggers strong LTP (+Δw). Reversing the order by just 10 ms flips the exact same synapse into LTD (−Δw)!',
      svg: `
      <svg viewBox="0 0 740 255" width="100%" role="img" aria-label="STDP learning window graph showing LTP and LTD">
        <rect x="0" y="0" width="740" height="255" rx="12" fill="var(--bg-surface)"/>
        <rect x="76" y="20" width="626" height="188" rx="8" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>

        <!-- Axes through center (389, 114) -->
        <line x1="76" y1="114" x2="702" y2="114" stroke="var(--border-strong)" stroke-width="1.6"/>
        <line x1="389" y1="20" x2="389" y2="208" stroke="var(--border-strong)" stroke-width="1.6"/>

        <!-- LTD Quadrant (Left: Post before Pre, Δt < 0) -->
        <path d="M 110 116 C 240 118, 336 130, 383 186 L 383 114 Z" fill="var(--soft-rose)" opacity="0.8"/>
        <path d="M 110 116 C 240 118, 336 130, 383 186" fill="none" stroke="var(--accent-rose)" stroke-width="3.2"/>

        <!-- LTP Quadrant (Right: Pre before Post, Δt > 0) -->
        <path d="M 395 36 C 442 96, 538 110, 670 112 L 395 114 Z" fill="var(--soft-emerald)" opacity="0.85"/>
        <path d="M 395 36 C 442 96, 538 110, 670 112" fill="none" stroke="var(--accent-emerald)" stroke-width="3.4"/>

        <!-- Labels -->
        <text x="530" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-emerald)">LTP (+Δw Strengthening)</text>
        <text x="530" y="70" text-anchor="middle" font-size="9.8" fill="var(--text-primary)">Pre fires BEFORE Post (Δt ≈ +10 ms)</text>
        <text x="530" y="84" text-anchor="middle" font-size="9.3" fill="var(--text-secondary)">"Pre helped CAUSE Post!"</text>

        <text x="232" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-rose)">LTD (−Δw Weakening)</text>
        <text x="232" y="176" text-anchor="middle" font-size="9.8" fill="var(--text-primary)">Post fires BEFORE Pre (Δt ≈ −10 ms)</text>
        <text x="232" y="190" text-anchor="middle" font-size="9.3" fill="var(--text-secondary)">"Pre arrived too late!"</text>

        <!-- Axis Ticks -->
        <text x="66" y="42" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--accent-emerald)">+100%</text>
        <text x="66" y="118" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">0%</text>
        <text x="66" y="194" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--accent-rose)">−60%</text>
        <text x="112" y="226" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">−50 ms</text>
        <text x="389" y="226" text-anchor="middle" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--text-primary)">Δt = 0 ms</text>
        <text x="646" y="226" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">+50 ms</text>
        <text x="389" y="244" text-anchor="middle" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-secondary)">Spike Timing Difference (t_post − t_pre)</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 09 FIGURES
  // ------------------------------------------------------------------------
  m9: {
    fig1: {
      num: 'Figure 9.1',
      title: 'The Four Diffuse Modulatory Systems Fanning From Brainstem Across Cortex',
      caption: 'Classic Bear Ch. 15 synthesis: Four tiny deep nuclei project broadly across the entire neocortex, striatum, and hippocampus—acting as global online control knobs for Reward (DA), Changepoints (NE), Precision (ACh), and Patience (5-HT).',
      svg: `
      <svg viewBox="0 0 760 350" width="100%" role="img" aria-label="Four diffuse neuromodulatory systems projecting across the human brain">
        <rect x="0" y="0" width="760" height="350" rx="12" fill="var(--bg-surface)"/>

        <g transform="translate(24, 6)">
          <path d="${window.BRAIN_LATERAL_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2.2"/>
          <path d="${window.CEREBELLUM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
          <path d="${window.BRAINSTEM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>

          <!-- 1. VTA / SNc Dopamine (Midbrain -> PFC & Striatum) -->
          <path d="M 304 238 C 270 198, 224 148, 146 122" fill="none" stroke="var(--accent-indigo)" stroke-width="3.2"/>
          <path d="M 304 238 C 276 206, 252 184, 236 172" fill="none" stroke="var(--accent-indigo)" stroke-width="3.2"/>
          <circle cx="304" cy="238" r="9" fill="var(--accent-indigo)"/>

          <!-- 2. Locus Coeruleus Norepinephrine (Pons -> EVERYWHERE) -->
          <g fill="none" stroke="var(--accent-rose)" stroke-width="2.4" stroke-dasharray="5 3">
            <path d="M 326 270 C 310 190, 260 110, 162 86"/>
            <path d="M 326 270 C 324 185, 342 115, 366 86"/>
            <path d="M 326 270 C 362 215, 422 195, 456 184"/>
            <path d="M 326 270 C 354 274, 378 278, 396 280"/>
          </g>
          <circle cx="326" cy="270" r="9" fill="var(--accent-rose)"/>

          <!-- 3. Basal Forebrain Acetylcholine (Anterior Base -> Cortex & Hippocampus) -->
          <g fill="none" stroke="var(--accent-teal)" stroke-width="2.6">
            <path d="M 222 210 C 194 166, 174 134, 152 104"/>
            <path d="M 222 210 C 244 152, 294 94, 346 84"/>
            <path d="M 222 210 C 254 218, 280 222, 306 218"/>
          </g>
          <circle cx="222" cy="210" r="9" fill="var(--accent-teal)"/>

          <!-- 4. Raphe Nuclei Serotonin (Brainstem Midline -> Broad Forebrain) -->
          <path d="M 314 294 C 288 236, 250 176, 198 148" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" stroke-dasharray="3 3"/>
          <path d="M 314 294 C 314 220, 346 164, 412 138" fill="none" stroke="var(--accent-amber)" stroke-width="2.4" stroke-dasharray="3 3"/>
          <circle cx="314" cy="294" r="9" fill="var(--accent-amber)"/>

          <!-- Direct Nucleus Pin Labels -->
          <text x="150" y="226" font-size="9.5" font-weight="700" fill="var(--accent-teal)">Basal Forebrain (ACh)</text>
          <text x="206" y="252" font-size="9.5" font-weight="700" fill="var(--accent-indigo)">VTA / SNc (DA)</text>
          <text x="342" y="276" font-size="9.5" font-weight="700" fill="var(--accent-rose)">LC (NE)</text>
          <text x="330" y="314" font-size="9.5" font-weight="700" fill="var(--accent-amber)">Raphe (5-HT)</text>
        </g>

        <!-- Right 4-Knob Meta-Controller Legend -->
        <g transform="translate(526, 20)">
          <rect x="0" y="0" width="214" height="70" rx="8" fill="var(--soft-indigo)" stroke="var(--accent-indigo)"/>
          <text x="12" y="20" font-size="10.2" font-weight="700" fill="var(--accent-indigo)">● DOPAMINE (VTA / SNc)</text>
          <text x="12" y="37" font-size="9.3" fill="var(--text-primary)">Reward Prediction Error (RPE)</text>
          <text x="12" y="53" font-size="9" fill="var(--text-secondary)">Drives RL policy &amp; Basal Ganglia Go</text>

          <rect x="0" y="80" width="214" height="70" rx="8" fill="var(--soft-rose)" stroke="var(--accent-rose)"/>
          <text x="12" y="100" font-size="10.2" font-weight="700" fill="var(--accent-rose)">● NOREPINEPHRINE (LC-NE)</text>
          <text x="12" y="117" font-size="9.3" fill="var(--text-primary)">Unexpected Uncertainty / Changepoint</text>
          <text x="12" y="133" font-size="9" fill="var(--text-secondary)">Resets WM, spikes exploration &amp; learning</text>

          <rect x="0" y="160" width="214" height="70" rx="8" fill="var(--soft-teal)" stroke="var(--accent-teal)"/>
          <text x="12" y="180" font-size="10.2" font-weight="700" fill="var(--accent-teal)">● ACETYLCHOLINE (BF-ACh)</text>
          <text x="12" y="197" font-size="9.3" fill="var(--text-primary)">Expected Uncertainty &amp; Precision</text>
          <text x="12" y="213" font-size="9" fill="var(--text-secondary)">Filters noisy oddballs; tunes input vs. prior</text>

          <rect x="0" y="240" width="214" height="70" rx="8" fill="var(--soft-amber)" stroke="var(--accent-amber)"/>
          <text x="12" y="260" font-size="10.2" font-weight="700" fill="var(--accent-amber)">● SEROTONIN (Raphe 5-HT)</text>
          <text x="12" y="277" font-size="9.3" fill="var(--text-primary)">Patience &amp; Discount Horizon</text>
          <text x="12" y="293" font-size="9" fill="var(--text-secondary)">Balances impulse braking &amp; mood stability</text>
        </g>
      </svg>`
    },
    fig2: {
      num: 'Figure 9.2',
      title: 'LeDoux’s Fast/Slow Roads to Amygdala & Schultz’s Classic Dopamine RPE Spike Traces',
      caption: 'Left: Crude threats reach the Amygdala in ~12 ms (Low Road) while cortex verifies details (High Road). Right: Schultz’s landmark proof that VTA Dopamine encodes Prediction Error (Actual − Expected), not raw reward.',
      svg: `
      <svg viewBox="0 0 740 245" width="100%" role="img" aria-label="LeDoux amygdala pathways and Schultz dopamine RPE firing">
        <rect x="0" y="0" width="740" height="245" rx="12" fill="var(--bg-surface)"/>

        <!-- Left: LeDoux Low vs High Road -->
        <rect x="18" y="18" width="322" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>
        <text x="34" y="40" font-size="11" font-weight="700" fill="var(--text-primary)">A. LeDOUX’S TWO EMOTION ROADS</text>

        <rect x="34" y="128" width="78" height="44" rx="8" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="1.8"/>
        <text x="73" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-amber)">Thalamus</text>

        <rect x="132" y="56" width="104" height="42" rx="8" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="1.8"/>
        <text x="184" y="75" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--accent-indigo)">Sensory Cortex</text>
        <text x="184" y="88" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">"Just a stick!"</text>

        <rect x="242" y="128" width="84" height="44" rx="8" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2"/>
        <text x="284" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-rose)">Amygdala</text>

        <!-- Low road direct -->
        <line x1="112" y1="150" x2="238" y2="150" stroke="var(--accent-rose)" stroke-width="3"/>
        <text x="175" y="143" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--accent-rose)">Low Road (~12 ms!)</text>
        <text x="175" y="166" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">Fast &amp; blurry ("Snake?!")</text>

        <!-- High road via cortex -->
        <path d="M 76 128 L 128 80" fill="none" stroke="var(--accent-indigo)" stroke-width="2.2"/>
        <path d="M 236 80 L 280 126" fill="none" stroke="var(--accent-indigo)" stroke-width="2.2"/>
        <text x="278" y="82" font-size="9" font-weight="700" fill="var(--accent-indigo)">High Road</text>
        <text x="278" y="94" font-size="8.5" fill="var(--text-secondary)">(~40 ms)</text>

        <text x="178" y="206" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">dlPFC → vmPFC then calms Amygdala if false alarm</text>

        <!-- Right: Schultz 3-row DA RPE -->
        <rect x="358" y="18" width="364" height="208" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>
        <text x="374" y="40" font-size="11" font-weight="700" fill="var(--accent-indigo)">B. SCHULTZ VTA DOPAMINE SPIKES (RPE)</text>

        <!-- Row 1: Unexpected Reward -->
        <text x="374" y="68" font-size="9.5" font-weight="700" fill="var(--text-primary)">1. Unpredicted Reward (+RPE)</text>
        <path d="M 374 88 L 570 88 L 580 58 L 590 88 L 700 88" fill="none" stroke="var(--accent-emerald)" stroke-width="2.4"/>
        <text x="582" y="54" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-emerald)">BURST!</text>

        <!-- Row 2: Predicted Reward -->
        <text x="374" y="122" font-size="9.5" font-weight="700" fill="var(--text-primary)">2. Cue → Expected Reward (Shifts to Cue!)</text>
        <path d="M 374 142 L 456 142 L 466 112 L 476 142 L 700 142" fill="none" stroke="var(--accent-indigo)" stroke-width="2.4"/>
        <text x="466" y="108" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-indigo)">Cue (+)</text>
        <text x="585" y="135" text-anchor="middle" font-size="8.5" fill="var(--text-muted)">0 RPE (Flat)</text>

        <!-- Row 3: Omitted Reward -->
        <text x="374" y="176" font-size="9.5" font-weight="700" fill="var(--text-primary)">3. Expected Reward Omitted (−RPE Dip)</text>
        <path d="M 374 196 L 456 196 L 466 172 L 476 196 L 570 196 L 582 214 L 596 196 L 700 196" fill="none" stroke="var(--accent-rose)" stroke-width="2.4"/>
        <text x="586" y="222" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-rose)">PAUSE (−RPE)</text>

        <!-- Vertical Cue / Reward lines -->
        <line x1="466" y1="54" x2="466" y2="210" stroke="var(--border-strong)" stroke-dasharray="3 3"/>
        <line x1="582" y1="54" x2="582" y2="210" stroke="var(--border-strong)" stroke-dasharray="3 3"/>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 10 FIGURES
  // ------------------------------------------------------------------------
  m10: {
    fig1: {
      num: 'Figure 10.1',
      title: 'Anatomical Dissociation: Core Language Network vs. Multiple Demand (MD) Network',
      caption: 'Synthesizing Gazzaniga Ch. 11 & Fedorenko (Nature 2024): Formal language (left perisylvian Broca/Wernicke/ATL) is physically separate from general reasoning & fluid intelligence (bilateral frontoparietal Multiple Demand network).',
      svg: `
      <svg viewBox="0 0 760 320" width="100%" role="img" aria-label="Core language network versus multiple demand network brain maps">
        <rect x="0" y="0" width="760" height="320" rx="12" fill="var(--bg-surface)"/>

        <!-- Left Brain: Core Language Network -->
        <rect x="16" y="16" width="356" height="288" rx="10" fill="var(--soft-teal)" stroke="var(--accent-teal)"/>
        <text x="32" y="38" font-size="11.5" font-weight="700" fill="var(--accent-teal)">A. CORE LANGUAGE NETWORK (Left-Lateralized)</text>
        <text x="32" y="53" font-size="9.5" fill="var(--text-secondary)">Formal competence: grammar, fluency &amp; lexicon (LLMs EXCEL here!)</text>

        <g transform="translate(10, 48) scale(0.66)">
          <path d="${window.BRAIN_LATERAL_PATH}" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2.6"/>
          <path d="${window.CEREBELLUM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2"/>
          <!-- Dorsal Arcuate Fasciculus -->
          <path d="M 185 162 C 218 104, 304 108, 344 166" fill="none" stroke="var(--accent-teal)" stroke-width="8" stroke-linecap="round"/>
          <!-- Ventral Semantic Stream -->
          <path d="M 186 184 C 228 214, 286 218, 342 184" fill="none" stroke="var(--accent-emerald)" stroke-width="6" stroke-dasharray="10 6"/>
          <!-- Broca -->
          <circle cx="182" cy="170" r="24" fill="var(--accent-teal)" opacity="0.88"/>
          <text x="182" y="175" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">Broca’s</text>
          <!-- Wernicke -->
          <circle cx="348" cy="172" r="26" fill="var(--accent-teal)" opacity="0.88"/>
          <text x="348" y="177" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">Wernicke</text>
          <!-- ATL -->
          <circle cx="242" cy="226" r="22" fill="var(--accent-emerald)" opacity="0.9"/>
          <text x="242" y="231" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">ATL</text>
          <text x="266" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="var(--accent-teal)">Arcuate Fasciculus (Dorsal)</text>
          <text x="266" y="274" text-anchor="middle" font-size="14" font-weight="700" fill="var(--accent-emerald)">Ventral Meaning Stream</text>
        </g>

        <!-- Right Brain: Multiple Demand Network -->
        <rect x="388" y="16" width="356" height="288" rx="10" fill="var(--soft-indigo)" stroke="var(--accent-indigo)"/>
        <text x="404" y="38" font-size="11.5" font-weight="700" fill="var(--accent-indigo)">B. MULTIPLE DEMAND (MD) NETWORK (Bilateral)</text>
        <text x="404" y="53" font-size="9.5" fill="var(--text-secondary)">Functional competence: logic, math, novel rules (LLMs LAG here!)</text>

        <g transform="translate(382, 48) scale(0.66)">
          <path d="${window.BRAIN_LATERAL_PATH}" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="2.6"/>
          <path d="${window.CEREBELLUM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2"/>
          <!-- Frontoparietal connections -->
          <path d="M 164 114 Q 264 78 352 108" fill="none" stroke="var(--accent-indigo)" stroke-width="7"/>
          <path d="M 164 114 L 236 142 L 352 108" fill="none" stroke="var(--accent-violet)" stroke-width="5" stroke-dasharray="8 5"/>
          <!-- dlPFC -->
          <circle cx="164" cy="114" r="26" fill="var(--accent-indigo)" opacity="0.9"/>
          <text x="164" y="119" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">dlPFC</text>
          <!-- IPS -->
          <circle cx="352" cy="108" r="26" fill="var(--accent-indigo)" opacity="0.9"/>
          <text x="352" y="113" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">IPS</text>
          <!-- dACC / Insula -->
          <circle cx="238" cy="144" r="22" fill="var(--accent-violet)" opacity="0.9"/>
          <text x="238" y="149" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">dACC</text>
          <text x="266" y="274" text-anchor="middle" font-size="14" font-weight="700" fill="var(--accent-indigo)">Spared even in total Aphasia!</text>
        </g>
      </svg>`
    },
    fig2: {
      num: 'Figure 10.2',
      title: 'Predictive Brain Waves in Real Time: N400 (Semantic Surprise) vs. P600 (Syntactic Repair)',
      caption: 'Classic EEG Event-Related Potentials (Gazzaniga Ch. 11.4; note cognitive-neuroscience convention plots Negative voltage UP!): Semantic clashes spike at ~400 ms (tightly matching LLM surprisal); grammar clashes spike downward at ~600 ms.',
      svg: `
      <svg viewBox="0 0 740 250" width="100%" role="img" aria-label="N400 and P600 language ERP waveforms">
        <rect x="0" y="0" width="740" height="250" rx="12" fill="var(--bg-surface)"/>

        <!-- Left Plot: N400 -->
        <rect x="20" y="18" width="340" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>
        <text x="34" y="40" font-size="11" font-weight="700" fill="var(--accent-rose)">A. N400 WAVE (SEMANTIC SURPRISE)</text>
        <text x="34" y="55" font-size="9.2" fill="var(--text-secondary)">"He spread the warm bread with <tspan font-weight="700" fill="var(--accent-rose)">SOCKS</tspan>."</text>

        <line x1="56" y1="138" x2="342" y2="138" stroke="var(--border-strong)"/>
        <line x1="78" y1="68" x2="78" y2="202" stroke="var(--border-strong)"/>
        <text x="72" y="76" text-anchor="end" font-size="9" font-family="var(--font-mono)" fill="var(--text-muted)">−5µV</text>
        <text x="72" y="198" text-anchor="end" font-size="9" font-family="var(--font-mono)" fill="var(--text-muted)">+5µV</text>

        <!-- Control curve (butter) -->
        <path d="M 78 138 Q 140 132 190 144 Q 240 152 330 138" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4 3"/>
        <!-- N400 Negative spike UP at 400ms -->
        <path d="M 78 138 C 125 138, 155 136, 178 118 C 198 76, 224 76, 246 124 C 266 146, 300 140, 332 138" fill="none" stroke="var(--accent-rose)" stroke-width="3.2"/>
        <text x="212" y="74" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-rose)">N400 Peak (~400 ms)</text>
        <text x="212" y="218" text-anchor="middle" font-size="9.2" font-family="var(--font-mono)" fill="var(--text-muted)">0 ms ────── 400 ms ────── 800 ms</text>

        <!-- Right Plot: P600 -->
        <rect x="380" y="18" width="340" height="212" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>
        <text x="394" y="40" font-size="11" font-weight="700" fill="var(--accent-indigo)">B. P600 WAVE (SYNTACTIC REANALYSIS)</text>
        <text x="394" y="55" font-size="9.2" fill="var(--text-secondary)">"The spoiled child <tspan font-weight="700" fill="var(--accent-indigo)">THROW</tspan> the toys."</text>

        <line x1="416" y1="122" x2="702" y2="122" stroke="var(--border-strong)"/>
        <line x1="438" y1="68" x2="438" y2="202" stroke="var(--border-strong)"/>
        <text x="432" y="76" text-anchor="end" font-size="9" font-family="var(--font-mono)" fill="var(--text-muted)">−5µV</text>
        <text x="432" y="198" text-anchor="end" font-size="9" font-family="var(--font-mono)" fill="var(--text-muted)">+5µV</text>

        <!-- Control curve -->
        <path d="M 438 122 Q 520 126 690 122" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4 3"/>
        <!-- P600 Positive wave DOWN at 600ms -->
        <path d="M 438 122 C 510 122, 558 126, 586 154 C 610 192, 646 194, 676 150 C 686 136, 694 128, 700 124" fill="none" stroke="var(--accent-indigo)" stroke-width="3.2"/>
        <text x="612" y="198" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-indigo)">P600 (~600 ms)</text>
        <text x="572" y="218" text-anchor="middle" font-size="9.2" font-family="var(--font-mono)" fill="var(--text-muted)">0 ms ────── 400 ms ── 600 ms ── 800 ms</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 11 FIGURES
  // ------------------------------------------------------------------------
  m11: {
    fig1: {
      num: 'Figure 11.1',
      title: 'Prefrontal Cortex Subdivisions & Badre’s Rostro-Caudal Abstraction Hierarchy',
      caption: 'Moving from back (Premotor BA6) to front (Frontopolar BA10) climbs a temporal & rule-abstraction ladder, while OFC/vmPFC computes value, right vlPFC brakes impulses, and medial dACC evaluates Expected Value of Control (EVC).',
      svg: `
      <svg viewBox="0 0 760 330" width="100%" role="img" aria-label="Prefrontal cortex functional subdivisions and rostro-caudal hierarchy">
        <rect x="0" y="0" width="760" height="330" rx="12" fill="var(--bg-surface)"/>

        <!-- Left Frontal Lobe Zoom -->
        <g transform="translate(26, 20)">
          <!-- Frontal silhouette zoom -->
          <path d="M 44 218 C 12 160, 32 72, 118 36 C 186 8, 286 6, 356 24 L 316 226 C 242 252, 128 264, 44 218 Z"
                fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2.4"/>

          <!-- 3 Rostro-Caudal Abstraction Bands -->
          <!-- Frontopolar BA10 -->
          <path d="M 44 200 C 20 154, 34 94, 86 58 L 122 172 L 72 212 Z" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2"/>
          <text x="68" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-indigo)">BA10</text>
          <text x="68" y="146" text-anchor="middle" font-size="8.8" fill="var(--text-primary)">Branching</text>
          <text x="68" y="157" text-anchor="middle" font-size="8.8" fill="var(--text-primary)">Goals</text>

          <!-- Mid dlPFC BA46/9 -->
          <path d="M 86 58 C 134 28, 190 18, 234 18 L 220 144 L 122 172 Z" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
          <text x="164" y="88" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-violet)">dlPFC (BA46)</text>
          <text x="164" y="103" text-anchor="middle" font-size="9.2" fill="var(--text-primary)">Active WM &amp;</text>
          <text x="164" y="116" text-anchor="middle" font-size="9.2" fill="var(--text-primary)">Mixed Selectivity</text>

          <!-- Caudal Premotor BA6 -->
          <path d="M 234 18 C 282 14, 324 18, 354 26 L 326 154 L 220 144 Z" fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-width="2"/>
          <text x="288" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-teal)">Premotor</text>
          <text x="288" y="96" text-anchor="middle" font-size="9" fill="var(--text-primary)">Concrete</text>
          <text x="288" y="108" text-anchor="middle" font-size="9" fill="var(--text-primary)">Actions</text>

          <!-- Ventrolateral PFC (Stop Brake) -->
          <path d="M 122 172 L 220 144 L 268 196 L 166 226 Z" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2"/>
          <text x="192" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-rose)">vlPFC / rIFC</text>
          <text x="192" y="201" text-anchor="middle" font-size="8.8" fill="var(--text-primary)">Stop Brake → STN</text>

          <!-- OFC / vmPFC Bottom -->
          <path d="M 72 212 L 166 226 L 136 248 C 102 246, 80 232, 72 212 Z" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="2"/>
          <text x="118" y="236" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">OFC / vmPFC (Value)</text>

          <!-- Abstraction Gradient Arrow Bottom -->
          <line x1="316" y1="274" x2="50" y2="274" stroke="var(--accent-indigo)" stroke-width="3"/>
          <polygon points="44,274 56,268 56,280" fill="var(--accent-indigo)"/>
          <text x="184" y="294" text-anchor="middle" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-indigo)">◄── INCREASING ABSTRACTION (Badre Ladder)</text>
        </g>

        <!-- Right Panel: Medial dACC & Closed Executive Loop -->
        <g transform="translate(416, 26)">
          <rect x="0" y="0" width="320" height="126" rx="10" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="2"/>
          <text x="16" y="24" font-size="11.5" font-weight="700" fill="var(--accent-amber)">MEDIAL HUB: dACC (CONFLICT &amp; EVC)</text>
          <text x="16" y="45" font-size="9.8" fill="var(--text-primary)">• Detects competing responses (Stroop clash)</text>
          <text x="16" y="63" font-size="9.8" fill="var(--text-primary)">• Fires ERN error spike within ~80 ms</text>
          <text x="16" y="81" font-size="9.8" fill="var(--text-primary)">• Computes Expected Value of Control:</text>
          <text x="16" y="102" font-size="10" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-indigo)">EVC = Expected Gain − Effort Cost</text>

          <rect x="0" y="142" width="320" height="126" rx="10" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-width="2"/>
          <text x="16" y="166" font-size="11.5" font-weight="700" fill="var(--accent-emerald)">SCIA TRANSLATION (MD WORKSPACE)</text>
          <text x="16" y="187" font-size="9.8" fill="var(--text-primary)">• dlPFC → Gated Low-Dim WM Slots</text>
          <text x="16" y="205" font-size="9.8" fill="var(--text-primary)">• BA10 → Recurrent Latent Depth Loops</text>
          <text x="16" y="223" font-size="9.8" fill="var(--text-primary)">• dACC → Adaptive Compute Halting Gate</text>
          <text x="16" y="241" font-size="9.8" fill="var(--text-primary)">• rIFC → Online Anti-Hallucination Stop Brake</text>
        </g>
      </svg>`
    },
    fig2: {
      num: 'Figure 11.2',
      title: 'Why Nonlinear Mixed Selectivity Solves Arbitrary Rules (2D XOR Failure → 3D Lifting)',
      caption: 'Visual geometry of Rigotti, Fusi & Miller’s discovery: Pure linear Rule + Shape neurons cannot separate an XOR rule with one straight line (Left). Adding conjunctive "Mixed Selectivity" neurons lifts points into 3D so one linear plane slices ANY rule effortlessly (Right)!',
      svg: `
      <svg viewBox="0 0 740 245" width="100%" role="img" aria-label="2D XOR non-separable versus 3D mixed selectivity linear separability">
        <rect x="0" y="0" width="740" height="245" rx="12" fill="var(--bg-surface)"/>

        <!-- Left: 2D Pure Selectivity (FAILS XOR) -->
        <rect x="18" y="18" width="335" height="210" rx="10" fill="var(--soft-rose)" stroke="var(--accent-rose)"/>
        <text x="34" y="42" font-size="11.2" font-weight="700" fill="var(--accent-rose)">A. PURE LINEAR NEURONS (2D): FAILS XOR!</text>
        <line x1="78" y1="184" x2="294" y2="184" stroke="var(--text-primary)" stroke-width="1.6"/>
        <line x1="78" y1="184" x2="78" y2="66" stroke="var(--text-primary)" stroke-width="1.6"/>
        <text x="296" y="198" text-anchor="end" font-size="9.5" font-family="var(--font-mono)" fill="var(--text-secondary)">Shape Axis →</text>
        <text x="68" y="76" text-anchor="end" font-size="9.5" font-family="var(--font-mono)" fill="var(--text-secondary)">Rule ↑</text>

        <!-- 4 XOR corners -->
        <circle cx="122" cy="156" r="10" fill="var(--accent-indigo)"/><text x="122" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">L</text>
        <circle cx="242" cy="156" r="10" fill="var(--accent-amber)"/><text x="242" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">R</text>
        <circle cx="122" cy="92" r="10" fill="var(--accent-amber)"/><text x="122" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">R</text>
        <circle cx="242" cy="92" r="10" fill="var(--accent-indigo)"/><text x="242" y="96" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">L</text>

        <line x1="104" y1="124" x2="262" y2="124" stroke="var(--accent-rose)" stroke-dasharray="5 3" stroke-width="2"/>
        <text x="184" y="214" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--accent-rose)">No single straight line can separate L from R!</text>

        <!-- Right: 3D Mixed Selectivity (SOLVES ANY RULE!) -->
        <rect x="378" y="18" width="344" height="210" rx="10" fill="var(--soft-emerald)" stroke="var(--accent-emerald)"/>
        <text x="394" y="42" font-size="11.2" font-weight="700" fill="var(--accent-emerald)">B. MIXED SELECTIVITY (3D): SOLVES ALL RULES!</text>

        <!-- 3D Axes -->
        <line x1="454" y1="184" x2="660" y2="184" stroke="var(--text-primary)" stroke-width="1.4"/>
        <line x1="454" y1="184" x2="454" y2="68" stroke="var(--accent-emerald)" stroke-width="2"/>
        <line x1="454" y1="184" x2="412" y2="206" stroke="var(--text-primary)" stroke-width="1.4"/>
        <text x="458" y="66" font-size="9" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-emerald)">Conjunctive Axis (Rule × Shape) ↑</text>

        <!-- Separating Plane -->
        <polygon points="416,136 654,114 686,144 448,166" fill="var(--accent-emerald)" opacity="0.22" stroke="var(--accent-emerald)" stroke-width="1.8"/>

        <!-- Lifted L points ABOVE plane -->
        <circle cx="516" cy="94" r="10" fill="var(--accent-indigo)"/><text x="516" y="98" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">L</text>
        <circle cx="614" cy="88" r="10" fill="var(--accent-indigo)"/><text x="614" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">L</text>
        <!-- R points BELOW plane -->
        <circle cx="498" cy="172" r="10" fill="var(--accent-amber)"/><text x="498" y="176" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">R</text>
        <circle cx="604" cy="168" r="10" fill="var(--accent-amber)"/><text x="604" y="172" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">R</text>

        <text x="550" y="214" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--accent-emerald)">One linear readout plane slices ANY rule instantly!</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 12 FIGURES
  // ------------------------------------------------------------------------
  m12: {
    fig1: {
      num: 'Figure 12.1',
      title: 'Split-Brain Contralateral Wiring & Gazzaniga’s "Interpreter" Experiment',
      caption: 'Top-down view (Gazzaniga Ch. 4.4): Because visual fields cross contralaterally and the Corpus Callosum is severed, the Left Hemisphere never sees "SNOW"—yet instantly invents a plausible story explaining why the left hand picked a shovel!',
      svg: `
      <svg viewBox="0 0 760 330" width="100%" role="img" aria-label="Split brain visual field wiring and Gazzaniga Interpreter experiment">
        <rect x="0" y="0" width="760" height="330" rx="12" fill="var(--bg-surface)"/>

        <!-- Top Visual Fields -->
        <rect x="52" y="16" width="184" height="50" rx="8" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2"/>
        <text x="144" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-indigo)">LEFT VISUAL FIELD</text>
        <text x="144" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-primary)">❄️ Image: SNOW SCENE</text>

        <rect x="308" y="16" width="184" height="50" rx="8" fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-width="2"/>
        <text x="400" y="37" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-teal)">RIGHT VISUAL FIELD</text>
        <text x="400" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-primary)">🐔 Image: CHICKEN CLAW</text>

        <!-- Crossed Contralateral Optic Lines -->
        <path d="M 144 66 C 144 120, 396 106, 396 154" fill="none" stroke="var(--accent-indigo)" stroke-width="3"/>
        <path d="M 400 66 C 400 120, 148 106, 148 154" fill="none" stroke="var(--accent-teal)" stroke-width="3"/>
        <circle cx="272" cy="108" r="14" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="272" y="112" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--text-muted)">Cross</text>

        <!-- Left Hemisphere (Verbal / Interpreter) -->
        <rect x="52" y="156" width="194" height="150" rx="18" fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-width="2.4"/>
        <text x="149" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-teal)">LEFT HEMISPHERE</text>
        <text x="149" y="199" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-primary)">Speech + "THE INTERPRETER"</text>
        <text x="149" y="220" text-anchor="middle" font-size="9.3" fill="var(--text-secondary)">Sees ONLY Chicken Claw →</text>
        <text x="149" y="235" text-anchor="middle" font-size="9.3" fill="var(--text-secondary)">Right hand points to 🐔</text>
        <text x="149" y="260" text-anchor="middle" font-size="9.3" font-weight="700" fill="var(--accent-rose)">Never saw Snow! Confabulates:</text>
        <text x="149" y="276" text-anchor="middle" font-size="9.2" font-style="italic" fill="var(--text-primary)">"Shovel cleans chicken shed!"</text>

        <!-- Severed Corpus Callosum -->
        <line x1="272" y1="154" x2="272" y2="306" stroke="var(--accent-rose)" stroke-width="3" stroke-dasharray="6 4"/>
        <rect x="246" y="216" width="52" height="32" rx="6" fill="var(--soft-rose)" stroke="var(--accent-rose)"/>
        <text x="272" y="230" text-anchor="middle" font-size="8.2" font-weight="700" fill="var(--accent-rose)">✂ CUT</text>
        <text x="272" y="241" text-anchor="middle" font-size="7.6" fill="var(--accent-rose)">Callosum</text>

        <!-- Right Hemisphere (Nonverbal Spatial) -->
        <rect x="298" y="156" width="194" height="150" rx="18" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2.4"/>
        <text x="395" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-indigo)">RIGHT HEMISPHERE</text>
        <text x="395" y="199" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--text-primary)">Visuospatial (Nonverbal)</text>
        <text x="395" y="224" text-anchor="middle" font-size="9.3" fill="var(--text-secondary)">Sees ONLY Snow Scene →</text>
        <text x="395" y="242" text-anchor="middle" font-size="9.3" fill="var(--text-primary)">Left hand accurately picks</text>
        <text x="395" y="259" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-indigo)">🧹 SNOW SHOVEL!</text>
        <text x="395" y="282" text-anchor="middle" font-size="9" fill="var(--text-secondary)">Cannot speak to explain why!</text>

        <!-- Right Callout: LLM Parallel -->
        <rect x="516" y="42" width="224" height="248" rx="12" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-width="2"/>
        <text x="532" y="68" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-emerald)">⚡ DIRECT LLM PARALLEL</text>
        <text x="532" y="94" font-size="11" font-weight="700" fill="var(--text-primary)">Unfaithful Chain-of-Thought</text>
        <text x="532" y="116" font-size="9.6" fill="var(--text-secondary)">Just like Gazzaniga’s Interpreter,</text>
        <text x="532" y="132" font-size="9.6" fill="var(--text-secondary)">an LLM’s verbal text stream can</text>
        <text x="532" y="148" font-size="9.6" fill="var(--text-secondary)">confabulate a fluent, plausible</text>
        <text x="532" y="164" font-size="9.6" fill="var(--text-secondary)">explanation while hiding the true</text>
        <text x="532" y="180" font-size="9.6" fill="var(--text-secondary)">internal causal cue or shortcut!</text>
        <text x="532" y="212" font-size="9.6" font-weight="700" fill="var(--accent-emerald)">Takeaway for AI Safety:</text>
        <text x="532" y="230" font-size="9.5" fill="var(--text-primary)">Always inspect internal attribution</text>
        <text x="532" y="246" font-size="9.5" fill="var(--text-primary)">graphs &amp; sparse features—never</text>
        <text x="532" y="262" font-size="9.5" fill="var(--text-primary)">trust verbal self-reports alone!</text>
      </svg>`
    },
    fig2: {
      num: 'Figure 12.2',
      title: 'Menon’s Triple-Network Switch (Salience: DMN ⇄ MD) & Theory of Mind Hub',
      caption: 'Higher human cognition dynamically toggles between focused external reasoning (Multiple Demand) and spontaneous internal simulation (Default Mode Network) via the Salience Network (Anterior Insula + dACC), alongside social rTPJ Theory of Mind.',
      svg: `
      <svg viewBox="0 0 740 245" width="100%" role="img" aria-label="Triple network brain model DMN Salience MD and Theory of Mind">
        <rect x="0" y="0" width="740" height="245" rx="12" fill="var(--bg-surface)"/>

        <!-- Center Top: Salience Network Switch -->
        <rect x="242" y="16" width="256" height="62" rx="10" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2.2"/>
        <text x="370" y="39" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-rose)">SALIENCE NETWORK (Switch)</text>
        <text x="370" y="56" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Anterior Insula + dACC · Toggles MD ⇄ DMN</text>

        <!-- Bottom Left: Multiple Demand -->
        <rect x="24" y="132" width="212" height="94" rx="10" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2"/>
        <text x="130" y="156" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--accent-indigo)">MULTIPLE DEMAND (MD)</text>
        <text x="130" y="174" text-anchor="middle" font-size="9.4" fill="var(--text-primary)">dlPFC + IPS</text>
        <text x="130" y="191" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">External problem solving,</text>
        <text x="130" y="206" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">working memory &amp; math</text>

        <!-- Bottom Center: Default Mode Network -->
        <rect x="264" y="132" width="212" height="94" rx="10" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
        <text x="370" y="156" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--accent-violet)">DEFAULT MODE (DMN)</text>
        <text x="370" y="174" text-anchor="middle" font-size="9.4" fill="var(--text-primary)">mPFC + PCC / Precuneus + MTL</text>
        <text x="370" y="191" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Mental time travel, rest replay,</text>
        <text x="370" y="206" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">counterfactual simulation</text>

        <!-- Bottom Right: Theory of Mind -->
        <rect x="504" y="132" width="212" height="94" rx="10" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="2"/>
        <text x="610" y="156" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--accent-amber)">THEORY OF MIND (ToM)</text>
        <text x="610" y="174" text-anchor="middle" font-size="9.4" fill="var(--text-primary)">rTPJ + dmPFC + STS</text>
        <text x="610" y="191" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Decoupled agent beliefs &amp;</text>
        <text x="610" y="206" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">social intent (Sally–Anne)</text>

        <!-- Switch Connectors -->
        <path d="M 296 78 L 156 130" fill="none" stroke="var(--accent-rose)" stroke-width="2.6"/>
        <path d="M 370 78 L 370 130" fill="none" stroke="var(--accent-rose)" stroke-width="2.6" stroke-dasharray="5 3"/>
        <path d="M 444 78 L 584 130" fill="none" stroke="var(--accent-amber)" stroke-width="2.2" stroke-dasharray="4 3"/>
        <text x="200" y="102" font-size="9.2" font-weight="700" fill="var(--accent-indigo)">Activate External</text>
        <text x="380" y="108" font-size="9.2" font-weight="700" fill="var(--accent-violet)">Anti-Correlated Toggle</text>
      </svg>`
    }
  }
});
