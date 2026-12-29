// ==========================================================================
// NeuroCortex × LLM — Main Interactive Application Controller
// Zero-build static SPA (GitHub Pages & local file:// compatible)
// ==========================================================================

(function () {
  const STORAGE_KEY = 'neurocortex_llm_state_v1';

  const defaultState = {
    view: 'overview',
    activeModuleId: 'm1',
    activeAtlasId: 'dlpfc',
    atlasFilter: 'all',
    activeLab: 'dendrite',
    theme: 'light',
    completedModules: {},
    quizAnswers: {},
    notes: {}
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        completedModules: parsed.completedModules || {},
        quizAnswers: parsed.quizAnswers || {},
        notes: parsed.notes || {}
      };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch { /* ignore private-mode quota */ }
  }

  // Apply theme
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (state.theme === 'dark') {
      sun.style.display = 'none';
      moon.style.display = 'block';
    } else {
      sun.style.display = 'block';
      moon.style.display = 'none';
    }
  }

  function updateHeaderProgress() {
    const done = Object.values(state.completedModules).filter(Boolean).length;
    const total = window.NEURO_MODULES.length;
    document.getElementById('headerProgressText').textContent = `${done} / ${total}`;
  }

  function setView(view, opts = {}) {
    state.view = view;
    if (opts.moduleId) state.activeModuleId = opts.moduleId;
    if (opts.atlasId) state.activeAtlasId = opts.atlasId;
    if (opts.lab) state.activeLab = opts.lab;
    saveState();

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ------------------------------------------------------------------------
  // VIEW 1: OVERVIEW
  // ------------------------------------------------------------------------
  function renderOverview(root) {
    const doneCount = Object.values(state.completedModules).filter(Boolean).length;
    const totalCount = window.NEURO_MODULES.length;
    const pct = Math.round((doneCount / totalCount) * 100);

    const tracksHtml = window.NEURO_TRACKS.map(track => {
      const mods = window.NEURO_MODULES.filter(m => m.track === track.id);
      return `
        <section class="track-section">
          <div class="track-header">
            <div>
              <div class="eyebrow">${track.num} · ${track.sources}</div>
              <h2 class="track-title">${track.title}</h2>
            </div>
            <div class="track-meta">${mods.filter(m => state.completedModules[m.id]).length}/${mods.length} completed</div>
          </div>
          <div class="card-grid">
            ${mods.map(m => {
              const isDone = !!state.completedModules[m.id];
              return `
                <article class="module-card ${isDone ? 'completed' : ''}" data-open-module="${m.id}">
                  <div class="module-card-top">
                    <span class="module-num badge-${m.color}">Module ${m.number}</span>
                    <span style="font-family:var(--font-mono);font-size:0.74rem;color:${isDone ? 'var(--accent-emerald)' : 'var(--text-muted)'}">
                      ${isDone ? '✓ Mastered' : m.readTime}
                    </span>
                  </div>
                  <h3>${m.title}</h3>
                  <p>${m.summary}</p>
                  <div class="module-card-footer">
                    <span>${m.coreIdeas.length} Core Principles · ${m.quiz.length} Self-Test Qs</span>
                    <span>Open →</span>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </section>
      `;
    }).join('');

    root.innerHTML = `
      <section class="hero">
        <div class="hero-grid">
          <div>
            <div class="eyebrow">Cognitive &amp; Systems Neuroscience → Frontier AI</div>
            <h1 class="display-title">Inspecting LLMs Like the Human Brain</h1>
            <p class="lead">
              A rigorous, distilled interactive curriculum extracting the highest-leverage theories, circuits, and clinical proofs from
              <strong>Bear et al.</strong> and <strong>Gazzaniga et al.</strong>—mapped directly onto Large Language Models, mechanistic interpretability, and sparse next-generation architectures.
            </p>
            <div class="hero-actions">
              <button class="btn btn-primary" id="heroStartBtn">${doneCount > 0 ? 'Continue Curriculum →' : 'Start Module 01 →'}</button>
              <button class="btn btn-secondary" id="heroAtlasBtn">Explore Brain × LLM Atlas</button>
              <button class="btn btn-secondary" id="heroLabsBtn">Open Interactive Labs</button>
            </div>
          </div>

          <div class="hero-stat-panel">
            <div class="book-badge-row">
              <div class="book-pill">
                <strong>Neuroscience: Exploring the Brain (3rd Ed.)</strong>
                <span>Bear, Connors &amp; Paradiso — Cellular, Microcircuit, Modulatory &amp; Plasticity Foundations</span>
              </div>
              <div class="book-pill">
                <strong>Cognitive Neuroscience: Biology of the Mind (5th Ed.)</strong>
                <span>Gazzaniga, Ivry &amp; Mangun — Networks, Methods, Control, Language, Memory &amp; Consciousness</span>
              </div>
            </div>
            <div class="stat-grid">
              <div class="stat-box"><div class="stat-num">12</div><div class="stat-label">Deep Modules</div></div>
              <div class="stat-box"><div class="stat-num">24</div><div class="stat-label">Figures</div></div>
              <div class="stat-box"><div class="stat-num">48</div><div class="stat-label">Quiz Qs</div></div>
            </div>
          </div>
        </div>
      </section>

      <section class="mastery-bar-card">
        <div>
          <strong style="font-size:0.94rem">Foundation Mastery Progress</strong>
          <div style="font-size:0.81rem;color:var(--text-muted)">${doneCount} of ${totalCount} core modules mastered (${pct}%) · Saved automatically in browser</div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        <button class="btn btn-secondary btn-sm" id="exportNotesBtn">Export Study Notes (.md)</button>
      </section>

      ${tracksHtml}
    `;

    root.querySelector('#heroStartBtn').onclick = () => setView('curriculum');
    root.querySelector('#heroAtlasBtn').onclick = () => setView('atlas');
    root.querySelector('#heroLabsBtn').onclick = () => setView('labs');
    root.querySelector('#exportNotesBtn').onclick = exportStudyNotes;
    root.querySelectorAll('[data-open-module]').forEach(card => {
      card.addEventListener('click', () => setView('curriculum', { moduleId: card.dataset.openModule }));
    });
  }

  // ------------------------------------------------------------------------
  // VIEW 2: 12-MODULE CURRICULUM READER
  // ------------------------------------------------------------------------
  function renderCurriculum(root) {
    const mod = window.NEURO_MODULES.find(m => m.id === state.activeModuleId) || window.NEURO_MODULES[0];
    const modIdx = window.NEURO_MODULES.findIndex(m => m.id === mod.id);
    const prevMod = window.NEURO_MODULES[modIdx - 1];
    const nextMod = window.NEURO_MODULES[modIdx + 1];
    const isDone = !!state.completedModules[mod.id];

    const sidebarHtml = window.NEURO_TRACKS.map(tr => {
      const items = window.NEURO_MODULES.filter(m => m.track === tr.id).map(m => {
        const active = m.id === mod.id;
        const done = !!state.completedModules[m.id];
        return `
          <button class="sidebar-item ${active ? 'active' : ''}" data-select-mod="${m.id}">
            <span class="sidebar-check">${done ? '✓' : m.number}</span>
            <span>${m.title}</span>
          </button>
        `;
      }).join('');
      return `<div class="sidebar-track-label">${tr.num}</div>${items}`;
    }).join('');

    const quizHtml = mod.quiz.map((q, qi) => {
      const qKey = `${mod.id}_q${qi}`;
      const chosen = state.quizAnswers[qKey];
      const answered = chosen !== undefined;
      return `
        <div class="quiz-question">
          <p class="quiz-q-text">Q${qi + 1}. ${q.q}</p>
          <div class="quiz-options">
            ${q.options.map((opt, oi) => {
              let cls = 'quiz-opt';
              if (answered) {
                if (oi === q.answer) cls += ' correct';
                else if (oi === chosen) cls += ' wrong';
              }
              return `<button class="${cls}" data-quiz="${qKey}" data-opt="${oi}" ${answered ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${opt}</button>`;
            }).join('')}
          </div>
          ${answered ? `<div class="quiz-explain"><strong>${chosen === q.answer ? '✓ Correct:' : '✗ Review:'}</strong> ${q.explain}</div>` : ''}
        </div>
      `;
    }).join('');

    const renderFigurePlate = (fig, figId) => {
      if (!fig) return '';
      return `
        <figure class="figure-plate" id="${figId}">
          <div class="figure-header">
            <div class="figure-header-left">
              <span class="figure-num">${fig.num}</span>
              <span class="figure-title">${fig.title}</span>
            </div>
            <button class="figure-zoom-btn" data-zoom-fig="${mod.id}:${figId === 'sec-fig1' ? 'fig1' : 'fig2'}">⤢ Expand Figure</button>
          </div>
          <div class="figure-canvas" data-zoom-fig="${mod.id}:${figId === 'sec-fig1' ? 'fig1' : 'fig2'}">
            ${fig.svg}
          </div>
          <figcaption class="figure-caption"><strong>${fig.num}:</strong> ${fig.caption}</figcaption>
        </figure>
      `;
    };

    const modFigs = (window.NEURO_FIGURES && window.NEURO_FIGURES[mod.id]) || {};
    const fig1Html = renderFigurePlate(modFigs.fig1, 'sec-fig1');
    const fig2Html = renderFigurePlate(modFigs.fig2, 'sec-fig2');

    const pathwayHtml = mod.pathwayDiagram ? `
      <div class="pathway-diagram" id="sec-diagram">
        <div class="pathway-title">⚡ Visual Circuit &amp; Signal Flow · ${mod.pathwayDiagram.title}</div>
        <div class="pathway-flow">
          ${mod.pathwayDiagram.nodes.map((n, ni) => `
            <div class="pathway-node accent-${n.color || 'indigo'}">
              <div class="pathway-node-tag">${n.tag}</div>
              <strong>${n.title}</strong>
              <span>${n.sub}</span>
            </div>
            ${ni < mod.pathwayDiagram.nodes.length - 1 ? `<div class="pathway-arrow" aria-hidden="true">→</div>` : ''}
          `).join('')}
        </div>
        <p class="pathway-caption">${mod.pathwayDiagram.caption}</p>
      </div>
    ` : '';

    const intuitionHtml = mod.intuition ? `
      <section class="intuition-card" id="sec-intuition">
        <div class="intuition-label">💡 Beginner-First Intuition (Start Here Before Any Jargon)</div>
        <h3>${mod.intuition.heading}</h3>
        ${mod.intuition.paragraphs.map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('')}
      </section>
    ` : '';

    const stepsHtml = mod.mechanismSteps ? `
      <section class="lesson-section" id="sec-steps">
        <h2>2. Step-by-Step Mechanism: How It Actually Works</h2>
        <div class="mech-steps">
          ${mod.mechanismSteps.map((s, si) => `
            <div class="mech-step">
              <div class="mech-step-num">0${si + 1}</div>
              <div>
                <h4>${s.title}</h4>
                <p>${s.body}</p>
              </div>
            </div>
          `).join('')}
        </div>
        ${pathwayHtml}
      </section>
    ` : '';

    const workedHtml = mod.workedExample ? `
      <section class="worked-example" id="sec-worked">
        <div class="worked-example-tag">🔬 Worked Real-World Walkthrough</div>
        <h3>${mod.workedExample.title}</h3>
        <p style="margin:0;font-size:0.9rem;color:var(--text-secondary)">${mod.workedExample.intro}</p>
        <div class="worked-timeline">
          ${mod.workedExample.beats.map(b => `
            <div class="worked-beat">
              <div class="worked-beat-time">${b.time}</div>
              <div>${b.text}</div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : '';

    const mythsHtml = mod.misconceptions ? `
      <section class="lesson-section" id="sec-myths">
        <h2>4. Common Misconceptions (Myth vs. Reality)</h2>
        <div class="myth-grid">
          ${mod.misconceptions.map(m => `
            <div class="myth-card">
              <div class="myth-bad">✗ ${m.myth}</div>
              <div class="myth-good"><strong>✓</strong> ${m.reality}</div>
            </div>
          `).join('')}
        </div>
      </section>
    ` : '';

    const rigorHtml = mod.goingDeeper ? `
      <details class="rigor-details" id="sec-rigor">
        <summary>
          <span>📐 ${mod.goingDeeper.title}</span>
          <span style="font-size:0.74rem;opacity:0.8">Click to expand / collapse ▾</span>
        </summary>
        <div class="rigor-body">
          ${mod.goingDeeper.paragraphs.map(p => `<p>${p}</p>`).join('')}
          ${mod.goingDeeper.formula ? `<div class="formula-block">${mod.goingDeeper.formula}</div>` : ''}
        </div>
      </details>
    ` : '';

    root.innerHTML = `
      <div class="curriculum-layout">
        <aside class="curriculum-sidebar" aria-label="Curriculum Modules">
          ${sidebarHtml}
        </aside>

        <article class="lesson-article">
          <header class="lesson-header">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.65rem">
              <span class="module-num badge-${mod.color}">Module ${mod.number} · ${mod.readTime} deep dive</span>
              <button class="btn ${isDone ? 'btn-accent' : 'btn-secondary'} btn-sm" id="toggleCompleteBtn">
                ${isDone ? '✓ Marked as Mastered' : 'Mark Module Mastered'}
              </button>
            </div>
            <h1 class="display-title" style="font-size:clamp(1.9rem,3.4vw,2.75rem)">${mod.title}</h1>
            <p class="lead" style="margin-bottom:0.8rem">${mod.summary}</p>
            <div class="citation-bar">
              ${mod.citations.map(c => `<span class="cite-chip">📖 ${c}</span>`).join('')}
            </div>
            <div style="margin-top:0.95rem;display:flex;flex-wrap:wrap;gap:0.55rem">
              ${mod.labLink ? `<button class="btn btn-primary btn-sm" id="launchModLab">Open Companion Interactive Lab →</button>` : ''}
              ${mod.atlasLink ? `<button class="btn btn-primary btn-sm" id="launchModAtlas">Explore Interactive Brain × LLM Atlas →</button>` : ''}
            </div>
            <div class="lesson-toc" aria-label="Jump to section">
              <a class="toc-pill" href="#sec-intuition">Intuition</a>
              <a class="toc-pill" href="#sec-fig1">Figure 1</a>
              <a class="toc-pill" href="#sec-core">Core Pillars</a>
              <a class="toc-pill" href="#sec-steps">Mechanism &amp; Fig 2</a>
              <a class="toc-pill" href="#sec-worked">Worked Example</a>
              <a class="toc-pill" href="#sec-myths">Myth vs. Reality</a>
              <a class="toc-pill" href="#sec-deep">Table &amp; Rigor</a>
              <a class="toc-pill" href="#sec-bridge">LLM Bridge</a>
              <a class="toc-pill" href="#sec-quiz">Quiz (${mod.quiz.length})</a>
            </div>
          </header>

          ${intuitionHtml}

          ${fig1Html}

          <section class="lesson-section" id="sec-core">
            <h2>1. Core Pillars (Essential Foundations Explained Clearly)</h2>
            <div class="concept-grid">
              ${mod.coreIdeas.map(c => `
                <div class="concept-box">
                  <h4>${c.title}</h4>
                  <p>${c.body}</p>
                </div>
              `).join('')}
            </div>
          </section>

          ${stepsHtml}

          ${fig2Html}

          ${workedHtml}

          ${mythsHtml}

          <section class="lesson-section" id="sec-deep">
            <h2>5. Deep Synthesis: ${mod.deepDive.heading}</h2>
            ${mod.deepDive.paragraphs.map(p => `<p style="color:var(--text-secondary)">${p}</p>`).join('')}
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr>${mod.deepDive.table.headers.map(h => `<th>${h}</th>`).join('')}</tr>
                </thead>
                <tbody>
                  ${mod.deepDive.table.rows.map(row => `<tr>${row.map((cell, ci) => `<td>${ci === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
            ${rigorHtml}
          </section>

          <section class="llm-bridge-box" id="sec-bridge">
            <div class="llm-bridge-title">⚡ Bidirectional Bridge: Neuroscience ↔ LLM Cognition</div>
            <div class="llm-bridge-grid">
              <div class="bridge-col">
                <strong>What LLMs Already Replicate</strong>
                ${mod.llmBridge.replicates}
              </div>
              <div class="bridge-col">
                <strong>Where &amp; Why LLMs Lag</strong>
                ${mod.llmBridge.lags}
              </div>
              <div class="bridge-col">
                <strong>Sparse Next-Gen Architecture Takeaway</strong>
                ${mod.llmBridge.designTakeaway}
              </div>
            </div>
          </section>

          <section class="lesson-section">
            <h2>6. High-Yield Mastery Anchors</h2>
            <ul class="takeaway-list">
              ${mod.takeaways.map((t, i) => `<li><span class="takeaway-bullet">0${i + 1}</span><span>${t}</span></li>`).join('')}
            </ul>
          </section>

          <section class="quiz-card" id="sec-quiz">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">
              <div>
                <div class="eyebrow" style="margin-bottom:0.15rem">Mastery Check (${mod.quiz.length} Questions)</div>
                <h2 style="font-family:var(--font-serif);font-size:1.5rem;margin:0;font-weight:400">Concept, Clinical &amp; LLM-Bridge Self-Test</h2>
              </div>
              <button class="btn btn-secondary btn-sm" id="resetQuizBtn">Reset Quiz</button>
            </div>
            ${quizHtml}
          </section>

          <section class="notes-box">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem">
              <strong style="font-size:0.88rem">Personal Research Notes &amp; Insights (Module ${mod.number})</strong>
              <span id="noteSavedTag" style="font-family:var(--font-mono);font-size:0.74rem;color:var(--accent-emerald)">Saved locally</span>
            </div>
            <textarea class="notes-textarea" id="modNotesInput" placeholder="Jot down hypotheses, LLM ablation ideas, or questions sparked by this chapter...">${escapeHtml(state.notes[mod.id] || '')}</textarea>
          </section>

          <nav class="lesson-nav">
            <div>${prevMod ? `<button class="btn btn-secondary btn-sm" id="prevModBtn">← ${prevMod.number}. ${prevMod.title}</button>` : ''}</div>
            <div>${nextMod ? `<button class="btn btn-primary btn-sm" id="nextModBtn">Next: ${nextMod.number}. ${nextMod.title} →</button>` : `<button class="btn btn-primary btn-sm" id="finishBtn">Explore Interactive Labs →</button>`}</div>
          </nav>
        </article>
      </div>
    `;

    root.querySelectorAll('[data-select-mod]').forEach(btn => {
      btn.addEventListener('click', () => setView('curriculum', { moduleId: btn.dataset.selectMod }));
    });
    root.querySelector('#toggleCompleteBtn').onclick = () => {
      state.completedModules[mod.id] = !state.completedModules[mod.id];
      saveState();
      updateHeaderProgress();
      renderCurriculum(root);
    };
    if (mod.labLink) {
      root.querySelector('#launchModLab').onclick = () => setView('labs', { lab: mod.labLink });
    }
    if (mod.atlasLink) {
      root.querySelector('#launchModAtlas').onclick = () => setView('atlas');
    }
    root.querySelectorAll('[data-zoom-fig]').forEach(el => {
      el.addEventListener('click', () => {
        const [mId, fKey] = el.dataset.zoomFig.split(':');
        openFigureModal(mId, fKey);
      });
    });
    root.querySelectorAll('[data-quiz]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.quizAnswers[btn.dataset.quiz] = parseInt(btn.dataset.opt, 10);
        saveState();
        renderCurriculum(root);
      });
    });
    root.querySelector('#resetQuizBtn').onclick = () => {
      mod.quiz.forEach((_, qi) => delete state.quizAnswers[`${mod.id}_q${qi}`]);
      saveState();
      renderCurriculum(root);
    };
    const notesEl = root.querySelector('#modNotesInput');
    notesEl.addEventListener('input', () => {
      state.notes[mod.id] = notesEl.value;
      saveState();
      root.querySelector('#noteSavedTag').textContent = 'Saved ✓';
    });
    if (prevMod) root.querySelector('#prevModBtn').onclick = () => setView('curriculum', { moduleId: prevMod.id });
    if (nextMod) root.querySelector('#nextModBtn').onclick = () => setView('curriculum', { moduleId: nextMod.id });
    const finishBtn = root.querySelector('#finishBtn');
    if (finishBtn) finishBtn.onclick = () => setView('labs');
  }

  // ------------------------------------------------------------------------
  // VIEW 3: INTERACTIVE BRAIN × LLM ATLAS
  // ------------------------------------------------------------------------
  function renderAtlas(root) {
    const regions = window.BRAIN_ATLAS_REGIONS;
    const filtered = state.atlasFilter === 'all' ? regions : regions.filter(r => r.fidelity === state.atlasFilter);
    const active = regions.find(r => r.id === state.activeAtlasId) || filtered[0] || regions[0];

    const hotspotsSvg = regions.map(r => {
      const visible = state.atlasFilter === 'all' || r.fidelity === state.atlasFilter;
      const isSel = r.id === active.id;
      return `
        <g class="brain-hotspot ${isSel ? 'selected' : ''}" data-region="${r.id}" style="opacity:${visible ? 1 : 0.16}">
          <circle class="pulse-ring" cx="${r.x}" cy="${r.y}" r="22" fill="${r.color}" opacity="${isSel ? 0.28 : 0.08}"/>
          <circle cx="${r.x}" cy="${r.y}" r="${isSel ? 11 : 8.5}" fill="${r.color}" stroke="var(--bg-surface)" stroke-width="2.2"/>
          <text x="${r.x}" y="${r.y - 14}" text-anchor="middle" font-size="10.2" font-weight="${isSel ? 700 : 600}" font-family="var(--font-sans)" fill="var(--text-primary)">${r.name.split('(')[0].trim().slice(0, 20)}</text>
        </g>
      `;
    }).join('');

    root.innerHTML = `
      <div style="margin-bottom:1.5rem">
        <div class="eyebrow">Interactive Neuro-LLM Cartography</div>
        <h1 class="display-title" style="font-size:clamp(1.9rem,3.6vw,2.9rem)">Brain × LLM Comparative Atlas</h1>
        <p class="lead">Click any cortical lobe, functional hub, or subcortical engine to inspect its biological computation, clinical lesion syndrome, LLM replication fidelity, and the exact architectural upgrade required for sparse generalizable intelligence.</p>
      </div>

      <div class="atlas-layout">
        <div class="atlas-canvas-card">
          <div class="filter-pills" id="atlasFilterRow">
            <button class="filter-pill ${state.atlasFilter === 'all' ? 'active' : ''}" data-f="all">All 12 Systems</button>
            <button class="filter-pill ${state.atlasFilter === 'high' ? 'active' : ''}" data-f="high">● High LLM Replication</button>
            <button class="filter-pill ${state.atlasFilter === 'partial' ? 'active' : ''}" data-f="partial">● Partial / Workaround</button>
            <button class="filter-pill ${state.atlasFilter === 'absent' ? 'active' : ''}" data-f="absent">● Absent / Core Gap</button>
          </div>

          <!-- Clean Stylized Anatomical Cross-Section SVG (Left Lateral + Lobe Color Zones + Subcortical Silhouettes) -->
          <svg class="brain-svg" viewBox="0 0 560 375" aria-label="Interactive Human Brain Atlas">
            <!-- Color-coded Lobe Backgrounds -->
            <path d="M 95 210 C 72 160, 92 91, 158 63 C 198 46, 240 41, 278 49 L 240 181 L 164 213 C 124 223, 102 229, 95 210 Z"
                  fill="var(--soft-indigo)" stroke="var(--border-strong)" stroke-width="1.6"/>
            <path d="M 278 49 C 326 49, 376 63, 412 89 L 382 189 L 240 181 Z"
                  fill="var(--soft-amber)" stroke="var(--border-strong)" stroke-width="1.6"/>
            <path d="M 412 89 C 464 119, 494 161, 486 207 C 478 243, 442 257, 396 251 L 382 189 Z"
                  fill="var(--soft-rose)" stroke="var(--border-strong)" stroke-width="1.6"/>
            <path d="M 164 213 L 240 181 L 382 189 L 396 251 C 350 253, 290 261, 224 259 C 186 255, 166 241, 164 213 Z"
                  fill="var(--soft-teal)" stroke="var(--border-strong)" stroke-width="1.6"/>

            <!-- Subtle Lobe Watermark Names -->
            <text x="122" y="88" font-size="9" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-indigo)" opacity="0.65">FRONTAL</text>
            <text x="304" y="72" font-size="9" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-amber)" opacity="0.65">PARIETAL</text>
            <text x="430" y="138" font-size="9" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-rose)" opacity="0.65">OCCIPITAL</text>
            <text x="184" y="250" font-size="9" font-weight="700" font-family="var(--font-mono)" fill="var(--accent-teal)" opacity="0.65">TEMPORAL</text>

            <!-- Major Sulci Landmarks (Central & Lateral/Sylvian Fissures) -->
            <path d="M 278 49 C 266 95, 252 139, 240 181" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-dasharray="4 3" opacity="0.5"/>
            <path d="M 164 213 C 216 201, 286 189, 368 187" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-dasharray="4 3" opacity="0.5"/>

            <!-- Subcortical Translucent Silhouettes (Corpus Callosum / Thalamus / BG / Hippocampus) -->
            <path d="M 192 152 C 232 128, 310 130, 342 158 C 330 166, 294 150, 245 152 C 218 153, 200 162, 192 152 Z"
                  fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.2" opacity="0.72"/>
            <ellipse cx="290" cy="175" rx="34" ry="20" fill="var(--soft-violet)" stroke="var(--accent-violet)" stroke-width="1.2" stroke-dasharray="3 2" opacity="0.78"/>
            <path d="M 262 222 C 282 234, 312 224, 322 204" fill="none" stroke="var(--accent-violet)" stroke-width="4" stroke-linecap="round" opacity="0.5"/>

            <!-- Cerebellum -->
            <path d="M 358 254 C 398 248, 444 260, 444 288 C 444 316, 396 324, 356 306 C 344 294, 346 266, 358 254 Z"
                  fill="var(--soft-rose)" stroke="var(--border-strong)" stroke-width="2"/>
            <path d="M 362 276 Q 400 272 436 282 M 360 292 Q 398 288 432 296" fill="none" stroke="var(--border-strong)" stroke-width="1" opacity="0.6"/>

            <!-- Brainstem (Midbrain, Pons, Medulla) -->
            <path d="M 294 222 C 314 222, 336 236, 344 262 C 350 284, 344 316, 348 345 L 308 345 C 304 314, 296 284, 286 258 C 282 244, 286 226, 294 222 Z"
                  fill="var(--soft-violet)" stroke="var(--border-strong)" stroke-width="2"/>

            <!-- Orientation Labels -->
            <text x="58" y="362" font-size="10.2" font-family="var(--font-mono)" fill="var(--text-muted)">← ANTERIOR (Rostral / Front)</text>
            <text x="358" y="362" font-size="10.2" font-family="var(--font-mono)" fill="var(--text-muted)">POSTERIOR (Caudal / Back) →</text>

            <!-- Interactive Hotspots -->
            ${hotspotsSvg}
          </svg>

          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.8rem">
            ${filtered.map(r => `
              <button class="filter-pill ${r.id === active.id ? 'active' : ''}" data-region-btn="${r.id}" style="font-size:0.75rem">${r.name.split('(')[0].trim()}</button>
            `).join('')}
          </div>
        </div>

        <aside class="atlas-detail-card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.65rem">
            <span class="eyebrow" style="margin:0">${active.category}</span>
            <span class="fidelity-tag fidelity-${active.fidelity}">LLM Fidelity: ${active.fidelityLabel}</span>
          </div>
          <h2 class="section-heading" style="font-size:1.8rem">${active.name}</h2>
          <div class="cite-chip" style="display:inline-block;margin-bottom:1.1rem">📖 ${active.citation}</div>

          <div class="concept-box" style="margin-bottom:0.85rem">
            <h4>Biological Computation</h4>
            <p>${active.role}</p>
          </div>
          <div class="concept-box" style="margin-bottom:0.85rem;border-left:3px solid var(--accent-rose)">
            <h4>Clinical Lesion Syndrome</h4>
            <p>${active.lesion}</p>
          </div>
          <div class="llm-bridge-box" style="margin:0.85rem 0">
            <div class="llm-bridge-title">LLM Comparison &amp; Diagnostic</div>
            <p style="margin:0 0 0.5rem;font-size:0.88rem"><strong>Closest LLM Analogue:</strong> ${active.llmAnalogue}</p>
            <p style="margin:0 0 0.5rem;font-size:0.88rem"><strong>Why LLMs Match or Lag:</strong> ${active.whyLag}</p>
            <p style="margin:0;font-size:0.88rem"><strong>Sparse Next-Gen Upgrade (SCIA):</strong> ${active.sciaFix}</p>
          </div>

          <div style="margin-top:1.1rem">
            <button class="btn btn-primary btn-sm" id="atlasGoModuleBtn">Study Full Module →</button>
          </div>
        </aside>
      </div>
    `;

    root.querySelectorAll('#atlasFilterRow button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.atlasFilter = btn.dataset.f;
        const first = state.atlasFilter === 'all' ? regions[0] : regions.find(r => r.fidelity === state.atlasFilter);
        if (first) state.activeAtlasId = first.id;
        saveState();
        renderAtlas(root);
      });
    });

    root.querySelectorAll('[data-region], [data-region-btn]').forEach(el => {
      el.addEventListener('click', () => {
        state.activeAtlasId = el.dataset.region || el.dataset.regionBtn;
        saveState();
        renderAtlas(root);
      });
    });

    root.querySelector('#atlasGoModuleBtn').onclick = () => setView('curriculum', { moduleId: active.moduleId });
  }

  // ------------------------------------------------------------------------
  // VIEW 4: INTERACTIVE SCIENTIFIC LABS
  // ------------------------------------------------------------------------
  function renderLabs(root) {
    const labs = [
      { id: 'dendrite', label: '01 · Dendritic Coincidence & Sparsity' },
      { id: 'microscope', label: '02 · Dual Microscope (Brain ↔ LLM)' },
      { id: 'neuromod', label: '03 · Neuromodulators & RPE' },
      { id: 'cls', label: '04 · Hippocampal CLS & Sleep Replay' }
    ];

    root.innerHTML = `
      <div style="margin-bottom:1.4rem">
        <div class="eyebrow">Hands-On Computational Intuition</div>
        <h1 class="display-title" style="font-size:clamp(1.9rem,3.6vw,2.9rem)">Interactive Neuroscience × AI Labs</h1>
        <p class="lead">Build visceral intuition for the four most consequential computational mechanisms separating biological cognition from standard dense Transformers.</p>
      </div>

      <div class="lab-tabs" id="labTabsRow">
        ${labs.map(l => `<button class="btn ${state.activeLab === l.id ? 'btn-primary' : 'btn-secondary'} btn-sm" data-lab="${l.id}">${l.label}</button>`).join('')}
      </div>
      <div id="labMount"></div>
    `;

    root.querySelectorAll('#labTabsRow button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeLab = btn.dataset.lab;
        saveState();
        renderLabs(root);
      });
    });

    window.NEURO_SIMULATORS.renderLab(root.querySelector('#labMount'), state.activeLab);
  }

  // ------------------------------------------------------------------------
  // VIEW 5: CLINICAL CASE STUDIES VAULT
  // ------------------------------------------------------------------------
  function renderCases(root) {
    root.innerHTML = `
      <div style="margin-bottom:1.5rem">
        <div class="eyebrow">Natural Experiments in Human Modularity</div>
        <h1 class="display-title" style="font-size:clamp(1.9rem,3.6vw,2.9rem)">Landmark Neurological Case Studies</h1>
        <p class="lead">Every major breakthrough in cognitive neuroscience came from patients whose focal brain lesions revealed hidden architectural boundaries. Here are the 8 essential cases from Bear &amp; Gazzaniga—and their exact lessons for LLMs.</p>
      </div>

      <div class="card-grid" style="grid-template-columns:repeat(auto-fill,minmax(360px,1fr))">
        ${window.CLINICAL_CASES.map(c => `
          <article class="case-card">
            <div class="case-meta">🧠 ${c.lesion}</div>
            <h3>${c.name}</h3>
            <div class="cite-chip" style="align-self:flex-start">📖 ${c.bookRef}</div>
            <div class="case-block"><strong>Impaired:</strong> ${c.deficit}</div>
            <div class="case-block"><strong>Spared:</strong> ${c.spared}</div>
            <div class="case-block"><strong>What It Proves:</strong> ${c.proves}</div>
            <div class="case-llm"><strong>⚡ LLM Cognition Parallel:</strong> ${c.llmInsight}</div>
          </article>
        `).join('')}
      </div>
    `;
  }

  // ------------------------------------------------------------------------
  // VIEW 6: GLOSSARY
  // ------------------------------------------------------------------------
  function renderGlossary(root) {
    root.innerHTML = `
      <div style="margin-bottom:1.5rem">
        <div class="eyebrow">Rapid Technical Reference</div>
        <h1 class="display-title" style="font-size:clamp(1.9rem,3.6vw,2.9rem)">Neuroscience × LLM Concept Glossary</h1>
        <p class="lead">42 foundational definitions distilled from Bear &amp; Gazzaniga, each paired with its direct mechanistic bridge into LLM cognition and sparse architectures.</p>
      </div>

      <div class="glossary-controls">
        <input type="text" class="text-input" id="glossaryFilterInput" placeholder="Filter terms (e.g., NMDA, N400, Basal Ganglia, CLS, Mixed Selectivity, Interpreter)..." />
      </div>
      <div class="glossary-grid" id="glossaryList"></div>
    `;

    const listEl = root.querySelector('#glossaryList');
    const drawList = (q = '') => {
      const needle = q.trim().toLowerCase();
      const items = window.GLOSSARY_TERMS.filter(g =>
        !needle ||
        g.term.toLowerCase().includes(needle) ||
        g.def.toLowerCase().includes(needle) ||
        g.bridge.toLowerCase().includes(needle) ||
        g.ref.toLowerCase().includes(needle)
      );
      listEl.innerHTML = items.map(g => `
        <div class="glossary-item">
          <div class="glossary-term">
            <span>${g.term}</span>
            <span class="cite-chip" style="font-size:0.68rem">${g.ref}</span>
          </div>
          <p class="glossary-def">${g.def}</p>
          <div class="glossary-bridge">${g.bridge}</div>
        </div>
      `).join('') || `<p style="color:var(--text-muted)">No matching terms found.</p>`;
    };

    root.querySelector('#glossaryFilterInput').addEventListener('input', e => drawList(e.target.value));
    drawList();
  }

  // ------------------------------------------------------------------------
  // FIGURE LIGHTBOX MODAL
  // ------------------------------------------------------------------------
  function openFigureModal(modId, figKey) {
    const fig = window.NEURO_FIGURES && window.NEURO_FIGURES[modId] && window.NEURO_FIGURES[modId][figKey];
    if (!fig) return;
    document.getElementById('figureModalTitle').textContent = `${fig.num} — ${fig.title}`;
    document.getElementById('figureModalBody').innerHTML = fig.svg;
    document.getElementById('figureModalCap').textContent = fig.caption;
    document.getElementById('figureModal').hidden = false;
  }

  function closeFigureModal() {
    document.getElementById('figureModal').hidden = true;
  }

  // ------------------------------------------------------------------------
  // GLOBAL SEARCH MODAL (Cmd+K / /)
  // ------------------------------------------------------------------------
  function openSearch() {
    const modal = document.getElementById('searchModal');
    const input = document.getElementById('searchInput');
    modal.hidden = false;
    input.value = '';
    renderSearchResults('');
    setTimeout(() => input.focus(), 20);
  }

  function closeSearch() {
    document.getElementById('searchModal').hidden = true;
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const hits = [];

    window.NEURO_MODULES.forEach(m => {
      const hay = [
        m.title, m.summary,
        m.intuition ? m.intuition.heading + ' ' + m.intuition.paragraphs.join(' ') : '',
        m.coreIdeas.map(c => c.title + ' ' + c.body).join(' '),
        (m.mechanismSteps || []).map(s => s.title + ' ' + s.body).join(' '),
        m.workedExample ? m.workedExample.title + ' ' + m.workedExample.beats.map(b => b.text).join(' ') : '',
        (m.misconceptions || []).map(x => x.myth + ' ' + x.reality).join(' ')
      ].join(' ').toLowerCase();
      if (!q || hay.includes(q)) {
        hits.push({ type: `Module ${m.number}`, title: m.title, sub: m.summary, action: () => setView('curriculum', { moduleId: m.id }) });
      }
    });

    if (q) {
      window.BRAIN_ATLAS_REGIONS.forEach(r => {
        if ((r.name + ' ' + r.role + ' ' + r.whyLag).toLowerCase().includes(q)) {
          hits.push({ type: 'Brain Atlas', title: r.name, sub: r.role, action: () => setView('atlas', { atlasId: r.id }) });
        }
      });
      window.CLINICAL_CASES.forEach(c => {
        if ((c.name + ' ' + c.lesion + ' ' + c.proves + ' ' + c.llmInsight).toLowerCase().includes(q)) {
          hits.push({ type: 'Clinical Case', title: c.name, sub: c.proves, action: () => setView('cases') });
        }
      });
      window.GLOSSARY_TERMS.forEach(g => {
        if ((g.term + ' ' + g.def + ' ' + g.bridge).toLowerCase().includes(q)) {
          hits.push({ type: 'Glossary', title: g.term, sub: g.def, action: () => setView('glossary') });
        }
      });
    }

    const resEl = document.getElementById('searchResults');
    resEl.innerHTML = hits.slice(0, 14).map((h, i) => `
      <button class="search-hit" data-hit="${i}">
        <span class="search-hit-type">${h.type}</span>
        <strong>${h.title}</strong>
        <span class="search-hit-sub">${h.sub.slice(0, 130)}${h.sub.length > 130 ? '…' : ''}</span>
      </button>
    `).join('') || `<div style="padding:1.2rem;color:var(--text-muted);text-align:center">No results for "${escapeHtml(query)}"</div>`;

    resEl.querySelectorAll('[data-hit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const hit = hits[parseInt(btn.dataset.hit, 10)];
        closeSearch();
        hit.action();
      });
    });
  }

  // Export Personal Study Notes & Mastery Progress as Markdown
  function exportStudyNotes() {
    const lines = [
      '# NeuroCortex × LLM — Personal Study Notes & Progress',
      `Exported: ${new Date().toISOString().slice(0, 10)}`,
      ''
    ];
    window.NEURO_MODULES.forEach(m => {
      const done = state.completedModules[m.id] ? '[x]' : '[ ]';
      lines.push(`## ${done} Module ${m.number}: ${m.title}`);
      lines.push(`- Sources: ${m.citations.join(' | ')}`);
      const note = (state.notes[m.id] || '').trim();
      lines.push(note ? `\n${note}\n` : '_No notes recorded yet._\n');
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'neurocortex-llm-study-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  }

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  // ------------------------------------------------------------------------
  // RENDER DISPATCHER & EVENT BINDING
  // ------------------------------------------------------------------------
  function render() {
    const root = document.getElementById('appRoot');
    if (state.view === 'overview') renderOverview(root);
    else if (state.view === 'curriculum') renderCurriculum(root);
    else if (state.view === 'atlas') renderAtlas(root);
    else if (state.view === 'labs') renderLabs(root);
    else if (state.view === 'cases') renderCases(root);
    else if (state.view === 'glossary') renderGlossary(root);
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    updateHeaderProgress();

    document.getElementById('brandHomeBtn').onclick = () => setView('overview');
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => setView(btn.dataset.view));
    });
    document.getElementById('themeToggleBtn').onclick = () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      saveState();
      applyTheme();
    };
    document.getElementById('openSearchBtn').onclick = openSearch;
    document.getElementById('closeSearchBtn').onclick = closeSearch;
    document.getElementById('searchModal').addEventListener('click', e => {
      if (e.target.id === 'searchModal') closeSearch();
    });
    document.getElementById('closeFigureBtn').onclick = closeFigureModal;
    document.getElementById('figureModal').addEventListener('click', e => {
      if (e.target.id === 'figureModal') closeFigureModal();
    });
    document.getElementById('searchInput').addEventListener('input', e => renderSearchResults(e.target.value));

    document.addEventListener('keydown', e => {
      if ((e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape') {
        closeSearch();
        closeFigureModal();
      }
    });

    // Activate initial nav tab & render
    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === state.view);
    });
    render();
  });
})();
