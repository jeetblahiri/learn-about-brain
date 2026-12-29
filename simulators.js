// ==========================================================================
// Interactive Neuroscience × LLM Simulators (4 Scientific Labs)
// Zero dependencies — pure SVG + responsive DOM controls
// ==========================================================================

window.NEURO_SIMULATORS = {
  renderLab(container, activeLab) {
    if (activeLab === 'dendrite') this.renderDendriteLab(container);
    else if (activeLab === 'microscope') this.renderMicroscopeLab(container);
    else if (activeLab === 'neuromod') this.renderNeuromodLab(container);
    else if (activeLab === 'cls') this.renderCLSLab(container);
  },

  // ------------------------------------------------------------------------
  // LAB 1: Two-Compartment Dendritic Coincidence & k-WTA Sparsity Lab
  // ------------------------------------------------------------------------
  renderDendriteLab(container) {
    container.innerHTML = `
      <div class="lab-panel">
        <div class="eyebrow">Lab 01 · Bear Ch. 5 &amp; SCIA Organ 1</div>
        <h2 class="section-heading">Two-Compartment Dendritic Coincidence &amp; Cortical Sparsity</h2>
        <p class="lead">Adjust basal bottom-up evidence, apical top-down contextual prediction, and PV shunting inhibition. Observe how a cortical L5 pyramidal neuron acts as a contextual coincidence gate—and how k-WTA lateral inhibition maintains 1–5% sparse population coding.</p>

        <div class="lab-grid">
          <div class="lab-controls">
            <div class="control-group">
              <div class="control-label"><span>Basal Input (Bottom-Up Evidence)</span><span class="val" id="valBasal">0.65</span></div>
              <input type="range" id="slBasal" min="0" max="1" step="0.05" value="0.65" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Apical Input (Top-Down Context)</span><span class="val" id="valApical">0.70</span></div>
              <input type="range" id="slApical" min="0" max="1" step="0.05" value="0.70" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>PV Shunting Inhibition (GABA)</span><span class="val" id="valInhib">0.35</span></div>
              <input type="range" id="slInhib" min="0" max="1" step="0.05" value="0.35" />
            </div>
            <div class="control-group">
              <div class="control-label"><span>Population Sparsity Target (k-WTA)</span><span class="val" id="valSparsity">4%</span></div>
              <input type="range" id="slSparsity" min="1" max="100" step="1" value="4" />
            </div>
            <div class="concept-box" style="margin-top:1rem">
              <h4>Preset Experiments</h4>
              <div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.55rem">
                <button class="btn btn-secondary btn-sm" id="preCoinc">Coincidence Burst</button>
                <button class="btn btn-secondary btn-sm" id="preNoContext">No Top-Down Context</button>
                <button class="btn btn-secondary btn-sm" id="preShunt">PV Shunt Veto</button>
                <button class="btn btn-secondary btn-sm" id="preDense">Dense Transformer (100%)</button>
              </div>
            </div>
          </div>

          <div class="sim-stage">
            <svg id="dendriteSvg" viewBox="0 0 640 240" width="100%" aria-label="Membrane voltage and spike train plot"></svg>
            <div id="popGridWrap" style="margin-top:0.9rem">
              <div style="display:flex;justify-content:space-between;font-size:0.78rem;font-family:var(--font-mono);color:var(--text-muted);margin-bottom:0.35rem">
                <span>CORTICAL COLUMN POPULATION (100 MICRO-COLUMNS)</span>
                <span id="popStatusLabel">4 / 100 active (Sparse Monosemantic Regime)</span>
              </div>
              <div id="popGrid" style="display:grid;grid-template-columns:repeat(25,1fr);gap:3px"></div>
            </div>
            <div class="sim-readout-row" id="dendriteReadouts"></div>
          </div>
        </div>
      </div>
    `;

    const slBasal = container.querySelector('#slBasal');
    const slApical = container.querySelector('#slApical');
    const slInhib = container.querySelector('#slInhib');
    const slSparsity = container.querySelector('#slSparsity');

    const update = () => {
      const b = parseFloat(slBasal.value);
      const a = parseFloat(slApical.value);
      const inh = parseFloat(slInhib.value);
      const sp = parseInt(slSparsity.value, 10);

      container.querySelector('#valBasal').textContent = b.toFixed(2);
      container.querySelector('#valApical').textContent = a.toFixed(2);
      container.querySelector('#valInhib').textContent = inh.toFixed(2);
      container.querySelector('#valSparsity').textContent = sp + '%';

      // Two-compartment Larkum coincidence equation + divisive shunting inhibition
      const coincidence = b * (1 + 1.35 * a);
      const effectiveDrive = coincidence / (1 + 1.9 * inh);
      const threshold = 0.62;
      const spikes = effectiveDrive > threshold ? Math.min(8, Math.floor((effectiveDrive - threshold) * 14) + 1) : 0;
      const vPeak = Math.min(35, Math.round(-65 + effectiveDrive * 95));

      // Draw membrane voltage trace
      const pts = [];
      const W = 640, H = 220;
      const baseY = 175, threshY = 132, peakY = 30;
      for (let i = 0; i <= 120; i++) {
        const t = i / 120;
        const x = 44 + t * (W - 60);
        let y = baseY;
        if (t > 0.14 && t < 0.86) {
          const depol = Math.min(55, effectiveDrive * 68);
          y = baseY - depol;
          if (spikes > 0) {
            const phase = (t - 0.16) / 0.68;
            const slot = phase * spikes;
            const frac = slot - Math.floor(slot);
            if (frac > 0.15 && frac < 0.34) {
              y = peakY + (1 - Math.sin(((frac - 0.15) / 0.19) * Math.PI)) * 90;
            } else if (frac >= 0.34 && frac < 0.5) {
              y = baseY + 12; // afterhyperpolarization
            }
          }
        }
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }

      const strokeCol = spikes >= 4 ? 'var(--accent-indigo)' : spikes > 0 ? 'var(--accent-teal)' : 'var(--text-muted)';
      container.querySelector('#dendriteSvg').innerHTML = `
        <rect x="44" y="16" width="${W - 60}" height="186" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
        <line x1="44" y1="${threshY}" x2="${W - 16}" y2="${threshY}" stroke="var(--accent-amber)" stroke-dasharray="5 4" stroke-width="1.3"/>
        <text x="52" y="${threshY - 6}" font-size="11" font-family="var(--font-mono)" fill="var(--accent-amber)">Firing Threshold (−55 mV)</text>
        <line x1="44" y1="${baseY}" x2="${W - 16}" y2="${baseY}" stroke="var(--border-strong)" stroke-dasharray="2 3" stroke-width="1"/>
        <text x="8" y="${peakY + 8}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">+35mV</text>
        <text x="8" y="${baseY + 4}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">−65mV</text>
        <polyline fill="none" stroke="${strokeCol}" stroke-width="2.4" stroke-linejoin="round" points="${pts.join(' ')}" />
        <text x="52" y="34" font-size="11.5" font-family="var(--font-mono)" font-weight="600" fill="${strokeCol}">
          ${spikes >= 4 ? 'BURST FIRE (Apical × Basal Coincidence!)' : spikes > 0 ? 'Single / Moderate Spiking' : 'Subthreshold (Silenced by Shunting / Lack of Context)'}
        </text>
        <text x="44" y="218" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">0 ms</text>
        <text x="${W - 54}" y="218" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">100 ms</text>
      `;

      // Render 100-column population sparsity grid
      const grid = container.querySelector('#popGrid');
      const activeIndices = new Set();
      // Deterministic spread for clean visualization
      for (let k = 0; k < sp; k++) {
        activeIndices.add((k * 17 + 5) % 100);
      }
      grid.innerHTML = Array.from({ length: 100 }, (_, idx) => {
        const on = activeIndices.has(idx);
        const bg = on ? (sp <= 8 ? 'var(--accent-emerald)' : sp <= 25 ? 'var(--accent-amber)' : 'var(--accent-rose)') : 'var(--bg-surface)';
        return `<div style="height:12px;border-radius:3px;border:1px solid var(--border-subtle);background:${bg}"></div>`;
      }).join('');

      const regime = sp <= 6
        ? 'Cortical Sparse Regime (~20W, Monosemantic)'
        : sp <= 25
        ? 'Coarse MoE Regime (Moderate Interference)'
        : 'Dense Transformer Regime (Polysemantic Superposition)';
      container.querySelector('#popStatusLabel').textContent = `${sp} / 100 active · ${regime}`;

      const flopSavings = (100 / Math.max(1, sp)).toFixed(1) + '×';
      container.querySelector('#dendriteReadouts').innerHTML = `
        <div class="sim-metric"><div class="k">Net Dendritic Drive</div><div class="v">${effectiveDrive.toFixed(2)}</div></div>
        <div class="sim-metric"><div class="k">Output Spikes</div><div class="v">${spikes} / 100ms</div></div>
        <div class="sim-metric"><div class="k">Peak Potential</div><div class="v">${spikes > 0 ? '+35 mV' : vPeak + ' mV'}</div></div>
        <div class="sim-metric"><div class="k">Active FLOP Reduction</div><div class="v" style="color:var(--accent-emerald)">${flopSavings}</div></div>
      `;
    };

    [slBasal, slApical, slInhib, slSparsity].forEach(el => el.addEventListener('input', update));
    container.querySelector('#preCoinc').onclick = () => { slBasal.value = 0.75; slApical.value = 0.90; slInhib.value = 0.20; slSparsity.value = 3; update(); };
    container.querySelector('#preNoContext').onclick = () => { slBasal.value = 0.60; slApical.value = 0.05; slInhib.value = 0.30; slSparsity.value = 4; update(); };
    container.querySelector('#preShunt').onclick = () => { slBasal.value = 0.85; slApical.value = 0.80; slInhib.value = 0.95; slSparsity.value = 2; update(); };
    container.querySelector('#preDense').onclick = () => { slBasal.value = 0.70; slApical.value = 0.00; slInhib.value = 0.00; slSparsity.value = 100; update(); };
    update();
  },

  // ------------------------------------------------------------------------
  // LAB 2: The Dual Microscope (Brain Methods ↔ LLM Interpretability)
  // ------------------------------------------------------------------------
  renderMicroscopeLab(container) {
    const methods = [
      { id: 'single', name: 'Single-Unit / Neuropixels', x: 18, y: 84, color: 'var(--accent-indigo)', spatial: '~0.01 mm (1 neuron)', temporal: '~1 ms', causal: 'Observational', llm: 'Sparse Autoencoders (SAEs) & Cross-Layer Transcoders (CLTs)', insight: 'Uncovers individual monosemantic features hidden inside polysemantic neural populations.' },
      { id: 'ecog', name: 'Intracranial ECoG / iEEG', x: 35, y: 76, color: 'var(--accent-teal)', spatial: '~1–3 mm', temporal: '~1–5 ms', causal: 'Observational + Direct Stim', llm: 'Token-by-Token Residual Stream Trajectory & Tuned Lens', insight: 'Gold standard for tracking fast predictive speech/language computations in real time.' },
      { id: 'meg', name: 'MEG / Scalp EEG (ERPs)', x: 64, y: 78, color: 'var(--accent-amber)', spatial: '~10–30 mm', temporal: '~1–10 ms', causal: 'Observational', llm: 'Layer-wise Surprisal / Entropy & N400-P600 Timing Probes', insight: 'Captures millisecond oscillatory synchrony and semantic (N400) vs. syntactic (P600) prediction errors.' },
      { id: 'fmri', name: 'fMRI (BOLD)', x: 38, y: 30, color: 'var(--accent-rose)', spatial: '~1–3 mm', temporal: '~2–6 seconds', causal: 'Correlational (Level 1)', llm: 'Linear Encoding Models (Brain-Score), RSA & CKA', insight: 'Maps whole-brain semantic topography (Huth/Gallant), but slow hemodynamic lag cannot prove causal necessity alone.' },
      { id: 'tms', name: 'TMS (Virtual Lesion)', x: 52, y: 54, color: 'var(--accent-violet)', spatial: '~10–15 mm', temporal: '~10–100 ms', causal: 'CAUSAL Perturbation', llm: 'Activation Patching & Directional Subspace Ablation', insight: 'Reversibly disrupts a localized circuit during task execution to establish causal double dissociations (Level 3).' },
      { id: 'lesion', name: 'Neuropsychology / Lesions', x: 72, y: 18, color: 'var(--accent-emerald)', spatial: '~10–50 mm (focal)', temporal: 'Permanent', causal: 'CAUSAL Necessity', llm: 'Permanent Head/Layer/Circuit Knockout & Causal Scrubbing', insight: 'Historically founded cognitive neuroscience (Broca, H.M., D.F.) by revealing which systems are strictly necessary.' },
      { id: 'dti', name: 'Connectomics / DTI', x: 46, y: 16, color: 'var(--accent-indigo)', spatial: '~1–2 mm tracts', temporal: 'Structural', causal: 'Structural Wiring', llm: 'Cross-Layer Attribution Graphs & Path Patching', insight: 'Maps the exact wiring pathways connecting distant functional modules across the whole system.' }
    ];

    container.innerHTML = `
      <div class="lab-panel">
        <div class="eyebrow">Lab 02 · Gazzaniga Ch. 3 &amp; The Dual Microscope</div>
        <h2 class="section-heading">Spatial vs. Temporal Resolution: Brain Tools ↔ LLM Interpretability</h2>
        <p class="lead">Click any method on the plot to compare its biological trade-offs against its exact mechanistic interpretability counterpart in LLMs. Toggle the overlay to see the LLM white-box advantage.</p>

        <div style="margin-bottom:1rem;display:flex;gap:0.6rem;flex-wrap:wrap">
          <button class="btn btn-primary btn-sm" id="toggleLLMOverlay">Show LLM White-Box Overlay</button>
        </div>

        <div class="lab-grid" style="grid-template-columns:1.2fr 1fr">
          <div class="sim-stage">
            <svg id="microscopeSvg" viewBox="0 0 560 320" width="100%"></svg>
          </div>
          <div id="microscopeDetail" class="concept-box" style="background:var(--bg-surface);padding:1.3rem"></div>
        </div>
      </div>
    `;

    let selectedId = 'tms';
    let showOverlay = false;

    const render = () => {
      const svg = container.querySelector('#microscopeSvg');
      const W = 560, H = 320;
      const plotL = 62, plotR = W - 24, plotT = 24, plotB = H - 46;

      let nodesHtml = methods.map(m => {
        const cx = plotL + (m.x / 100) * (plotR - plotL);
        const cy = plotB - (m.y / 100) * (plotB - plotT);
        const isSel = m.id === selectedId;
        return `
          <g class="brain-hotspot" data-mid="${m.id}" style="cursor:pointer">
            ${isSel ? `<circle cx="${cx}" cy="${cy}" r="18" fill="${m.color}" opacity="0.2"/>` : ''}
            <circle cx="${cx}" cy="${cy}" r="${isSel ? 9 : 7}" fill="${m.color}" stroke="var(--bg-surface)" stroke-width="2"/>
            <text x="${cx + 12}" y="${cy + 4}" font-size="11" font-family="var(--font-sans)" font-weight="${isSel ? 700 : 500}" fill="var(--text-primary)">${m.name}</text>
          </g>
        `;
      }).join('');

      const llmZone = showOverlay ? `
        <rect x="${plotL + 6}" y="${plotT + 6}" width="215" height="62" rx="10" fill="var(--soft-emerald)" stroke="var(--accent-emerald)" stroke-dasharray="4 3" stroke-width="1.6"/>
        <text x="${plotL + 16}" y="${plotT + 26}" font-size="11.5" font-family="var(--font-mono)" font-weight="700" fill="var(--accent-emerald)">LLM WHITE-BOX REGIME</text>
        <text x="${plotL + 16}" y="${plotT + 44}" font-size="10.5" font-family="var(--font-sans)" fill="var(--text-primary)">Single-feature + single-token + exact</text>
        <text x="${plotL + 16}" y="${plotT + 58}" font-size="10.5" font-family="var(--font-sans)" fill="var(--text-primary)">reversible causal patching simultaneously!</text>
      ` : '';

      svg.innerHTML = `
        <rect x="${plotL}" y="${plotT}" width="${plotR - plotL}" height="${plotB - plotT}" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
        <line x1="${plotL}" y1="${(plotT + plotB) / 2}" x2="${plotR}" y2="${(plotT + plotB) / 2}" stroke="var(--border-subtle)" stroke-dasharray="3 3"/>
        <line x1="${(plotL + plotR) / 2}" y1="${plotT}" x2="${(plotL + plotR) / 2}" y2="${plotB}" stroke="var(--border-subtle)" stroke-dasharray="3 3"/>
        ${llmZone}
        ${nodesHtml}
        <text x="${plotL}" y="${H - 14}" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">← Fine Spatial (Neuron / µm)</text>
        <text x="${plotR - 165}" y="${H - 14}" font-size="10.5" font-family="var(--font-mono)" fill="var(--text-muted)">Coarse Whole-Brain (cm) →</text>
        <text x="16" y="${plotT + 14}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">Fast</text>
        <text x="14" y="${plotT + 26}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">(ms)</text>
        <text x="14" y="${plotB - 14}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">Slow</text>
        <text x="10" y="${plotB - 2}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">(sec+)</text>
      `;

      svg.querySelectorAll('[data-mid]').forEach(el => {
        el.addEventListener('click', () => {
          selectedId = el.getAttribute('data-mid');
          render();
        });
      });

      const cur = methods.find(m => m.id === selectedId);
      container.querySelector('#microscopeDetail').innerHTML = `
        <div class="eyebrow" style="margin-bottom:0.3rem">${cur.causal}</div>
        <h3 style="font-family:var(--font-serif);font-size:1.6rem;margin:0 0 0.7rem;font-weight:400">${cur.name}</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.6rem;margin-bottom:1rem">
          <div class="sim-metric"><div class="k">Spatial Scale</div><div class="v" style="font-size:0.95rem">${cur.spatial}</div></div>
          <div class="sim-metric"><div class="k">Temporal Scale</div><div class="v" style="font-size:0.95rem">${cur.temporal}</div></div>
        </div>
        <div class="llm-bridge-box" style="margin:0.8rem 0">
          <div class="llm-bridge-title">LLM Mechanistic Equivalent</div>
          <div style="font-weight:600;font-size:0.93rem;margin-bottom:0.35rem">${cur.llm}</div>
          <div style="font-size:0.86rem;color:var(--text-secondary)">${cur.insight}</div>
        </div>
      `;
    };

    const btn = container.querySelector('#toggleLLMOverlay');
    btn.addEventListener('click', () => {
      showOverlay = !showOverlay;
      btn.textContent = showOverlay ? 'Hide LLM White-Box Overlay' : 'Show LLM White-Box Overlay';
      render();
    });
    render();
  },

  // ------------------------------------------------------------------------
  // LAB 3: Neuromodulator & Prediction-Error Lab (DA / NE / ACh)
  // ------------------------------------------------------------------------
  renderNeuromodLab(container) {
    const scenarios = {
      unexpected_reward: {
        title: 'Unpredicted Reward (+RPE)',
        desc: 'An unexpected reward arrives with no prior predictive cue. VTA Dopamine spikes sharply (+RPE), reinforcing the preceding action/thought via Basal Ganglia Go pathways.',
        da: [0.35, 0.35, 0.36, 0.35, 0.92, 0.84, 0.42, 0.35, 0.35],
        ne: [0.30, 0.30, 0.30, 0.32, 0.62, 0.45, 0.32, 0.30, 0.30],
        ach:[0.40, 0.40, 0.42, 0.42, 0.55, 0.50, 0.42, 0.40, 0.40],
        lr: 'HIGH (Reinforce)', wm: 'Consolidate Winning Trace', depth: 'Normal (1–2 loops)',
        marker: { idx: 4, label: 'Unexpected Reward!' }
      },
      predicted_reward: {
        title: 'Cue-Predicted Reward (Schultz Shift)',
        desc: 'After learning that Cue → Reward, the Dopamine burst shifts BACKWARD to the Cue! When the fully expected reward actually arrives, RPE = 0 so DA remains flat.',
        da: [0.35, 0.88, 0.42, 0.35, 0.35, 0.35, 0.35, 0.35, 0.35],
        ne: [0.30, 0.48, 0.32, 0.30, 0.28, 0.28, 0.28, 0.28, 0.28],
        ach:[0.40, 0.50, 0.42, 0.38, 0.35, 0.35, 0.35, 0.35, 0.35],
        lr: 'LOW (Already Predicted)', wm: 'Maintain Active Goal', depth: 'Fast Habit Bypass (1 step)',
        marker: { idx: 1, label: 'Cue (+RPE) → Expected Reward (0 RPE)' }
      },
      omitted_reward: {
        title: 'Omitted Expected Reward (−RPE)',
        desc: 'The cue promised reward, but nothing arrived. VTA Dopamine dips sharply BELOW baseline (−RPE), strengthening Basal Ganglia NoGo suppression and triggering error correction.',
        da: [0.35, 0.82, 0.40, 0.35, 0.06, 0.12, 0.30, 0.35, 0.35],
        ne: [0.30, 0.42, 0.30, 0.32, 0.70, 0.58, 0.38, 0.32, 0.30],
        ach:[0.40, 0.45, 0.40, 0.42, 0.65, 0.58, 0.45, 0.42, 0.40],
        lr: 'HIGH (Unlearn / Revise)', wm: 'Trigger dACC Conflict Re-eval', depth: 'Deep MD Re-planning (6 loops)',
        marker: { idx: 4, label: 'Expected Reward Omitted (−RPE Dip)' }
      },
      changepoint: {
        title: 'World Changepoint (LC-NE Reset)',
        desc: 'Sustained rule shift! Locus Coeruleus Norepinephrine (LC-NE) surges—flushing stale working-memory priors, widening exploration, and spiking hippocampal write-rate.',
        da: [0.35, 0.35, 0.35, 0.28, 0.25, 0.45, 0.68, 0.50, 0.38],
        ne: [0.28, 0.28, 0.32, 0.94, 0.96, 0.82, 0.55, 0.40, 0.32],
        ach:[0.40, 0.40, 0.45, 0.82, 0.86, 0.72, 0.52, 0.44, 0.40],
        lr: 'MAXIMAL (Fast Adaptation)', wm: 'FLUSH STALE SLOTS & RE-ENCODE', depth: 'Max Recurrent MD Depth (8 loops)',
        marker: { idx: 3, label: 'Regime Changepoint (LC-NE Surge)' }
      },
      oddball: {
        title: 'Random Oddball Outlier (Surprise ≠ Learning)',
        desc: 'An isolated bizarre outlier occurs in an otherwise stable environment. Surface surprise is high, yet precision-weighted ACh/cortical gating suppresses belief corruption—protecting stable knowledge!',
        da: [0.35, 0.35, 0.35, 0.35, 0.34, 0.35, 0.35, 0.35, 0.35],
        ne: [0.30, 0.30, 0.30, 0.30, 0.48, 0.31, 0.30, 0.30, 0.30],
        ach:[0.40, 0.40, 0.40, 0.42, 0.88, 0.48, 0.40, 0.40, 0.40],
        lr: 'SUPPRESSED (Ignore Noise)', wm: 'PROTECT EXISTING PRIOR', depth: 'Verify & Dismiss (2 loops)',
        marker: { idx: 4, label: 'Isolated Oddball (Filtered Out)' }
      }
    };

    container.innerHTML = `
      <div class="lab-panel">
        <div class="eyebrow">Lab 03 · Bear Ch. 15 &amp; SCIA Organ 5</div>
        <h2 class="section-heading">Neuromodulatory Dynamics: Dopamine, Norepinephrine &amp; Acetylcholine</h2>
        <p class="lead">Select an environmental event below to see how the brain’s diffuse modulatory systems dynamically regulate learning rate, working memory gating, and compute depth—and why <em>surprise ≠ learning</em>.</p>

        <div class="filter-pills" id="neuroScenarioBtns">
          ${Object.entries(scenarios).map(([k, s], i) => `<button class="filter-pill ${i === 0 ? 'active' : ''}" data-sc="${k}">${s.title}</button>`).join('')}
        </div>

        <div class="sim-stage">
          <p id="neuroDesc" style="margin:0 0 1rem;font-size:0.93rem;color:var(--text-primary)"></p>
          <svg id="neuroSvg" viewBox="0 0 680 230" width="100%"></svg>
          <div style="display:flex;gap:1.2rem;flex-wrap:wrap;font-size:0.78rem;font-family:var(--font-mono);margin-top:0.5rem">
            <span style="color:var(--accent-indigo)">● VTA Dopamine (RPE)</span>
            <span style="color:var(--accent-rose)">● LC Norepinephrine (Changepoint / Reset)</span>
            <span style="color:var(--accent-teal)">● Basal Forebrain ACh (Precision / Oddball Filter)</span>
          </div>
          <div class="sim-readout-row" id="neuroReadouts"></div>
        </div>
      </div>
    `;

    const draw = (key) => {
      const sc = scenarios[key];
      container.querySelector('#neuroDesc').textContent = sc.desc;

      const W = 680, H = 220, L = 42, R = W - 20, T = 26, B = H - 30;
      const toPts = arr => arr.map((v, i) => {
        const x = L + (i / (arr.length - 1)) * (R - L);
        const y = B - v * (B - T);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(' ');

      const mx = L + (sc.marker.idx / 8) * (R - L);
      container.querySelector('#neuroSvg').innerHTML = `
        <rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" rx="8" fill="var(--bg-surface)" stroke="var(--border-subtle)"/>
        <line x1="${L}" y1="${B - 0.35 * (B - T)}" x2="${R}" y2="${B - 0.35 * (B - T)}" stroke="var(--border-strong)" stroke-dasharray="3 3"/>
        <line x1="${mx}" y1="${T}" x2="${mx}" y2="${B}" stroke="var(--accent-amber)" stroke-dasharray="4 3" stroke-width="1.5"/>
        <text x="${Math.min(mx + 6, R - 230)}" y="${T + 14}" font-size="11" font-family="var(--font-mono)" font-weight="600" fill="var(--accent-amber)">${sc.marker.label}</text>
        <polyline fill="none" stroke="var(--accent-teal)" stroke-width="2.3" points="${toPts(sc.ach)}"/>
        <polyline fill="none" stroke="var(--accent-rose)" stroke-width="2.5" points="${toPts(sc.ne)}"/>
        <polyline fill="none" stroke="var(--accent-indigo)" stroke-width="2.8" points="${toPts(sc.da)}"/>
        <text x="6" y="${T + 8}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">High</text>
        <text x="6" y="${B}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">Low</text>
        <text x="${L}" y="${H - 8}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">t = 0 (Pre-Event)</text>
        <text x="${R - 95}" y="${H - 8}" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">t = +8 (Post-Event)</text>
      `;

      container.querySelector('#neuroReadouts').innerHTML = `
        <div class="sim-metric"><div class="k">Plasticity / Learning Rate</div><div class="v" style="font-size:0.95rem">${sc.lr}</div></div>
        <div class="sim-metric"><div class="k">PFC Working Memory Action</div><div class="v" style="font-size:0.95rem">${sc.wm}</div></div>
        <div class="sim-metric"><div class="k">Adaptive MD Compute Depth</div><div class="v" style="font-size:0.95rem;color:var(--accent-emerald)">${sc.depth}</div></div>
      `;
    };

    container.querySelectorAll('#neuroScenarioBtns button').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('#neuroScenarioBtns button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        draw(btn.getAttribute('data-sc'));
      });
    });
    draw('unexpected_reward');
  },

  // ------------------------------------------------------------------------
  // LAB 4: Hippocampal–Neocortical CLS Sleep Consolidation Simulator
  // ------------------------------------------------------------------------
  renderCLSLab(container) {
    const stages = [
      {
        step: 'Stage 1: Awake One-Shot Experience',
        bio: 'A brand-new fact or episode arrives ("Project Orion launches from Sector 7"). The Dentate Gyrus projects it into an ultra-sparse (2% active) orthogonal hippocampal index in CA3—storing it instantly with ZERO modification to slow neocortical semantic weights.',
        llmProblem: 'A standard dense LLM either stuffs the fact temporarily into its KV-cache (forgotten once cleared) OR runs direct gradient fine-tuning on its dense weights—immediately beginning to overwrite older overlapping representations.',
        clsOld: 98, clsNew: 94, denseOld: 98, denseNew: 42
      },
      {
        step: 'Stage 2: High-Similarity Interference Stress Test',
        bio: 'Ten similar new episodes arrive ("Project Orion Sector 8", "Project Orpheus Sector 7"...). Because Dentate Gyrus pattern separation keeps sparse hippocampal indices nearly orthogonal, episodic interference stays minimal.',
        llmProblem: 'Continued direct fine-tuning on a single dense Transformer triggers severe Catastrophic Forgetting: updating shared MLP directions to memorize new episodes destroys older capabilities.',
        clsOld: 97, clsNew: 91, denseOld: 54, denseNew: 86
      },
      {
        step: 'Stage 3: Offline Non-REM Sleep Generative Replay',
        bio: 'During quiet rest/sleep, hippocampal sharp-wave ripples replay compressed episodic traces interleaved with synthetic neocortical semantic priors—gently nudging slow sparse cortical columns without storing raw historical training data.',
        llmProblem: 'Standard LLMs have NO sleep/consolidation phase and no generative replay loop—forcing engineers into hugely expensive full retraining from scratch to safely integrate new world knowledge.',
        clsOld: 96, clsNew: 93, denseOld: 31, denseNew: 89
      },
      {
        step: 'Stage 4: Consolidated Semantic Mastery & Free Capacity',
        bio: 'Recurring relational structure is now smoothly integrated into slow neocortical weights (generalizing to novel queries!). Consolidated episodic traces decay from the hippocampus, freeing fast-weight capacity for tomorrow’s experiences.',
        llmProblem: 'Result: CLS achieves lifelong continual learning (>95% old retention + >92% new generalization) with bounded memory, whereas single-timescale dense updates collapse on prior knowledge.',
        clsOld: 96, clsNew: 95, denseOld: 24, denseNew: 90
      }
    ];

    container.innerHTML = `
      <div class="lab-panel">
        <div class="eyebrow">Lab 04 · Bear Ch. 19, 24 &amp; Gazzaniga Ch. 9 (CLS Theory)</div>
        <h2 class="section-heading">Complementary Learning Systems: Solving Catastrophic Forgetting</h2>
        <p class="lead">Step through the 4 stages of biological memory consolidation and compare retention of Prior Knowledge vs. New Episodic Learning in a <strong>CLS Sparse Architecture</strong> vs. a <strong>Single-Timescale Dense LLM</strong>.</p>

        <div class="filter-pills" id="clsStageBtns">
          ${stages.map((s, i) => `<button class="filter-pill ${i === 0 ? 'active' : ''}" data-idx="${i}">Stage ${i + 1}</button>`).join('')}
        </div>

        <div class="sim-stage">
          <h3 id="clsStageTitle" style="font-family:var(--font-serif);font-size:1.55rem;margin:0 0 0.8rem;font-weight:400"></h3>
          <div class="llm-bridge-grid" style="margin-bottom:1.2rem">
            <div class="bridge-col" style="border-left:3px solid var(--accent-emerald)">
              <strong style="color:var(--accent-emerald)">Biological &amp; SCIA CLS (Hippocampus + Sleep Replay)</strong>
              <span id="clsBioText"></span>
            </div>
            <div class="bridge-col" style="border-left:3px solid var(--accent-rose)">
              <strong style="color:var(--accent-rose)">Standard Dense LLM (Single-Timescale Fine-Tuning)</strong>
              <span id="clsDenseText"></span>
            </div>
          </div>

          <div id="clsBars" style="display:grid;grid-template-columns:1fr 1fr;gap:1.1rem"></div>
        </div>
      </div>
    `;

    const barHtml = (label, pct, col) => `
      <div style="margin-bottom:0.65rem">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;font-family:var(--font-mono);margin-bottom:0.25rem">
          <span>${label}</span><strong>${pct}%</strong>
        </div>
        <div style="height:10px;background:var(--bg-subtle);border-radius:999px;overflow:hidden">
          <div style="width:${pct}%;height:100%;background:${col};transition:width 0.35s ease;border-radius:999px"></div>
        </div>
      </div>
    `;

    const drawStage = (idx) => {
      const s = stages[idx];
      container.querySelector('#clsStageTitle').textContent = s.step;
      container.querySelector('#clsBioText').textContent = s.bio;
      container.querySelector('#clsDenseText').textContent = s.llmProblem;

      container.querySelector('#clsBars').innerHTML = `
        <div class="concept-box" style="background:var(--bg-surface)">
          <h4 style="color:var(--accent-emerald)">Dual-Speed CLS (Hippocampus + Neocortex)</h4>
          ${barHtml('Prior Knowledge Retention', s.clsOld, 'var(--accent-emerald)')}
          ${barHtml('New Episode Recall & Generalization', s.clsNew, 'var(--accent-teal)')}
        </div>
        <div class="concept-box" style="background:var(--bg-surface)">
          <h4 style="color:var(--accent-rose)">Single-Timescale Dense LLM Update</h4>
          ${barHtml('Prior Knowledge Retention (Catastrophic Forgetting)', s.denseOld, 'var(--accent-rose)')}
          ${barHtml('New Episode Memorization', s.denseNew, 'var(--accent-amber)')}
        </div>
      `;
    };

    container.querySelectorAll('#clsStageBtns button').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('#clsStageBtns button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        drawStage(parseInt(btn.getAttribute('data-idx'), 10));
      });
    });
    drawStage(0);
  }
};
