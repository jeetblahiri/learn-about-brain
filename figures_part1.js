// ==========================================================================
// Textbook-Grade Illustrated Figures — Part 1 (Modules 01–06, Figures 1.1–6.2)
// Pure theme-aware vector SVG plates with anatomical contours, labels & legends
// ==========================================================================

window.NEURO_FIGURES = window.NEURO_FIGURES || {};

// Shared reusable lateral brain outline helper (clean, accurate cortical silhouette)
window.BRAIN_LATERAL_PATH =
  'M 95 205 C 72 155, 92 86, 158 58 C 224 30, 324 32, 396 66 C 462 98, 496 148, 486 202 C 478 240, 438 254, 392 246 C 362 242, 332 250, 298 252 C 250 256, 198 258, 162 242 C 122 228, 104 230, 95 205 Z';
window.CEREBELLUM_PATH =
  'M 358 248 C 398 242, 444 254, 444 282 C 444 310, 396 318, 356 300 C 344 288, 346 260, 358 248 Z';
window.BRAINSTEM_PATH =
  'M 296 226 C 316 226, 336 240, 342 266 C 348 288, 344 316, 346 340 L 308 340 C 304 312, 298 286, 288 260 C 284 246, 288 230, 296 226 Z';

Object.assign(window.NEURO_FIGURES, {
  // ------------------------------------------------------------------------
  // MODULE 01 FIGURES
  // ------------------------------------------------------------------------
  m1: {
    fig1: {
      num: 'Figure 1.1',
      title: 'Anatomy of a Cortical Layer 5 Pyramidal Neuron & Chemical Synapse',
      caption: 'Unlike a flat artificial neuron, a cortical pyramidal cell separates top-down apical context (Layer 1) from bottom-up basal evidence, enforces somatic PV shunting inhibition, and conducts all-or-none spikes rapidly down a myelinated axon.',
      svg: `
      <svg viewBox="0 0 760 360" width="100%" role="img" aria-label="Anatomy of a cortical pyramidal neuron and chemical synapse">
        <defs>
          <marker id="arrInd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-indigo)"/></marker>
          <marker id="arrTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-teal)"/></marker>
          <marker id="arrRose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-rose)"/></marker>
        </defs>
        <rect x="0" y="0" width="760" height="360" rx="12" fill="var(--bg-surface)"/>

        <!-- Left Zone: Pyramidal Neuron -->
        <!-- Layer 1 Apical Band -->
        <rect x="18" y="18" width="445" height="72" rx="8" fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-dasharray="4 3" stroke-opacity="0.5"/>
        <text x="30" y="37" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-teal)">LAYER 1 · APICAL TUFT (Top-Down Context &amp; Predictions)</text>

        <!-- Apical dendrite trunk & tuft branches -->
        <g stroke="var(--accent-teal)" stroke-width="2.6" fill="none" stroke-linecap="round">
          <path d="M 185 178 L 185 78"/>
          <path d="M 185 88 C 165 72, 140 62, 115 54"/>
          <path d="M 185 88 C 205 72, 232 62, 258 54"/>
          <path d="M 185 78 C 175 62, 165 52, 152 46"/>
          <path d="M 185 78 C 198 62, 212 52, 224 46"/>
        </g>
        <!-- Apical Ca2+ zone highlight -->
        <circle cx="185" cy="92" r="12" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="1.6"/>
        <text x="204" y="96" font-size="10.5" font-weight="600" font-family="var(--font-sans)" fill="var(--accent-amber)">Ca²⁺ Coincidence Zone</text>

        <!-- Basal Dendrites -->
        <g stroke="var(--accent-indigo)" stroke-width="2.4" fill="none" stroke-linecap="round">
          <path d="M 164 215 C 134 224, 102 238, 72 254"/>
          <path d="M 162 204 C 128 202, 96 206, 66 212"/>
          <path d="M 206 215 C 234 226, 258 240, 280 256"/>
          <path d="M 130 228 L 114 252"/>
          <path d="M 110 205 L 92 184"/>
        </g>
        <!-- Dendritic spines -->
        <g fill="var(--accent-indigo)">
          <circle cx="96" cy="240" r="3"/><circle cx="118" cy="230" r="3"/><circle cx="88" cy="208" r="3"/>
          <circle cx="246" cy="234" r="3"/><circle cx="264" cy="246" r="3"/>
        </g>
        <text x="28" y="276" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-indigo)">BASAL DENDRITES + SPINES</text>
        <text x="28" y="291" font-size="10.5" fill="var(--text-secondary)">Bottom-up sensory evidence (Glutamate)</text>

        <!-- Pyramidal Soma (Triangle-ish body) -->
        <path d="M 185 162 L 214 218 Q 185 228 156 218 Z" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2.6"/>
        <circle cx="185" cy="198" r="9" fill="var(--accent-indigo)" opacity="0.25" stroke="var(--accent-indigo)" stroke-width="1.3"/>
        <text x="185" y="201" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-indigo)">Soma</text>

        <!-- PV Inhibitory Interneuron onto Soma -->
        <circle cx="116" cy="146" r="14" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2"/>
        <text x="116" y="150" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-rose)">PV</text>
        <path d="M 130 152 C 148 160, 156 174, 166 186" fill="none" stroke="var(--accent-rose)" stroke-width="2.2" marker-end="url(#arrRose)"/>
        <text x="24" y="128" font-size="10.5" font-weight="700" fill="var(--accent-rose)">GABA Shunting</text>
        <text x="24" y="142" font-size="9.5" fill="var(--text-secondary)">Enforces 1–5% k-WTA</text>

        <!-- Axon Hillock & Myelinated Axon -->
        <path d="M 206 210 C 232 206, 250 198, 275 198 L 486 198" fill="none" stroke="var(--text-primary)" stroke-width="3"/>
        <circle cx="222" cy="208" r="5" fill="var(--accent-amber)"/>
        <text x="228" y="178" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Axon Hillock</text>
        <text x="228" y="191" font-size="9.5" fill="var(--text-secondary)">Threshold (−55 mV)</text>

        <!-- Myelin Sheaths (3 segments with Nodes of Ranvier) -->
        <rect x="285" y="188" width="48" height="20" rx="9" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="1.8"/>
        <rect x="349" y="188" width="48" height="20" rx="9" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="1.8"/>
        <rect x="413" y="188" width="48" height="20" rx="9" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="1.8"/>

        <!-- Saltatory Conduction Arcs -->
        <path d="M 278 184 Q 309 156 341 184" fill="none" stroke="var(--accent-emerald)" stroke-width="1.7" stroke-dasharray="3 2"/>
        <path d="M 341 184 Q 373 156 405 184" fill="none" stroke="var(--accent-emerald)" stroke-width="1.7" stroke-dasharray="3 2"/>
        <path d="M 405 184 Q 437 156 469 184" fill="none" stroke="var(--accent-emerald)" stroke-width="1.7" stroke-dasharray="3 2"/>
        <text x="315" y="155" font-size="10" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-emerald)">Saltatory Conduction (100 m/s)</text>
        <text x="314" y="226" font-size="10" fill="var(--accent-violet)" font-weight="600">Myelin Sheaths</text>
        <text x="330" y="240" font-size="9.5" fill="var(--text-muted)">↑ Nodes of Ranvier</text>

        <!-- Right Zoom Box: Chemical Synapse -->
        <rect x="492" y="22" width="250" height="318" rx="12" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.6"/>
        <text x="508" y="45" font-size="11" font-weight="700" font-family="var(--font-mono)" fill="var(--text-primary)">ZOOM: CHEMICAL SYNAPSE</text>

        <!-- Presynaptic Bouton -->
        <path d="M 575 64 L 575 96 C 540 108, 534 156, 562 174 L 668 174 C 696 156, 690 108, 655 96 L 655 64" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2.2"/>
        <text x="615" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-indigo)">Presynaptic Terminal</text>

        <!-- Vesicles & Ca2+ -->
        <circle cx="585" cy="125" r="10" fill="var(--bg-surface)" stroke="var(--accent-teal)" stroke-width="1.6"/>
        <circle cx="615" cy="116" r="10" fill="var(--bg-surface)" stroke="var(--accent-teal)" stroke-width="1.6"/>
        <circle cx="642" cy="134" r="10" fill="var(--bg-surface)" stroke="var(--accent-teal)" stroke-width="1.6"/>
        <text x="615" y="156" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Neurotransmitter Vesicles</text>
        <text x="506" y="138" font-size="9.5" font-weight="700" fill="var(--accent-amber)">Ca²⁺ →</text>

        <!-- Synaptic Cleft (20 nm) -->
        <g fill="var(--accent-teal)">
          <circle cx="588" cy="190" r="2.6"/><circle cx="604" cy="196" r="2.6"/><circle cx="620" cy="188" r="2.6"/>
          <circle cx="635" cy="195" r="2.6"/><circle cx="648" cy="189" r="2.6"/>
        </g>
        <text x="615" y="212" text-anchor="middle" font-size="9.5" font-family="var(--font-mono)" fill="var(--text-muted)">Synaptic Cleft (20 nm)</text>

        <!-- Postsynaptic Spine + Receptors -->
        <path d="M 548 228 L 682 228 C 682 276, 658 296, 615 296 C 572 296, 548 276, 548 228 Z" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-width="2.2"/>
        <rect x="572" y="220" width="22" height="16" rx="4" fill="var(--accent-indigo)"/>
        <rect x="606" y="220" width="22" height="16" rx="4" fill="var(--accent-violet)"/>
        <rect x="640" y="220" width="22" height="16" rx="4" fill="var(--accent-amber)"/>
        <text x="583" y="254" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-indigo)">AMPA</text>
        <text x="617" y="254" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-violet)">NMDA</text>
        <text x="651" y="254" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-amber)">GPCR</text>
        <text x="615" y="280" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-emerald)">Postsynaptic Spine (EPSP)</text>
        <text x="615" y="322" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Digital Spike → Chemical → Graded EPSP</text>
      </svg>`
    },
    fig2: {
      num: 'Figure 1.2',
      title: 'The 5 Phases of an Action Potential (Membrane Voltage vs. Time)',
      caption: 'Exact biophysical trajectory (Bear Ch. 4): Crossing −55 mV triggers voltage-gated Na⁺ influx (rising phase to +40 mV), followed by Na⁺ inactivation and K⁺ efflux (falling phase) and a brief refractory undershoot (−80 mV).',
      svg: `
      <svg viewBox="0 0 740 280" width="100%" role="img" aria-label="Action potential voltage waveform graph">
        <rect x="0" y="0" width="740" height="280" rx="12" fill="var(--bg-surface)"/>
        <!-- Plot area -->
        <rect x="78" y="24" width="620" height="206" rx="6" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>

        <!-- Horizontal voltage guides -->
        <line x1="78" y1="48" x2="698" y2="48" stroke="var(--border-strong)" stroke-dasharray="3 4"/>
        <line x1="78" y1="158" x2="698" y2="158" stroke="var(--accent-amber)" stroke-dasharray="6 4" stroke-width="1.5"/>
        <line x1="78" y1="180" x2="698" y2="180" stroke="var(--border-strong)" stroke-dasharray="3 4"/>
        <line x1="78" y1="208" x2="698" y2="208" stroke="var(--border-subtle)" stroke-dasharray="3 4"/>

        <!-- Y Axis Labels -->
        <text x="68" y="52" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="var(--text-secondary)">+40 mV</text>
        <text x="68" y="112" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">0 mV</text>
        <text x="68" y="162" text-anchor="end" font-size="11" font-family="var(--font-mono)" font-weight="700" fill="var(--accent-amber)">−55 mV</text>
        <text x="68" y="184" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="var(--text-secondary)">−65 mV</text>
        <text x="68" y="212" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">−80 mV</text>

        <!-- Action potential curve -->
        <path d="M 86 180 L 185 180 C 215 180, 232 168, 250 158 C 266 130, 286 48, 304 48 C 324 48, 348 152, 378 206 C 402 216, 444 186, 515 180 L 685 180"
              fill="none" stroke="var(--accent-indigo)" stroke-width="3.6" stroke-linecap="round"/>

        <!-- Phase callouts -->
        <circle cx="145" cy="180" r="5" fill="var(--text-secondary)"/>
        <text x="94" y="144" font-size="10.5" font-weight="700" fill="var(--text-primary)">1. Resting (−65 mV)</text>
        <text x="94" y="157" font-size="9.5" fill="var(--text-secondary)">K⁺ leak dominates</text>

        <circle cx="250" cy="158" r="5.5" fill="var(--accent-amber)"/>
        <text x="200" y="120" font-size="10.5" font-weight="700" fill="var(--accent-amber)">2. Threshold (−55 mV)</text>

        <circle cx="282" cy="96" r="5.5" fill="var(--accent-emerald)"/>
        <text x="116" y="76" font-size="11" font-weight="700" fill="var(--accent-emerald)">3. Rising Phase (Depolarization)</text>
        <text x="116" y="90" font-size="9.8" fill="var(--text-secondary)">Voltage-gated Na⁺ floods IN →</text>

        <circle cx="304" cy="48" r="6" fill="var(--accent-rose)"/>
        <text x="322" y="44" font-size="11" font-weight="700" fill="var(--accent-rose)">Peak (+40 mV): Na⁺ Inactivates</text>

        <circle cx="348" cy="136" r="5.5" fill="var(--accent-teal)"/>
        <text x="366" y="114" font-size="11" font-weight="700" fill="var(--accent-teal)">4. Falling Phase (Repolarization)</text>
        <text x="366" y="128" font-size="9.8" fill="var(--text-secondary)">Voltage-gated K⁺ rushes OUT</text>

        <circle cx="395" cy="208" r="5.5" fill="var(--accent-violet)"/>
        <text x="424" y="218" font-size="10.5" font-weight="700" fill="var(--accent-violet)">5. Undershoot / Refractory Period</text>
        <text x="424" y="203" font-size="9.5" fill="var(--text-secondary)">Prevents backward spike travel</text>

        <!-- X Axis -->
        <text x="86" y="252" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">0 ms</text>
        <text x="250" y="252" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">1 ms</text>
        <text x="378" y="252" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">2 ms</text>
        <text x="530" y="252" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">3 ms</text>
        <text x="665" y="252" font-size="11" font-family="var(--font-mono)" fill="var(--text-muted)">4 ms</text>
        <text x="388" y="270" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-secondary)">Time (Milliseconds) — Total Spike Width ≈ 1–2 ms</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 02 FIGURES
  // ------------------------------------------------------------------------
  m2: {
    fig1: {
      num: 'Figure 2.1',
      title: 'Human Cerebral Cortex: The 4 Lobes, Major Sulci, Brodmann Landmarks & Directional Compass',
      caption: 'Left lateral view (Gazzaniga Ch. 2 & Bear Ch. 7). Master the 4 lobes, the Central & Lateral/Sylvian sulci, and the Rostral–Caudal / Dorsal–Ventral compass to read any neuroscience paper effortlessly.',
      svg: `
      <svg viewBox="0 0 760 375" width="100%" role="img" aria-label="Labeled human brain lobes and directional axes">
        <rect x="0" y="0" width="760" height="375" rx="12" fill="var(--bg-surface)"/>

        <!-- Left Lateral Brain with Color-Coded Lobe Zones -->
        <g transform="translate(80, 12)">
          <!-- Frontal Lobe -->
          <path d="M 95 205 C 72 155, 92 86, 158 58 C 198 41, 240 36, 278 44 L 240 176 L 164 208 C 124 218, 102 224, 95 205 Z"
                fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2.2"/>
          <!-- Parietal Lobe -->
          <path d="M 278 44 C 326 44, 376 58, 412 84 L 382 184 L 240 176 Z"
                fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="2.2"/>
          <!-- Occipital Lobe -->
          <path d="M 412 84 C 464 114, 494 156, 486 202 C 478 238, 442 252, 396 246 L 382 184 Z"
                fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2.2"/>
          <!-- Temporal Lobe -->
          <path d="M 164 208 L 240 176 L 382 184 L 396 246 C 350 248, 290 256, 224 254 C 186 250, 166 236, 164 208 Z"
                fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-width="2.2"/>

          <!-- Gyri folds subtle texture -->
          <g fill="none" stroke="var(--text-muted)" stroke-width="1.2" opacity="0.35">
            <path d="M 122 140 Q 160 120 205 135"/>
            <path d="M 135 178 Q 180 162 225 166"/>
            <path d="M 290 88 Q 338 82 376 105"/>
            <path d="M 218 214 Q 285 204 352 214"/>
          </g>

          <!-- Highlighted Sulci -->
          <path d="M 278 44 C 266 90, 252 134, 240 176" fill="none" stroke="var(--text-primary)" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M 164 208 C 216 196, 286 184, 368 182" fill="none" stroke="var(--text-primary)" stroke-width="3.2" stroke-linecap="round"/>

          <!-- Cerebellum & Brainstem -->
          <path d="${window.CEREBELLUM_PATH}" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
          <path d="M 364 270 Q 400 264 436 276 M 360 288 Q 398 282 432 292" fill="none" stroke="var(--accent-violet)" stroke-width="1.2" opacity="0.7"/>
          <path d="${window.BRAINSTEM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2"/>

          <!-- Big Lobe Titles -->
          <text x="172" y="114" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--accent-indigo)">FRONTAL LOBE</text>
          <text x="172" y="130" text-anchor="middle" font-size="10" fill="var(--text-secondary)">PFC (BA46), Motor (BA4)</text>
          <text x="172" y="143" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Broca’s (BA44/45)</text>

          <text x="330" y="118" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-amber)">PARIETAL</text>
          <text x="330" y="134" text-anchor="middle" font-size="10" fill="var(--text-secondary)">3D Space, Touch,</text>
          <text x="330" y="147" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Attention &amp; Math</text>

          <text x="436" y="176" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-rose)">OCCIPITAL</text>
          <text x="436" y="191" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">Vision (V1/BA17)</text>

          <text x="278" y="220" text-anchor="middle" font-size="13" font-weight="700" fill="var(--accent-teal)">TEMPORAL LOBE</text>
          <text x="278" y="235" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Semantics (ATL), Hearing, Deep MTL</text>

          <text x="402" y="286" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-violet)">Cerebellum</text>
          <text x="324" y="322" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-secondary)">Brainstem</text>

          <!-- Sulcus Callouts -->
          <line x1="276" y1="42" x2="296" y2="18" stroke="var(--text-primary)" stroke-width="1.3"/>
          <text x="300" y="21" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--text-primary)">Central Sulcus (Motor | Touch)</text>

          <line x1="176" y1="204" x2="112" y2="278" stroke="var(--text-primary)" stroke-width="1.3"/>
          <text x="4" y="294" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--text-primary)">Lateral (Sylvian) Fissure</text>
          <text x="4" y="308" font-size="9.5" fill="var(--text-secondary)">(Insula sits tucked inside)</text>
        </g>

        <!-- Directional Compass (Top-Left & Right) -->
        <g transform="translate(22, 24)">
          <rect x="0" y="0" width="128" height="122" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
          <text x="64" y="18" text-anchor="middle" font-size="9.5" font-weight="700" font-family="var(--font-mono)" fill="var(--text-muted)">BRAIN COMPASS</text>
          <line x1="64" y1="34" x2="64" y2="96" stroke="var(--accent-indigo)" stroke-width="1.8"/>
          <line x1="26" y1="65" x2="102" y2="65" stroke="var(--accent-indigo)" stroke-width="1.8"/>
          <text x="64" y="31" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-indigo)">DORSAL (Top)</text>
          <text x="64" y="110" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-indigo)">VENTRAL (Bottom)</text>
          <text x="6" y="61" font-size="8.5" font-weight="700" fill="var(--accent-teal)">ROSTRAL</text>
          <text x="6" y="72" font-size="8" fill="var(--text-muted)">(Front)</text>
          <text x="86" y="61" font-size="8.5" font-weight="700" fill="var(--accent-rose)">CAUDAL</text>
          <text x="88" y="72" font-size="8" fill="var(--text-muted)">(Back)</text>
        </g>
      </svg>`
    },
    fig2: {
      num: 'Figure 2.2',
      title: 'The Canonical 6-Layer Neocortical Microcircuit (Vertical Column Slice)',
      caption: 'Virtually the entire 2–4 mm human neocortex repeats this 6-layer vertical template: Thalamic input enters L4 → L2/3 computes feedforward errors upward → L5 integrates apical×basal coincidence → L6 sends ~10:1 top-down predictions back down.',
      svg: `
      <svg viewBox="0 0 760 350" width="100%" role="img" aria-label="Canonical 6-layer neocortical column microcircuit">
        <defs>
          <marker id="upArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-indigo)"/></marker>
          <marker id="dnArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-violet)"/></marker>
          <marker id="inArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-amber)"/></marker>
        </defs>
        <rect x="0" y="0" width="760" height="350" rx="12" fill="var(--bg-surface)"/>

        <!-- 6 Horizontal Cortical Layers -->
        <rect x="30" y="20" width="465" height="44" fill="var(--soft-teal)" stroke="var(--border-subtle)"/>
        <rect x="30" y="64" width="465" height="68" fill="var(--soft-indigo)" stroke="var(--border-subtle)"/>
        <rect x="30" y="132" width="465" height="48" fill="var(--soft-amber)" stroke="var(--border-subtle)"/>
        <rect x="30" y="180" width="465" height="72" fill="var(--soft-emerald)" stroke="var(--border-subtle)"/>
        <rect x="30" y="252" width="465" height="58" fill="var(--soft-violet)" stroke="var(--border-subtle)"/>

        <!-- Layer labels left -->
        <text x="42" y="46" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-teal)">Layer 1 (Molecular)</text>
        <text x="42" y="96" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-indigo)">Layers 2 / 3</text>
        <text x="42" y="111" font-size="9.5" fill="var(--text-secondary)">Superficial Pyramidal</text>
        <text x="42" y="160" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-amber)">Layer 4 (Granular)</text>
        <text x="42" y="214" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-emerald)">Layer 5 (Pyramidal)</text>
        <text x="42" y="229" font-size="9.5" fill="var(--text-secondary)">Two-Compartment Output</text>
        <text x="42" y="284" font-size="11.5" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-violet)">Layer 6 (Feedback)</text>

        <!-- Stylized Neurons inside the column -->
        <!-- L2/3 Pyramidal -->
        <path d="M 270 84 L 284 112 L 256 112 Z" fill="var(--accent-indigo)"/>
        <line x1="270" y1="84" x2="270" y2="34" stroke="var(--accent-indigo)" stroke-width="2"/>
        <!-- L4 Stellate Input Cell -->
        <circle cx="235" cy="156" r="10" fill="var(--accent-amber)"/>
        <!-- L5 Giant Pyramidal reaching ALL the way up to L1! -->
        <path d="M 360 198 L 378 234 L 342 234 Z" fill="var(--accent-emerald)"/>
        <line x1="360" y1="198" x2="360" y2="32" stroke="var(--accent-emerald)" stroke-width="2.6"/>
        <path d="M 360 44 L 336 28 M 360 44 L 384 28" stroke="var(--accent-emerald)" stroke-width="2"/>
        <!-- L6 Pyramidal -->
        <path d="M 432 268 L 444 294 L 420 294 Z" fill="var(--accent-violet)"/>
        <line x1="432" y1="268" x2="432" y2="154" stroke="var(--accent-violet)" stroke-width="1.8"/>

        <!-- Internal Arrows -->
        <!-- Thalamus -> L4 -->
        <path d="M 235 334 L 235 170" fill="none" stroke="var(--accent-amber)" stroke-width="2.8" marker-end="url(#inArr)"/>
        <text x="155" y="336" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Thalamic / Bottom-Up Input ↑</text>

        <!-- L4 -> L2/3 -> Higher Cortex -->
        <path d="M 244 148 L 265 118" fill="none" stroke="var(--accent-indigo)" stroke-width="2.2" marker-end="url(#upArr)"/>
        <path d="M 284 96 L 515 96" fill="none" stroke="var(--accent-indigo)" stroke-width="2.6" marker-end="url(#upArr)"/>

        <!-- Higher Cortex Feedback -> L1 -->
        <path d="M 515 40 L 388 40" fill="none" stroke="var(--accent-violet)" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#dnArr)"/>

        <!-- L5 -> Basal Ganglia / Brainstem -->
        <path d="M 378 218 L 515 218" fill="none" stroke="var(--accent-emerald)" stroke-width="2.6" marker-end="url(#upArr)"/>

        <!-- L6 -> Thalamus Feedback -->
        <path d="M 432 296 L 432 332" fill="none" stroke="var(--accent-violet)" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#dnArr)"/>
        <text x="444" y="336" font-size="10.5" font-weight="700" fill="var(--accent-violet)">Corticothalamic Feedback ↓</text>

        <!-- Right-hand Callout Boxes -->
        <rect x="524" y="20" width="214" height="44" rx="7" fill="var(--bg-subtle)" stroke="var(--accent-violet)"/>
        <text x="534" y="38" font-size="10" font-weight="700" fill="var(--accent-violet)">TOP-DOWN PREDICTIONS</text>
        <text x="534" y="53" font-size="9.5" fill="var(--text-secondary)">From higher cortex (~10:1!)</text>

        <rect x="524" y="74" width="214" height="48" rx="7" fill="var(--bg-subtle)" stroke="var(--accent-indigo)"/>
        <text x="534" y="92" font-size="10" font-weight="700" fill="var(--accent-indigo)">FEEDFORWARD ERRORS →</text>
        <text x="534" y="108" font-size="9.5" fill="var(--text-secondary)">To higher cortical Layer 4</text>

        <rect x="524" y="192" width="214" height="54" rx="7" fill="var(--bg-subtle)" stroke="var(--accent-emerald)"/>
        <text x="534" y="210" font-size="10" font-weight="700" fill="var(--accent-emerald)">SUBCORTICAL OUTPUT →</text>
        <text x="534" y="225" font-size="9.5" fill="var(--text-secondary)">Basal Ganglia, Brainstem, Spine</text>
        <text x="534" y="238" font-size="9" fill="var(--text-muted)">(Missing feedback in Transformers!)</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 03 FIGURES
  // ------------------------------------------------------------------------
  m3: {
    fig1: {
      num: 'Figure 3.1',
      title: 'Single Dissociation (Ambiguous) vs. Double Dissociation (Gold-Standard Causal Proof)',
      caption: 'Adapted from Gazzaniga Box 3.1: A single patient failing Task X could simply mean Task X is harder. Finding a second lesion with the exact opposite pattern proves two independent neural circuits.',
      svg: `
      <svg viewBox="0 0 740 270" width="100%" role="img" aria-label="Single versus double dissociation bar graphs">
        <rect x="0" y="0" width="740" height="270" rx="12" fill="var(--bg-surface)"/>

        <!-- Left Panel: Single Dissociation -->
        <rect x="20" y="20" width="335" height="230" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>
        <text x="36" y="44" font-size="12" font-weight="700" fill="var(--accent-amber)">SINGLE DISSOCIATION (Weak / Ambiguous)</text>
        <text x="36" y="60" font-size="10" fill="var(--text-secondary)">Only Lesion A tested: maybe Grammar is just harder?</text>

        <line x1="65" y1="200" x2="320" y2="200" stroke="var(--border-strong)" stroke-width="1.5"/>
        <rect x="95" y="160" width="52" height="40" rx="4" fill="var(--accent-rose)"/>
        <text x="121" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-rose)">28%</text>
        <text x="121" y="216" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-primary)">Task X (Grammar)</text>

        <rect x="210" y="92" width="52" height="108" rx="4" fill="var(--accent-emerald)"/>
        <text x="236" y="86" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">94%</text>
        <text x="236" y="216" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-primary)">Task Y (Logic)</text>
        <text x="186" y="238" text-anchor="middle" font-size="9.5" font-family="var(--font-mono)" fill="var(--text-muted)">Patient / Virtual Ablation A</text>

        <!-- Right Panel: Double Dissociation -->
        <rect x="380" y="20" width="340" height="230" rx="10" fill="var(--soft-emerald)" stroke="var(--accent-emerald)"/>
        <text x="396" y="44" font-size="12" font-weight="700" fill="var(--accent-emerald)">DOUBLE DISSOCIATION (Causal Proof!)</text>
        <text x="396" y="60" font-size="10" fill="var(--text-secondary)">Crossed deficits rule out global task difficulty!</text>

        <line x1="420" y1="200" x2="695" y2="200" stroke="var(--border-strong)" stroke-width="1.5"/>
        <!-- Lesion A pair -->
        <rect x="440" y="160" width="36" height="40" rx="4" fill="var(--accent-indigo)"/>
        <rect x="482" y="94" width="36" height="106" rx="4" fill="var(--accent-teal)"/>
        <text x="479" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-primary)">Lesion A</text>
        <text x="458" y="154" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-indigo)">X</text>
        <text x="500" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-teal)">Y</text>

        <!-- Lesion B pair (Exact Opposite!) -->
        <rect x="576" y="94" width="36" height="106" rx="4" fill="var(--accent-indigo)"/>
        <rect x="618" y="162" width="36" height="38" rx="4" fill="var(--accent-teal)"/>
        <text x="615" y="216" text-anchor="middle" font-size="10" font-weight="700" fill="var(--text-primary)">Lesion B</text>
        <text x="594" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-indigo)">X</text>
        <text x="636" y="156" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-teal)">Y</text>

        <!-- Crossing X lines -->
        <line x1="478" y1="128" x2="594" y2="128" stroke="var(--accent-emerald)" stroke-dasharray="4 3" stroke-width="1.5"/>
        <text x="550" y="238" text-anchor="middle" font-size="9.5" font-family="var(--font-mono)" fill="var(--accent-emerald)">■ Task X (Grammar)   ■ Task Y (Logic)</text>
      </svg>`
    },
    fig2: {
      num: 'Figure 3.2',
      title: 'The Dual Microscope: Neuroscience Spatial–Temporal Trade-off vs. White-Box LLM Tools',
      caption: 'Biological tools face an inescapable trade-off between millimeter spatial precision (fMRI) and millisecond timing (EEG/MEG)—whereas LLM mechanistic interpretability sits in the top-left corner with exact single-feature, single-token causal access.',
      svg: `
      <svg viewBox="0 0 740 300" width="100%" role="img" aria-label="Spatial versus temporal resolution diagram">
        <rect x="0" y="0" width="740" height="300" rx="12" fill="var(--bg-surface)"/>
        <rect x="86" y="24" width="624" height="222" rx="8" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>

        <!-- Axes Labels -->
        <text x="398" y="274" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-secondary)">TEMPORAL RESOLUTION: Milliseconds (Left) ──────────► Seconds / Days (Right)</text>
        <text x="24" y="140" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--text-secondary)" transform="rotate(-90 24 140)">SPATIAL: µm (Top) ◄──► cm (Bot)</text>

        <!-- LLM White-box Zone -->
        <rect x="98" y="34" width="236" height="62" rx="8" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-dasharray="5 3" stroke-width="1.8"/>
        <text x="110" y="54" font-size="10.5" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-emerald)">LLM WHITE-BOX SWEET SPOT</text>
        <text x="110" y="70" font-size="9.8" fill="var(--text-primary)">SAEs, Transcoders, Attribution Graphs</text>
        <text x="110" y="84" font-size="9.5" fill="var(--text-secondary)">+ Reversible Patching (1 feature × 1 token!)</text>

        <!-- Method Bubbles -->
        <rect x="112" y="108" width="142" height="32" rx="16" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="1.6"/>
        <text x="183" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-indigo)">Single-Unit (10 µm / 1 ms)</text>

        <rect x="172" y="152" width="138" height="32" rx="16" fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-width="1.6"/>
        <text x="241" y="172" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-teal)">ECoG / iEEG (2 mm / 1 ms)</text>

        <rect x="118" y="198" width="166" height="32" rx="16" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="1.6"/>
        <text x="201" y="218" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">EEG / ERPs &amp; MEG (2 cm / 1 ms)</text>

        <rect x="348" y="168" width="132" height="32" rx="16" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="1.6"/>
        <text x="414" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-violet)">TMS (Causal ~10 ms)</text>

        <rect x="492" y="114" width="160" height="36" rx="18" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="1.6"/>
        <text x="572" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-rose)">fMRI BOLD (2 mm / 4–6 s)</text>

        <rect x="520" y="192" width="164" height="36" rx="18" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.6"/>
        <text x="602" y="214" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text-primary)">Lesions (Causal / Permanent)</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 04 FIGURES
  // ------------------------------------------------------------------------
  m4: {
    fig1: {
      num: 'Figure 4.1',
      title: 'The Dual Visual Streams: Dorsal ("Where / How") vs. Ventral ("What") Pathways',
      caption: 'Visual signals travel Retina → LGN (Thalamus) → V1, then split into two independent streams proved by Patient D.F. vs. Optic Ataxia: Ventral (object identity) and Dorsal (3D space & motor interaction), modulated by top-down feedback.',
      svg: `
      <svg viewBox="0 0 760 355" width="100%" role="img" aria-label="Dorsal and ventral visual pathways in the human brain">
        <defs>
          <marker id="dorsArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-indigo)"/></marker>
          <marker id="ventArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-teal)"/></marker>
          <marker id="fbArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-rose)"/></marker>
        </defs>
        <rect x="0" y="0" width="760" height="355" rx="12" fill="var(--bg-surface)"/>

        <!-- Brain Silhouette shifted right so Eye sits cleanly on left -->
        <g transform="translate(115, 10)">
          <path d="${window.BRAIN_LATERAL_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2.2"/>
          <path d="${window.CEREBELLUM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
          <path d="${window.BRAINSTEM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>

          <!-- Eye & Retina on left -->
          <circle cx="48" cy="192" r="22" fill="var(--bg-surface)" stroke="var(--accent-amber)" stroke-width="2.4"/>
          <circle cx="34" cy="192" r="8" fill="var(--accent-indigo)"/>
          <text x="48" y="230" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Retina</text>

          <!-- Optic Tract -> LGN -> V1 -->
          <path d="M 70 192 L 265 186 L 444 196" fill="none" stroke="var(--accent-amber)" stroke-width="2.6" stroke-dasharray="5 3"/>
          <ellipse cx="272" cy="186" rx="18" ry="12" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="2"/>
          <text x="272" y="190" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-amber)">LGN</text>

          <!-- V1 Hub -->
          <circle cx="452" cy="196" r="18" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2.4"/>
          <text x="452" y="200" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-rose)">V1</text>

          <!-- DORSAL STREAM ("Where / How") -->
          <path d="M 446 176 C 436 128, 392 94, 326 92" fill="none" stroke="var(--accent-indigo)" stroke-width="4.5" marker-end="url(#dorsArr)"/>
          <circle cx="410" cy="126" r="11" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="1.8"/>
          <text x="410" y="130" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-indigo)">MT</text>
          <rect x="242" y="72" width="76" height="34" rx="8" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2"/>
          <text x="280" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-indigo)">Parietal (PPC)</text>
          <text x="280" y="100" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">3D Action</text>

          <!-- VENTRAL STREAM ("What") -->
          <path d="M 436 208 C 392 226, 336 232, 260 226" fill="none" stroke="var(--accent-teal)" stroke-width="4.5" marker-end="url(#ventArr)"/>
          <circle cx="372" cy="224" r="11" fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-width="1.8"/>
          <text x="372" y="228" text-anchor="middle" font-size="8.5" font-weight="700" fill="var(--accent-teal)">V4</text>
          <rect x="176" y="208" width="78" height="34" rx="8" fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-width="2"/>
          <text x="215" y="224" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-teal)">IT / FFA</text>
          <text x="215" y="236" text-anchor="middle" font-size="8.5" fill="var(--text-secondary)">Identity</text>

          <!-- Top-down PFC feedback -->
          <path d="M 164 114 C 245 140, 345 162, 432 184" fill="none" stroke="var(--accent-rose)" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#fbArr)"/>
          <text x="155" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-rose)">PFC Top-Down Feedback</text>
        </g>

        <!-- Explanatory Legend Cards -->
        <rect x="20" y="22" width="166" height="90" rx="8" fill="var(--soft-indigo)" stroke="var(--accent-indigo)"/>
        <text x="30" y="42" font-size="10.5" font-weight="700" fill="var(--accent-indigo)">DORSAL ("WHERE/HOW")</text>
        <text x="30" y="58" font-size="9.5" fill="var(--text-primary)">• 3D space &amp; motion</text>
        <text x="30" y="73" font-size="9.5" fill="var(--text-primary)">• Guides grasping</text>
        <text x="30" y="88" font-size="9.2" fill="var(--text-secondary)">• Lesion → Optic Ataxia</text>
        <text x="30" y="102" font-size="9.2" font-weight="700" fill="var(--accent-rose)">• VLMs: WEAK here</text>

        <rect x="20" y="246" width="166" height="90" rx="8" fill="var(--soft-teal)" stroke="var(--accent-teal)"/>
        <text x="30" y="266" font-size="10.5" font-weight="700" fill="var(--accent-teal)">VENTRAL ("WHAT")</text>
        <text x="30" y="282" font-size="9.5" fill="var(--text-primary)">• Object &amp; face identity</text>
        <text x="30" y="297" font-size="9.5" fill="var(--text-primary)">• Viewpoint invariant</text>
        <text x="30" y="312" font-size="9.2" fill="var(--text-secondary)">• Lesion → Patient D.F.</text>
        <text x="30" y="326" font-size="9.2" font-weight="700" fill="var(--accent-emerald)">• VLMs: STRONG here</text>
      </svg>`
    },
    fig2: {
      num: 'Figure 4.2',
      title: 'Hierarchical Feature Composition: Center-Surround → V1 Edges → Sparse Ensemble Coding',
      caption: 'Visual cortex compresses uniform flat brightness in the retina, builds shift-invariant edge detectors in V1, and represents whole objects in IT via fault-tolerant sparse ensembles (not fragile single grandmother cells).',
      svg: `
      <svg viewBox="0 0 740 220" width="100%" role="img" aria-label="Retinal center surround to V1 edges to sparse ensemble coding">
        <rect x="0" y="0" width="740" height="220" rx="12" fill="var(--bg-surface)"/>

        <!-- Stage 1: Center-Surround -->
        <rect x="18" y="20" width="198" height="180" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>
        <text x="117" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-amber)">1. Retina / LGN</text>
        <circle cx="117" cy="108" r="42" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2"/>
        <circle cx="117" cy="108" r="19" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-width="2"/>
        <text x="117" y="113" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-emerald)">+ON</text>
        <text x="117" y="81" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-rose)">−OFF</text>
        <text x="117" y="170" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">Subtracts uniform light;</text>
        <text x="117" y="184" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">sends contrast edges only</text>

        <text x="234" y="114" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-muted)">→</text>

        <!-- Stage 2: V1 Simple -> Complex -->
        <rect x="252" y="20" width="212" height="180" rx="10" fill="var(--bg-subtle)" stroke="var(--border-subtle)"/>
        <text x="358" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-indigo)">2. V1 Simple → Complex</text>
        <rect x="274" y="64" width="64" height="64" rx="8" fill="var(--bg-surface)" stroke="var(--border-strong)"/>
        <line x1="286" y1="116" x2="326" y2="76" stroke="var(--accent-indigo)" stroke-width="5" stroke-linecap="round"/>
        <text x="306" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--text-primary)">Exact spot</text>

        <rect x="378" y="64" width="64" height="64" rx="8" fill="var(--bg-surface)" stroke="var(--accent-indigo)" stroke-width="1.6"/>
        <line x1="386" y1="106" x2="416" y2="76" stroke="var(--accent-indigo)" stroke-width="3.5" opacity="0.45"/>
        <line x1="394" y1="114" x2="424" y2="84" stroke="var(--accent-indigo)" stroke-width="4.5"/>
        <line x1="402" y1="120" x2="432" y2="90" stroke="var(--accent-indigo)" stroke-width="3.5" opacity="0.45"/>
        <text x="410" y="144" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--accent-indigo)">Shift invariant!</text>
        <text x="358" y="176" text-anchor="middle" font-size="9.8" fill="var(--text-secondary)">Pools shifted edges → invariance</text>

        <text x="482" y="114" text-anchor="middle" font-size="18" font-weight="700" fill="var(--text-muted)">→</text>

        <!-- Stage 3: IT Sparse Ensemble -->
        <rect x="500" y="20" width="222" height="180" rx="10" fill="var(--soft-emerald)" stroke="var(--accent-emerald)"/>
        <text x="611" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-emerald)">3. IT Sparse Ensemble</text>
        <!-- Small 4x3 neuron grid with 3 active -->
        <g transform="translate(534, 62)">
          ${[0,1,2,3,4,5,6,7,8,9,10,11].map(i => {
            const cx = (i % 4) * 42 + 16;
            const cy = Math.floor(i / 4) * 30 + 14;
            const on = (i === 1 || i === 6 || i === 9);
            return `<circle cx="${cx}" cy="${cy}" r="10" fill="${on ? 'var(--accent-emerald)' : 'var(--bg-surface)'}" stroke="var(--accent-emerald)" stroke-width="1.6"/>`;
          }).join('')}
        </g>
        <text x="611" y="168" text-anchor="middle" font-size="9.8" font-weight="600" fill="var(--text-primary)">"Coffee Mug" = {N2, N7, N10}</text>
        <text x="611" y="184" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Combinatorial, robust &amp; sparse</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 05 FIGURES
  // ------------------------------------------------------------------------
  m5: {
    fig1: {
      num: 'Figure 5.1',
      title: 'Dorsal (Voluntary Focus) vs. Ventral (Salience Circuit-Breaker) Attention Networks',
      caption: 'Corbetta & Shulman model (Gazzaniga Ch. 7.5): Bilateral Dorsal hubs (FEF + IPS) direct goal-based focus, while the right-lateralized Ventral network (rTPJ + VFC) acts as an automatic circuit-breaker, coordinated via the Pulvinar Thalamus.',
      svg: `
      <svg viewBox="0 0 760 350" width="100%" role="img" aria-label="Dorsal and ventral attention networks in human brain">
        <rect x="0" y="0" width="760" height="350" rx="12" fill="var(--bg-surface)"/>
        <g transform="translate(30, 8)">
          <path d="${window.BRAIN_LATERAL_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="2.2"/>
          <path d="${window.CEREBELLUM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
          <path d="${window.BRAINSTEM_PATH}" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>

          <!-- Dorsal Network: FEF <-> IPS -->
          <path d="M 215 92 Q 280 68 352 96" fill="none" stroke="var(--accent-indigo)" stroke-width="4"/>
          <circle cx="215" cy="92" r="18" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2.5"/>
          <text x="215" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-indigo)">FEF</text>
          <circle cx="352" cy="96" r="18" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2.5"/>
          <text x="352" y="100" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-indigo)">IPS</text>

          <!-- Ventral Network: VFC <-> rTPJ -->
          <path d="M 190 176 Q 275 180 358 178" fill="none" stroke="var(--accent-rose)" stroke-width="4" stroke-dasharray="6 3"/>
          <circle cx="190" cy="176" r="18" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2.5"/>
          <text x="190" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-rose)">VFC</text>
          <circle cx="358" cy="178" r="20" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2.5"/>
          <text x="358" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-rose)">rTPJ</text>

          <!-- Circuit breaker arrow rTPJ -> IPS -->
          <path d="M 356 156 L 354 118" fill="none" stroke="var(--accent-amber)" stroke-width="3"/>
          <text x="396" y="142" font-size="9.5" font-weight="700" fill="var(--accent-amber)">Interrupt!</text>

          <!-- Pulvinar Thalamus -->
          <ellipse cx="292" cy="154" rx="28" ry="15" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
          <text x="292" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-violet)">Pulvinar</text>
          <line x1="292" y1="139" x2="292" y2="85" stroke="var(--accent-violet)" stroke-width="1.6" stroke-dasharray="3 2"/>
          <line x1="316" y1="162" x2="424" y2="202" stroke="var(--accent-violet)" stroke-width="1.6" stroke-dasharray="3 2"/>
          <circle cx="436" cy="204" r="14" fill="var(--soft-teal)" stroke="var(--accent-teal)" stroke-width="2"/>
          <text x="436" y="208" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-teal)">V4</text>
        </g>

        <!-- Right Legend Panel -->
        <g transform="translate(534, 24)">
          <rect x="0" y="0" width="206" height="92" rx="9" fill="var(--soft-indigo)" stroke="var(--accent-indigo)"/>
          <text x="12" y="22" font-size="10.5" font-weight="700" fill="var(--accent-indigo)">DORSAL NETWORK (Bilateral)</text>
          <text x="12" y="39" font-size="9.6" fill="var(--text-primary)">FEF (Frontal Eye Fields) + IPS</text>
          <text x="12" y="55" font-size="9.5" fill="var(--text-secondary)">Voluntary, top-down goal focus.</text>
          <text x="12" y="70" font-size="9.5" fill="var(--text-secondary)">Sends gain bias down to V4/IT.</text>

          <rect x="0" y="106" width="206" height="96" rx="9" fill="var(--soft-rose)" stroke="var(--accent-rose)"/>
          <text x="12" y="128" font-size="10.5" font-weight="700" fill="var(--accent-rose)">VENTRAL NETWORK (Right)</text>
          <text x="12" y="145" font-size="9.6" fill="var(--text-primary)">rTPJ + Ventral Frontal (VFC)</text>
          <text x="12" y="161" font-size="9.5" fill="var(--text-secondary)">"Circuit-breaker" for unexpected</text>
          <text x="12" y="176" font-size="9.5" fill="var(--text-secondary)">salience; snaps Dorsal focus!</text>

          <rect x="0" y="216" width="206" height="92" rx="9" fill="var(--soft-violet)" stroke="var(--accent-violet)"/>
          <text x="12" y="238" font-size="10.5" font-weight="700" fill="var(--accent-violet)">PULVINAR THALAMUS</text>
          <text x="12" y="255" font-size="9.5" fill="var(--text-secondary)">Synchronizes gamma rhythms</text>
          <text x="12" y="270" font-size="9.5" fill="var(--text-secondary)">between active lobes &amp; silences</text>
          <text x="12" y="285" font-size="9.5" fill="var(--text-secondary)">clutter with alpha inhibition.</text>
        </g>
      </svg>`
    },
    fig2: {
      num: 'Figure 5.2',
      title: 'Biased Competition in Area V4 (Receptive Field Shrinking) vs. Transformer Softmax',
      caption: 'Left (Moran & Desimone, Bear Ch. 21): Attending to the preferred red bar actively shrinks the V4 receptive field, excluding the green distractor. Right: Transformer softmax must distribute attention across every token in its passive KV-cache.',
      svg: `
      <svg viewBox="0 0 740 235" width="100%" role="img" aria-label="Biased competition in V4 versus Transformer softmax">
        <rect x="0" y="0" width="740" height="235" rx="12" fill="var(--bg-surface)"/>

        <!-- Left: Biological V4 Receptive Field -->
        <rect x="20" y="18" width="335" height="198" rx="10" fill="var(--soft-emerald)" stroke="var(--accent-emerald)"/>
        <text x="36" y="42" font-size="11.5" font-weight="700" fill="var(--accent-emerald)">HUMAN AREA V4: BIASED COMPETITION</text>

        <!-- Full RF dashed -->
        <ellipse cx="185" cy="122" rx="110" ry="62" fill="none" stroke="var(--text-muted)" stroke-dasharray="5 4" stroke-width="1.6"/>
        <text x="185" y="72" text-anchor="middle" font-size="9.2" fill="var(--text-muted)">Unattended V4 Receptive Field</text>

        <!-- Shrunk RF around target -->
        <ellipse cx="136" cy="126" rx="46" ry="38" fill="var(--bg-surface)" stroke="var(--accent-emerald)" stroke-width="2.4"/>
        <rect x="116" y="118" width="40" height="14" rx="3" fill="var(--accent-rose)"/>
        <text x="136" y="156" text-anchor="middle" font-size="9" font-weight="700" fill="var(--accent-emerald)">Attended Target</text>

        <!-- Suppressed Distractor -->
        <rect x="218" y="118" width="40" height="14" rx="3" fill="var(--accent-teal)" opacity="0.3"/>
        <line x1="214" y1="112" x2="262" y2="138" stroke="var(--accent-rose)" stroke-width="2"/>
        <text x="238" y="154" text-anchor="middle" font-size="9" fill="var(--text-muted)">Suppressed!</text>

        <text x="185" y="202" text-anchor="middle" font-size="10" font-weight="600" fill="var(--text-primary)">Active GABA inhibition deletes clutter early!</text>

        <!-- Right: Transformer Softmax KV-Cache -->
        <rect x="380" y="18" width="340" height="198" rx="10" fill="var(--bg-subtle)" stroke="var(--border-strong)"/>
        <text x="396" y="42" font-size="11.5" font-weight="700" fill="var(--accent-amber)">TRANSFORMER SELF-ATTENTION (KV-CACHE)</text>

        <!-- Softmax bars -->
        ${[
          { l: 'Noise 1', h: 28, c: 'var(--text-muted)' },
          { l: 'Noise 2', h: 24, c: 'var(--text-muted)' },
          { l: 'Target', h: 68, c: 'var(--accent-indigo)' },
          { l: 'Noise 3', h: 26, c: 'var(--text-muted)' },
          { l: 'Noise 4', h: 30, c: 'var(--text-muted)' },
          { l: 'Inject!', h: 42, c: 'var(--accent-rose)' }
        ].map((b, i) => `
          <rect x="${404 + i * 50}" y="${164 - b.h}" width="34" height="${b.h}" rx="4" fill="${b.c}" opacity="${b.l === 'Target' || b.l === 'Inject!' ? 0.9 : 0.45}"/>
          <text x="${421 + i * 50}" y="179" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">${b.l}</text>
        `).join('')}
        <line x1="396" y1="164" x2="704" y2="164" stroke="var(--border-strong)"/>
        <text x="550" y="202" text-anchor="middle" font-size="10" fill="var(--text-secondary)">Every distractor stays in O(N²) softmax &amp; dilutes signal!</text>
      </svg>`
    }
  },

  // ------------------------------------------------------------------------
  // MODULE 06 FIGURES
  // ------------------------------------------------------------------------
  m6: {
    fig1: {
      num: 'Figure 6.1',
      title: 'The Basal Ganglia Gatekeeper: Direct ("Go"), Indirect ("NoGo") & Hyperdirect ("Stop") Loops',
      caption: 'Green arrows (+) = Excitatory Glutamate; Red arrows (−) = Inhibitory GABA. Count the red arrows: Direct has TWO inhibitions (double negative = releases Thalamus = GO!); Indirect has THREE (extra brake = NoGo!).',
      svg: `
      <svg viewBox="0 0 760 355" width="100%" role="img" aria-label="Basal ganglia direct indirect and hyperdirect circuit diagram">
        <defs>
          <marker id="excArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-emerald)"/></marker>
          <marker id="inhArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-rose)"/></marker>
          <marker id="daArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 z" fill="var(--accent-violet)"/></marker>
        </defs>
        <rect x="0" y="0" width="760" height="355" rx="12" fill="var(--bg-surface)"/>

        <!-- Cortex Top -->
        <rect x="190" y="16" width="380" height="44" rx="10" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2.2"/>
        <text x="380" y="36" text-anchor="middle" font-size="12" font-weight="700" fill="var(--accent-indigo)">CEREBRAL CORTEX (PFC Rules / Motor Plans)</text>
        <text x="380" y="51" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Proposes competing candidate actions &amp; working memory updates</text>

        <!-- Striatum (D1 & D2) -->
        <rect x="52" y="106" width="142" height="52" rx="9" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-width="2"/>
        <text x="123" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-emerald)">Striatum (D1)</text>
        <text x="123" y="144" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">DIRECT "GO"</text>

        <rect x="242" y="106" width="142" height="52" rx="9" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2"/>
        <text x="313" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-rose)">Striatum (D2)</text>
        <text x="313" y="144" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">INDIRECT "NoGo"</text>

        <!-- GPe & STN -->
        <rect x="242" y="196" width="108" height="40" rx="8" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.8"/>
        <text x="296" y="220" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text-primary)">GPe</text>

        <rect x="400" y="196" width="128" height="44" rx="8" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="2"/>
        <text x="464" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-amber)">STN (Stop!)</text>
        <text x="464" y="230" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">Hyperdirect Brake</text>

        <!-- GPi Output Brake -->
        <rect x="195" y="278" width="210" height="48" rx="10" fill="var(--soft-rose)" stroke="var(--accent-rose)" stroke-width="2.4"/>
        <text x="300" y="299" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-rose)">GPi / SNr (Tonic Brake)</text>
        <text x="300" y="314" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Holds Thalamus inhibited at rest</text>

        <!-- Thalamus -->
        <rect x="572" y="226" width="154" height="58" rx="10" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2.2"/>
        <text x="649" y="252" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-violet)">THALAMUS</text>
        <text x="649" y="268" text-anchor="middle" font-size="9.5" fill="var(--text-secondary)">Releases winning plan ↑</text>

        <!-- SNc Dopamine -->
        <rect x="28" y="200" width="124" height="46" rx="8" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
        <text x="90" y="220" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-violet)">SNc Dopamine</text>
        <text x="90" y="234" text-anchor="middle" font-size="8.8" fill="var(--text-secondary)">+D1 Go / −D2 NoGo</text>

        <!-- Wiring Arrows -->
        <!-- Cortex -> D1, D2, STN (+) -->
        <path d="M 260 60 L 145 104" fill="none" stroke="var(--accent-emerald)" stroke-width="2.4" marker-end="url(#excArr)"/>
        <path d="M 340 60 L 315 104" fill="none" stroke="var(--accent-emerald)" stroke-width="2.4" marker-end="url(#excArr)"/>
        <path d="M 464 60 L 464 192" fill="none" stroke="var(--accent-emerald)" stroke-width="2.6" stroke-dasharray="5 3" marker-end="url(#excArr)"/>
        <text x="472" y="128" font-size="9.5" font-weight="700" fill="var(--accent-amber)">Hyperdirect</text>
        <text x="472" y="140" font-size="9" fill="var(--text-secondary)">Fast Stop (+)</text>

        <!-- Direct: D1 -| GPi (-) -->
        <path d="M 164 158 C 178 214, 194 252, 224 276" fill="none" stroke="var(--accent-rose)" stroke-width="2.8" marker-end="url(#inhArr)"/>
        <text x="150" y="274" font-size="9.5" font-weight="700" fill="var(--accent-rose)">− (GABA)</text>

        <!-- Indirect: D2 -| GPe -| STN -> GPi -->
        <path d="M 300 158 L 296 192" fill="none" stroke="var(--accent-rose)" stroke-width="2.4" marker-end="url(#inhArr)"/>
        <path d="M 350 216 L 396 216" fill="none" stroke="var(--accent-rose)" stroke-width="2.4" marker-end="url(#inhArr)"/>
        <path d="M 442 240 L 386 276" fill="none" stroke="var(--accent-emerald)" stroke-width="2.4" marker-end="url(#excArr)"/>

        <!-- GPi -| Thalamus -> Cortex -->
        <path d="M 405 300 C 482 300, 524 274, 568 262" fill="none" stroke="var(--accent-rose)" stroke-width="3" marker-end="url(#inhArr)"/>
        <text x="466" y="314" font-size="9.5" font-weight="700" fill="var(--accent-rose)">Tonic Inhibition (−)</text>

        <path d="M 649 226 C 649 124, 622 46, 574 38" fill="none" stroke="var(--accent-emerald)" stroke-width="3.2" marker-end="url(#excArr)"/>
        <text x="656" y="128" font-size="10" font-weight="700" fill="var(--accent-emerald)">Excite (+)</text>

        <!-- SNc DA modulation -->
        <path d="M 90 200 L 106 160" fill="none" stroke="var(--accent-violet)" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#daArr)"/>
        <path d="M 134 200 L 252 158" fill="none" stroke="var(--accent-violet)" stroke-width="1.8" stroke-dasharray="3 2" marker-end="url(#daArr)"/>

        <!-- Legend -->
        <text x="24" y="344" font-size="9.8" font-family="var(--font-mono)" fill="var(--text-secondary)">Parkinson’s: ↓ SNc DA → Brake Stuck (Hypokinesia)  |  Huntington’s: ↓ D2 NoGo → Brake Broken (Hyperkinesia)</text>
      </svg>`
    },
    fig2: {
      num: 'Figure 6.2',
      title: 'Cerebellar Forward Internal Model & 250:1 Granule-Cell Sparse Expansion',
      caption: 'Holding >50% of all brain neurons, the Cerebellum expands motor/cognitive commands 250× into an ultra-sparse Granule Cell layer so Purkinje cells predict expected outcomes and recalibrate instantly via Climbing Fiber error signals.',
      svg: `
      <svg viewBox="0 0 740 220" width="100%" role="img" aria-label="Cerebellar sparse expansion and forward internal model">
        <rect x="0" y="0" width="740" height="220" rx="12" fill="var(--bg-surface)"/>

        <rect x="20" y="54" width="136" height="72" rx="9" fill="var(--soft-indigo)" stroke="var(--accent-indigo)" stroke-width="2"/>
        <text x="88" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-indigo)">Efference Copy</text>
        <text x="88" y="96" text-anchor="middle" font-size="9.3" fill="var(--text-secondary)">Planned motor or</text>
        <text x="88" y="109" text-anchor="middle" font-size="9.3" fill="var(--text-secondary)">cognitive command</text>

        <text x="174" y="95" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text-muted)">→</text>

        <!-- 250x Sparse Granule Expansion -->
        <rect x="192" y="24" width="184" height="132" rx="10" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-width="2"/>
        <text x="284" y="45" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-emerald)">Granule Layer (250× Sparse!)</text>
        <g transform="translate(208, 56)">
          ${Array.from({length: 24}, (_, i) => {
            const x = (i % 8) * 20 + 8;
            const y = Math.floor(i / 8) * 20 + 10;
            const on = (i === 2 || i === 13 || i === 19);
            return `<circle cx="${x}" cy="${y}" r="5.5" fill="${on ? 'var(--accent-emerald)' : 'var(--bg-surface)'}" stroke="var(--accent-emerald)" stroke-width="1.2"/>`;
          }).join('')}
        </g>
        <text x="284" y="138" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">~50 Billion cells (~1% active)</text>
        <text x="284" y="150" text-anchor="middle" font-size="9" fill="var(--text-muted)">Makes patterns linearly separable</text>

        <text x="394" y="95" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text-muted)">→</text>

        <!-- Purkinje Forward Predictor -->
        <rect x="412" y="46" width="144" height="88" rx="10" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="2"/>
        <text x="484" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-violet)">Purkinje Cell</text>
        <text x="484" y="88" text-anchor="middle" font-size="9.5" fill="var(--text-primary)">Forward Predictor</text>
        <text x="484" y="104" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Predicts exact outcome</text>
        <text x="484" y="117" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">milliseconds ahead</text>

        <text x="574" y="95" text-anchor="middle" font-size="16" font-weight="700" fill="var(--text-muted)">→</text>

        <!-- Comparator -->
        <rect x="592" y="54" width="128" height="72" rx="9" fill="var(--soft-amber)" stroke="var(--accent-amber)" stroke-width="2"/>
        <text x="656" y="80" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-amber)">Error Check</text>
        <text x="656" y="96" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Predicted vs.</text>
        <text x="656" y="110" text-anchor="middle" font-size="9.2" fill="var(--text-secondary)">Actual Reality</text>

        <!-- Climbing Fiber Error Feedback -->
        <path d="M 656 126 L 656 190 L 484 190 L 484 140" fill="none" stroke="var(--accent-rose)" stroke-width="2.4" stroke-dasharray="5 3"/>
        <text x="570" y="182" text-anchor="middle" font-size="10" font-weight="700" fill="var(--accent-rose)">Climbing Fiber Error → Purkinje LTD Recalibration</text>
      </svg>`
    }
  }
});
