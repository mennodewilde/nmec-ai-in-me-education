/* ==========================================================================
   NMEC AI in Mechanical Engineering Education — Interactive Dashboard Logic
   Self-contained GitHub Pages build with online DOCX reader previews,
   internal-archive handling, inline editing, source inspector & MD export
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "nmec_ai_me_dashboard_state_gh_v1";

  const STATUS_META = {
    workshop: { label: "Workshop Finding", cls: "badge-workshop", color: "#1F6E40" },
    contested: { label: "Contested / Open Tension", cls: "badge-contested", color: "#9E3434" },
    editorial: { label: "Editorial Proposal", cls: "badge-editorial", color: "#2656A6" },
    mit: { label: "MIT Benchmark", cls: "badge-mit", color: "#7B2239" }
  };

  const state = {
    data: loadInitialData(),
    hasLocalEdits: Boolean(localStorage.getItem(STORAGE_KEY)),
    view: "overview",
    activeThemeId: "rt1",
    activeSubtab: "findings",
    showMitOverlay: true,
    editMode: false,
    filters: {
      tensionTable: "all",
      tensionStatus: "all",
      actionActor: "all",
      actionTable: "all",
      actionStatus: "all",
      sourceSearch: "",
      sourceCategory: "all"
    },
    addContext: null
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitialData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.meta && Array.isArray(parsed.themes)) {
          return parsed;
        }
      }
    } catch (err) {
      console.warn("Could not read saved edits from localStorage:", err);
    }
    return deepClone(window.NMEC_DEFAULT_DATA);
  }

  function persistData(message) {
    try {
      state.data.meta.lastUpdated = new Date().toISOString().slice(0, 10);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
      state.hasLocalEdits = true;
      if (message) showToast(message);
    } catch (err) {
      showToast("Warning: could not save to browser storage.");
    }
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const el = document.getElementById("toastEl");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function renderStatusBadge(statusKey) {
    const m = STATUS_META[statusKey] || STATUS_META.editorial;
    return `<span class="badge ${m.cls}"><span class="badge-dot"></span>${esc(m.label)}</span>`;
  }

  function renderSourceChip(sourceId, anchor, isMit) {
    const src = state.data.sources[sourceId];
    const code = src ? src.code : sourceId;
    const cls = isMit || sourceId === "MIT_REPORT" ? "source-chip mit-chip" : "source-chip";
    return `<button type="button" class="${cls}" data-inspect-source="${esc(sourceId)}" data-inspect-anchor="${esc(anchor || "")}" title="Inspect source &amp; open file">
      <span class="source-chip-code">${esc(code)}</span>
      <span>${esc(anchor || (src ? src.title : ""))}</span>
    </button>`;
  }

  function renderSourceActionButtons(s) {
    if (s.internalOnly && !s.relPath) {
      return `<span class="badge" style="color:var(--amber-fg); background:var(--amber-bg); border-color:var(--amber-bd);">Internal NMEC Archive</span>`;
    }
    const btns = [];
    if (s.previewPath) {
      btns.push(`<a class="btn btn-primary btn-sm" href="${encodeURI(s.previewPath)}" target="_blank" rel="noopener">Read Online ↗</a>`);
      btns.push(`<a class="btn btn-sm" href="${encodeURI(s.relPath)}" download>Download</a>`);
    } else if (s.relPath) {
      btns.push(`<a class="btn btn-primary btn-sm" href="${encodeURI(s.relPath)}" target="_blank" rel="noopener">Open ↗</a>`);
    }
    return btns.join(" ");
  }

  function getThemeById(id) {
    return state.data.themes.find(t => t.id === id) || state.data.themes[0];
  }

  function getAllActions() {
    const out = [];
    state.data.themes.forEach(t => {
      (t.actions || []).forEach(a => {
        out.push({ ...a, themeId: t.id, themeNumber: t.number, themeShort: t.shortName });
      });
    });
    return out;
  }

  function getAllActors() {
    const set = new Set();
    getAllActions().forEach(a => (a.actors || []).forEach(act => set.add(act)));
    return Array.from(set).sort();
  }

  function updateHeaderCounts() {
    document.getElementById("navTensionsCount").textContent = state.data.crossCuttingTensions.length;
    document.getElementById("navActionsCount").textContent = getAllActions().length;
    document.getElementById("navSourcesCount").textContent = Object.keys(state.data.sources).length;

    document.querySelectorAll("#primaryNav .nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });

    const mitBtn = document.getElementById("toggleMitOverlayBtn");
    mitBtn.classList.toggle("is-on", state.showMitOverlay);
    mitBtn.textContent = `MIT Overlay: ${state.showMitOverlay ? "ON" : "OFF"}`;

    const editBtn = document.getElementById("toggleEditModeBtn");
    editBtn.classList.toggle("btn-edit-active", state.editMode);
    editBtn.textContent = `Edit Mode: ${state.editMode ? "ON" : "OFF"}`;
  }

  /* ========================================================================
     MAIN RENDER DISPATCHER
     ======================================================================== */
  function render() {
    updateHeaderCounts();
    const root = document.getElementById("appRoot");
    const editBanner = (state.editMode || state.hasLocalEdits) ? renderEditBanner() : "";

    let bodyHtml = "";
    if (state.view === "overview") bodyHtml = renderOverview();
    else if (state.view === "theme") bodyHtml = renderThemeZoom();
    else if (state.view === "tensions") bodyHtml = renderCrossTensions();
    else if (state.view === "mit") bodyHtml = renderMitView();
    else if (state.view === "actions") bodyHtml = renderActionsView();
    else if (state.view === "sources") bodyHtml = renderSourcesView();

    root.innerHTML = editBanner + bodyHtml;
    bindDynamicEvents();
  }

  function renderEditBanner() {
    return `
      <div class="edit-banner">
        <div>
          <strong>${state.editMode ? "Editorial Edit Mode Active" : "Local Editorial Edits Saved"}</strong> —
          ${state.editMode
            ? "You can directly refine texts, change epistemic status badges, add review notes, or insert new entries. All changes auto-save in your browser."
            : "You have saved local modifications in this browser. Use <strong>Save / Export Draft</strong> to share JSON feedback or update <code>data/content.js</code> on GitHub."}
        </div>
        <div class="edit-banner-actions">
          ${!state.editMode ? `<button class="btn btn-sm" type="button" data-action="enable-edit">Resume Editing</button>` : ""}
          <button class="btn btn-primary btn-sm" type="button" data-action="open-export">Save / Export Draft</button>
        </div>
      </div>
    `;
  }

  /* ========================================================================
     VIEW 1: OVERVIEW CANVAS
     ======================================================================== */
  function renderOverview() {
    const m = state.data.meta;
    const totalPillars = state.data.themes.reduce((s, t) => s + t.pillars.length, 0);
    const totalTensions = state.data.themes.reduce((s, t) => s + t.tensions.length, 0);
    const totalActions = getAllActions().length;
    const publicSources = Object.values(state.data.sources).filter(s => !s.internalOnly).length;

    return `
      <section class="hero-card">
        <div class="hero-top">
          <div>
            <div class="hero-kicker">${esc(m.shortTag)}</div>
            <h1 class="hero-title">${esc(m.title)} — Interactive Position Paper Workspace</h1>
            <p class="hero-notice">${esc(m.statusNotice)}</p>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            ${renderSourceChip("STORYLINE", "Symposium Storyline Rev2")}
            ${renderSourceChip("MIT_REPORT", "MIT Committee Report (Aug 2026)", true)}
          </div>
        </div>

        <div class="thesis-box">
          <div class="thesis-header">
            <span class="thesis-label">Working Overarching Thesis (Across All 5 Rotating Tables)</span>
            <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">
              ${renderStatusBadge(m.overarchingThesisStatus)}
              ${renderSourceChip(m.overarchingThesisSource.sourceId, m.overarchingThesisSource.anchor)}
            </div>
          </div>
          ${state.editMode ? `
            <textarea class="edit-textarea" data-edit-meta="overarchingThesis" aria-label="Edit overarching thesis">${esc(m.overarchingThesis)}</textarea>
          ` : `
            <p class="thesis-text">${esc(m.overarchingThesis)}</p>
          `}
        </div>

        <div class="narrative-chain" aria-label="Five-theme narrative chain">
          ${m.narrativeChain.map(node => `
            <button type="button" class="chain-node" data-zoom-theme="${esc(node.id)}">
              <span class="chain-node-title">${esc(node.label)} →</span>
              <span class="chain-node-sub">${esc(node.sub)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="legend-bar" aria-label="Evidence status legend and workspace metrics">
        <div class="legend-items">
          <span class="legend-title">Evidence Labels:</span>
          ${renderStatusBadge("workshop")}
          ${renderStatusBadge("contested")}
          ${renderStatusBadge("editorial")}
          ${renderStatusBadge("mit")}
        </div>
        <div class="metrics-pills">
          <span><strong>5</strong> Rotating Tables</span>
          <span><strong>${totalPillars}</strong> Core Pillars</span>
          <span><strong>${totalTensions}</strong> Table Tensions</span>
          <span><strong>${totalActions}</strong> Action Proposals</span>
          <span><strong>${publicSources}</strong> Online Sources (+${Object.keys(state.data.sources).length - publicSources} archive)</span>
        </div>
      </section>

      <div class="section-head">
        <div>
          <h2>Five Symposium Themes — Click Any Table to Zoom In</h2>
          <p>Each card summarises verified workshop output, source maturity, and (when enabled) the key parallel from the MIT AI Committee Report.</p>
        </div>
      </div>

      <section class="themes-grid">
        ${state.data.themes.map(t => renderThemeOverviewCard(t)).join("")}
      </section>

      <div class="section-head" style="margin-top: 2.2rem;">
        <div>
          <h2>Symposium-Wide Cross-Cutting Tensions</h2>
          <p>Where multiple Rotating Tables converge or clash — key editorial decisions to resolve before adopting an NMEC Position Paper.</p>
        </div>
        <button class="btn btn-sm" type="button" data-goto-view="tensions">Open Full Matrix →</button>
      </div>

      <section class="themes-grid">
        ${state.data.crossCuttingTensions.slice(0, 3).map(cc => renderCrossTensionCard(cc)).join("")}
      </section>
    `;
  }

  function renderThemeOverviewCard(t) {
    const topMit = (t.mitLinks && t.mitLinks[0]) ? t.mitLinks[0] : null;
    return `
      <article class="theme-card">
        <div>
          <div class="theme-card-top">
            <span class="theme-num-pill">
              <span class="theme-num-box">${t.number}</span>
              TABLE ${t.number} · ${esc(t.shortName)}
            </span>
            <span class="badge badge-maturity" title="${esc(t.maturityNote)}">${esc(t.maturityBadge)}</span>
          </div>
          <h3>${esc(t.title)}</h3>
          <p class="theme-question">“${esc(t.keyQuestion)}”</p>
          <div class="theme-keymsg">
            ${esc(t.keyMessage)}
            <div style="margin-top:0.4rem; display:flex; gap:0.4rem; flex-wrap:wrap; align-items:center;">
              ${renderStatusBadge(t.keyMessageStatus)}
              ${renderSourceChip(t.keyMessageSource.sourceId, t.keyMessageSource.anchor)}
            </div>
          </div>

          <ul class="theme-pillars-mini">
            ${t.pillars.slice(0, 3).map(p => {
              const col = (STATUS_META[p.status] || STATUS_META.workshop).color;
              return `<li><span class="mini-bullet" style="background:${col};"></span><span><strong>${esc(p.title)}</strong></span></li>`;
            }).join("")}
          </ul>
        </div>

        <div style="display:flex; flex-direction:column; gap:0.75rem;">
          ${(state.showMitOverlay && topMit) ? `
            <div class="mit-overlay-box">
              <div class="mit-overlay-label">MIT Benchmark (${esc(topMit.relation)} · ${esc(topMit.mitSection)})</div>
              <div><strong>${esc(topMit.mitTitle)}:</strong> ${esc(topMit.insight)}</div>
            </div>
          ` : ""}

          <div class="theme-card-footer">
            <div class="card-stats">
              <span>${t.pillars.length} pillars</span>
              <span>· ${t.tensions.length} tensions</span>
              <span>· ${t.actions.length} actions</span>
            </div>
            <button class="btn btn-primary btn-sm" type="button" data-zoom-theme="${esc(t.id)}">Zoom In →</button>
          </div>
        </div>
      </article>
    `;
  }

  /* ========================================================================
     VIEW 2: THEME DEEP-DIVE (RT1 – RT5)
     ======================================================================== */
  function renderThemeZoom() {
    const t = getThemeById(state.activeThemeId);
    const idx = state.data.themes.findIndex(x => x.id === t.id);
    const prev = state.data.themes[(idx - 1 + state.data.themes.length) % state.data.themes.length];
    const next = state.data.themes[(idx + 1) % state.data.themes.length];

    return `
      <div class="zoom-nav-bar">
        <button class="btn btn-sm" type="button" data-goto-view="overview">← Back to Overview</button>
        <div class="theme-switcher-pills" role="tablist" aria-label="Switch Rotating Table">
          ${state.data.themes.map(item => `
            <button type="button" class="switcher-pill ${item.id === t.id ? "active" : ""}" data-zoom-theme="${esc(item.id)}">
              RT${item.number}: ${esc(item.shortName)}
            </button>
          `).join("")}
        </div>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn btn-sm" type="button" data-zoom-theme="${esc(prev.id)}">← RT${prev.number}</button>
          <button class="btn btn-sm" type="button" data-zoom-theme="${esc(next.id)}">RT${next.number} →</button>
        </div>
      </div>

      <section class="zoom-header-card">
        <div class="zoom-meta-row">
          <span class="zoom-kicker">ROTATING TABLE ${t.number} · ${esc(t.shortName.toUpperCase())}</span>
          <span class="badge badge-maturity">${esc(t.maturityBadge)}</span>
        </div>
        <h1 class="zoom-title">${esc(t.title)}</h1>
        <p class="zoom-question">Key question: “${esc(t.keyQuestion)}”</p>

        <div class="zoom-people-bar">
          <span><strong>Moderator:</strong> ${esc(t.moderator)}</span>
          <span><strong>Rapporteur:</strong> ${esc(t.rapporteur)}</span>
          <span><strong>Primary Sources:</strong> ${t.primarySources.length} tracked references</span>
        </div>

        <div class="maturity-disclosure">
          <strong>Methodological &amp; Evidence Note:</strong> ${esc(t.maturityNote)}
        </div>

        <div class="key-message-banner">
          <div class="key-message-top">
            <span class="key-message-label">Theme Key Message</span>
            <div style="display:flex; gap:0.45rem; align-items:center; flex-wrap:wrap;">
              ${renderStatusBadge(t.keyMessageStatus)}
              ${renderSourceChip(t.keyMessageSource.sourceId, t.keyMessageSource.anchor)}
            </div>
          </div>
          ${state.editMode ? `
            <textarea class="edit-textarea" data-edit-theme-field="keyMessage" data-theme-id="${esc(t.id)}">${esc(t.keyMessage)}</textarea>
          ` : `
            <p class="key-message-quote">“${esc(t.keyMessage)}”</p>
          `}
        </div>
      </section>

      <div class="subtabs-bar" role="tablist">
        <button type="button" class="subtab-btn ${state.activeSubtab === "findings" ? "active" : ""}" data-subtab="findings">
          Findings &amp; Shifts (${t.pillars.length})
        </button>
        <button type="button" class="subtab-btn ${state.activeSubtab === "tensions" ? "active" : ""}" data-subtab="tensions">
          Open Tensions (${t.tensions.length})
        </button>
        <button type="button" class="subtab-btn ${state.activeSubtab === "mit" ? "active" : ""}" data-subtab="mit">
          MIT Benchmark Comparison (${t.mitLinks.length})
        </button>
        <button type="button" class="subtab-btn ${state.activeSubtab === "actions" ? "active" : ""}" data-subtab="actions">
          Action Proposals (${t.actions.length})
        </button>
        <button type="button" class="subtab-btn ${state.activeSubtab === "sources" ? "active" : ""}" data-subtab="sources">
          Sources &amp; Artifacts (${t.primarySources.length})
        </button>
      </div>

      <section>
        ${renderThemeSubtabContent(t)}
      </section>
    `;
  }

  function renderThemeSubtabContent(t) {
    if (state.activeSubtab === "findings") {
      return `
        <div class="section-head" style="margin-top:0;">
          <div>
            <h2>Core Findings &amp; Emerging Principles</h2>
            <p>Every item preserves its evidence status and traceable anchor to the workshop record.</p>
          </div>
          ${state.editMode ? `<button class="btn btn-primary btn-sm" type="button" data-open-add="pillar" data-theme-id="${esc(t.id)}">+ Add Pillar / Finding</button>` : ""}
        </div>

        <div class="cards-stack">
          ${t.pillars.map((p, i) => `
            <article class="item-card status-border-${esc(p.status)}">
              <div class="item-card-head">
                <h3 class="item-card-title">${i + 1}. ${esc(p.title)}</h3>
                <div style="display:flex; gap:0.4rem; align-items:center; flex-wrap:wrap;">
                  ${renderStatusBadge(p.status)}
                  ${renderSourceChip(p.sourceId, p.sourceAnchor)}
                </div>
              </div>
              <p class="item-card-body">${esc(p.summary)}</p>
              ${p.notes ? `<div class="notes-box"><strong>Editorial Review Note:</strong> ${esc(p.notes)}</div>` : ""}
              ${state.editMode ? `
                <div class="edit-panel">
                  <div class="edit-row-2">
                    <div class="edit-field">
                      <label>Title</label>
                      <input class="edit-input" type="text" value="${esc(p.title)}" data-edit-item="pillars" data-theme-id="${esc(t.id)}" data-item-id="${esc(p.id)}" data-field="title" />
                    </div>
                    <div class="edit-field">
                      <label>Evidence Status</label>
                      <select class="edit-select" data-edit-item="pillars" data-theme-id="${esc(t.id)}" data-item-id="${esc(p.id)}" data-field="status">
                        <option value="workshop" ${p.status === "workshop" ? "selected" : ""}>Workshop Finding</option>
                        <option value="contested" ${p.status === "contested" ? "selected" : ""}>Contested / Open Tension</option>
                        <option value="editorial" ${p.status === "editorial" ? "selected" : ""}>Editorial Proposal</option>
                      </select>
                    </div>
                  </div>
                  <div class="edit-field">
                    <label>Summary</label>
                    <textarea class="edit-textarea" data-edit-item="pillars" data-theme-id="${esc(t.id)}" data-item-id="${esc(p.id)}" data-field="summary">${esc(p.summary)}</textarea>
                  </div>
                  <div class="edit-field">
                    <label>Editorial Review Note (optional comment for NMEC team)</label>
                    <input class="edit-input" type="text" placeholder="Add review comment, caveat, or wording suggestion..." value="${esc(p.notes || "")}" data-edit-item="pillars" data-theme-id="${esc(t.id)}" data-item-id="${esc(p.id)}" data-field="notes" />
                  </div>
                </div>
              ` : ""}
            </article>
          `).join("")}
        </div>

        <div class="section-head" style="margin-top:2rem;">
          <div>
            <h2>What Should Remain, Change, Be Added, or Be Reduced?</h2>
            <p>Structured according to the symposium's uniform rotating-table output framework.</p>
          </div>
        </div>

        <div class="shifts-grid">
          ${renderShiftBox("What Should Remain", "shift-remain", t.shifts.remain)}
          ${renderShiftBox("What Should Change", "shift-change", t.shifts.change)}
          ${renderShiftBox("What Should Be Added", "shift-add", t.shifts.add)}
          ${renderShiftBox("What Should Be Reduced / Stopped", "shift-reduce", t.shifts.reduce)}
        </div>
      `;
    }

    if (state.activeSubtab === "tensions") {
      return `
        <div class="section-head" style="margin-top:0;">
          <div>
            <h2>Open Tensions &amp; Unresolved Debates</h2>
            <p>Preserved explicitly as substantive symposium output to avoid false consensus.</p>
          </div>
          ${state.editMode ? `<button class="btn btn-primary btn-sm" type="button" data-open-add="tension" data-theme-id="${esc(t.id)}">+ Add Tension</button>` : ""}
        </div>

        <div class="cards-stack">
          ${t.tensions.map(ten => `
            <article class="item-card status-border-contested">
              <div class="item-card-head">
                <h3 class="item-card-title">${esc(ten.title)}</h3>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                  ${renderStatusBadge("contested")}
                  ${renderSourceChip(ten.sourceId, ten.sourceAnchor)}
                </div>
              </div>
              <p class="item-card-body" style="margin-bottom:0;">${esc(ten.description)}</p>
              ${state.editMode ? `
                <div class="edit-panel">
                  <div class="edit-field">
                    <label>Tension Title</label>
                    <input class="edit-input" type="text" value="${esc(ten.title)}" data-edit-item="tensions" data-theme-id="${esc(t.id)}" data-item-id="${esc(ten.id)}" data-field="title" />
                  </div>
                  <div class="edit-field">
                    <label>Description</label>
                    <textarea class="edit-textarea" data-edit-item="tensions" data-theme-id="${esc(t.id)}" data-item-id="${esc(ten.id)}" data-field="description">${esc(ten.description)}</textarea>
                  </div>
                </div>
              ` : ""}
            </article>
          `).join("")}
        </div>
      `;
    }

    if (state.activeSubtab === "mit") {
      return `
        <div class="section-head" style="margin-top:0;">
          <div>
            <h2>MIT AI Committee Report (Aug 2026) — Benchmark Comparison for RT${t.number}</h2>
            <p>External reference points showing where MIT reinforces, extends with concrete tools, or adds nuance to Table ${t.number}.</p>
          </div>
          <button class="btn btn-sm" type="button" data-goto-view="mit">Open Full MIT Lens →</button>
        </div>

        <div class="cards-stack">
          ${t.mitLinks.map(ml => `
            <article class="item-card status-border-mit">
              <div class="item-card-head">
                <h3 class="item-card-title">${esc(ml.mitTitle)}</h3>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                  <span class="badge badge-mit"><span class="badge-dot"></span>${esc(ml.relation)}</span>
                  ${renderSourceChip(ml.sourceId, ml.sourceAnchor, true)}
                </div>
              </div>
              <p class="item-card-body" style="margin-bottom:0;">${esc(ml.insight)}</p>
            </article>
          `).join("")}
        </div>
      `;
    }

    if (state.activeSubtab === "actions") {
      return `
        <div class="section-head" style="margin-top:0;">
          <div>
            <h2>Proposed Actions &amp; Responsible Actors</h2>
            <p>Check the status badge on every action: distinguishes direct table outputs from editorial proposals awaiting NMEC adoption.</p>
          </div>
          ${state.editMode ? `<button class="btn btn-primary btn-sm" type="button" data-open-add="action" data-theme-id="${esc(t.id)}">+ Add Action Proposal</button>` : ""}
        </div>

        <div class="cards-stack">
          ${t.actions.map((a, idx) => `
            <article class="item-card status-border-${esc(a.status)}">
              <div class="item-card-head">
                <h3 class="item-card-title">Action ${idx + 1}: ${esc(a.title)}</h3>
                <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                  ${renderStatusBadge(a.status)}
                  ${renderSourceChip(a.sourceId, a.sourceAnchor)}
                </div>
              </div>
              <p class="item-card-body">${esc(a.description)}</p>
              <div class="item-card-meta">
                <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
                  <span style="font-size:0.76rem; font-weight:700; color:var(--nmec-navy);">Actors:</span>
                  ${(a.actors || []).map(act => `<span class="badge badge-actor">${esc(act)}</span>`).join("")}
                </div>
              </div>
              <div style="margin-top:0.65rem; font-size:0.83rem; background:var(--nmec-surface-alt); border:1px solid var(--border-light); border-radius:6px; padding:0.55rem 0.75rem;">
                <strong>Concrete first step:</strong> ${esc(a.firstStep)}
              </div>
              ${state.editMode ? `
                <div class="edit-panel">
                  <div class="edit-row-2">
                    <div class="edit-field">
                      <label>Action Title</label>
                      <input class="edit-input" type="text" value="${esc(a.title)}" data-edit-item="actions" data-theme-id="${esc(t.id)}" data-item-id="${esc(a.id)}" data-field="title" />
                    </div>
                    <div class="edit-field">
                      <label>Status</label>
                      <select class="edit-select" data-edit-item="actions" data-theme-id="${esc(t.id)}" data-item-id="${esc(a.id)}" data-field="status">
                        <option value="workshop" ${a.status === "workshop" ? "selected" : ""}>Workshop Finding / Output</option>
                        <option value="editorial" ${a.status === "editorial" ? "selected" : ""}>Editorial Proposal</option>
                      </select>
                    </div>
                  </div>
                  <div class="edit-field">
                    <label>Description</label>
                    <textarea class="edit-textarea" data-edit-item="actions" data-theme-id="${esc(t.id)}" data-item-id="${esc(a.id)}" data-field="description">${esc(a.description)}</textarea>
                  </div>
                  <div class="edit-field">
                    <label>Concrete First Step</label>
                    <input class="edit-input" type="text" value="${esc(a.firstStep)}" data-edit-item="actions" data-theme-id="${esc(t.id)}" data-item-id="${esc(a.id)}" data-field="firstStep" />
                  </div>
                </div>
              ` : ""}
            </article>
          `).join("")}
        </div>
      `;
    }

    // Subtab: sources & artifacts
    return `
      <div class="section-head" style="margin-top:0;">
        <div>
          <h2>Primary Source Documents for Table ${t.number}</h2>
          <p>Read Word summaries directly in your browser, download original files, or inspect archive status for excluded raw records.</p>
        </div>
      </div>

      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Source Document</th>
              <th>Format</th>
              <th>Evidence / Reliability Note</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>
            ${t.primarySources.map(sid => {
              const s = state.data.sources[sid];
              if (!s) return "";
              return `
                <tr>
                  <td><code style="font-weight:700; color:var(--nmec-teal-dark);">${esc(s.code)}</code></td>
                  <td><strong>${esc(s.title)}</strong></td>
                  <td>${esc(s.format)}</td>
                  <td>${esc(s.reliability)}${s.internalNote ? `<div style="margin-top:4px; font-size:0.78rem; color:var(--amber-fg);">${esc(s.internalNote)}</div>` : ""}</td>
                  <td><div style="display:flex; gap:0.35rem; flex-wrap:wrap;">${renderSourceActionButtons(s)}</div></td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>

      ${(t.visualArtifacts && t.visualArtifacts.length) ? `
        <div class="section-head" style="margin-top:2rem;">
          <div>
            <h2>Original Workshop Flipchart Photographs</h2>
            <p>Click any photograph to enlarge in the lightbox viewer for direct verification.</p>
          </div>
        </div>
        <div class="artifacts-grid">
          ${t.visualArtifacts.map(va => {
            const s = state.data.sources[va.sourceId];
            if (!s || !s.relPath) return "";
            return `
              <div class="artifact-card" data-inspect-source="${esc(va.sourceId)}" data-inspect-anchor="${esc(va.label)}">
                <img class="artifact-thumb" src="${encodeURI(s.relPath)}" alt="${esc(va.label)}" loading="lazy" />
                <div class="artifact-info">
                  <strong>${esc(va.label)}</strong>
                  <span>${esc(va.caption)}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      ` : ""}
    `;
  }

  function renderShiftBox(title, cls, items) {
    return `
      <div class="shift-box ${cls}">
        <h4>${esc(title)}</h4>
        <ul class="shift-list">
          ${(items || []).map(it => `
            <li>
              <span>${esc(it.text)}</span>
              <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
                ${renderStatusBadge(it.status)}
                ${renderSourceChip(it.sourceId, it.sourceAnchor)}
              </div>
            </li>
          `).join("")}
        </ul>
      </div>
    `;
  }

  /* ========================================================================
     VIEW 3: CROSS-TABLE TENSIONS
     ======================================================================== */
  function renderCrossTensions() {
    const filtered = state.data.crossCuttingTensions.filter(cc => {
      if (state.filters.tensionTable !== "all" && !cc.tables.includes(state.filters.tensionTable)) return false;
      if (state.filters.tensionStatus !== "all" && cc.status !== state.filters.tensionStatus) return false;
      return true;
    });

    return `
      <div class="section-head" style="margin-top:0;">
        <div>
          <h1>Cross-Table Themes &amp; Unresolved Tensions</h1>
          <p>Six structural themes cutting across multiple Rotating Tables and the MIT AI Committee Report. Resolving or framing these explicitly is essential for a credible NMEC Position Paper.</p>
        </div>
      </div>

      <div class="filter-bar">
        <label style="font-size:0.8rem; font-weight:700; color:var(--nmec-navy);">Filter by Table:</label>
        <select id="filterTensionTable">
          <option value="all" ${state.filters.tensionTable === "all" ? "selected" : ""}>All Rotating Tables</option>
          ${state.data.themes.map(t => `<option value="${t.id}" ${state.filters.tensionTable === t.id ? "selected" : ""}>RT${t.number}: ${esc(t.shortName)}</option>`).join("")}
        </select>

        <label style="font-size:0.8rem; font-weight:700; color:var(--nmec-navy);">Status:</label>
        <select id="filterTensionStatus">
          <option value="all" ${state.filters.tensionStatus === "all" ? "selected" : ""}>All Statuses</option>
          <option value="workshop" ${state.filters.tensionStatus === "workshop" ? "selected" : ""}>Convergent Workshop Finding</option>
          <option value="contested" ${state.filters.tensionStatus === "contested" ? "selected" : ""}>Contested / Open Tension</option>
        </select>
      </div>

      <div class="cards-stack">
        ${filtered.map(cc => renderCrossTensionCard(cc)).join("")}
      </div>
    `;
  }

  function renderCrossTensionCard(cc) {
    return `
      <article class="item-card status-border-${esc(cc.status)}">
        <div class="item-card-head">
          <h3 class="item-card-title">${esc(cc.title)}</h3>
          ${renderStatusBadge(cc.status)}
        </div>
        <p class="item-card-body">${esc(cc.summary)}</p>
        <div class="item-card-meta" style="margin-bottom:0.6rem;">
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            <span style="font-size:0.75rem; font-weight:700; color:var(--nmec-navy);">Appears in:</span>
            ${cc.tables.map(tid => {
              const t = getThemeById(tid);
              return `<button type="button" class="switcher-pill" style="padding:0.18rem 0.55rem; font-size:0.72rem;" data-zoom-theme="${esc(tid)}">RT${t.number}: ${esc(t.shortName)}</button>`;
            }).join("")}
          </div>
          <span class="badge badge-mit"><span class="badge-dot"></span>${esc(cc.mitAnchor)}</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
          ${cc.sources.map(s => renderSourceChip(s.sourceId, s.anchor)).join("")}
        </div>
      </article>
    `;
  }

  /* ========================================================================
     VIEW 4: MIT BENCHMARK LENS
     ======================================================================== */
  function renderMitView() {
    const mit = state.data.mitFramework;
    return `
      <section class="mit-hero">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; flex-wrap:wrap;">
          <div>
            <div style="font-size:0.74rem; font-weight:800; letter-spacing:0.09em; text-transform:uppercase; color:#F8C6D3; margin-bottom:0.3rem;">EXTERNAL INSTITUTIONAL BENCHMARK</div>
            <h2>MIT Ad Hoc Committee on AI Use in Teaching, Learning &amp; Research Training</h2>
            <p>${esc(mit.intro)}</p>
          </div>
          <div>
            ${renderSourceChip("MIT_REPORT", "Open Full 40-page MIT PDF", true)}
          </div>
        </div>
      </section>

      <div class="section-head">
        <div>
          <h2>1. MIT's Eight Guiding Principles — Mapped to NMEC Rotating Tables</h2>
          <p>Click any NMEC table pill to jump directly to how that principle connects to our Dutch ME workshop findings.</p>
        </div>
      </div>

      <section class="mit-principles-grid">
        ${mit.guidingPrinciples.map(gp => `
          <article class="mit-principle-card">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
                <strong style="color:var(--status-mit-fg); font-size:0.8rem;">Principle §${esc(gp.num)}</strong>
                ${renderSourceChip("MIT_REPORT", gp.anchor, true)}
              </div>
              <h3 style="font-size:1.0rem; margin-bottom:0.35rem;">${esc(gp.title)}</h3>
              <p style="font-size:0.84rem; margin-bottom:0;">${esc(gp.summary)}</p>
            </div>
            <div style="display:flex; gap:0.3rem; flex-wrap:wrap; padding-top:0.5rem; border-top:1px solid var(--border-light);">
              ${gp.mapsTo.map(tid => {
                const t = getThemeById(tid);
                return `<button type="button" class="switcher-pill" style="padding:0.15rem 0.55rem; font-size:0.72rem;" data-zoom-theme="${esc(tid)}">→ RT${t.number}: ${esc(t.shortName)}</button>`;
              }).join("")}
            </div>
          </article>
        `).join("")}
      </section>

      <div class="section-head" style="margin-top:2.2rem;">
        <div>
          <h2>2. Reusable Tool: MIT 4-Option Traffic-Light Syllabus Policy Menu (Appendix B)</h2>
          <p>Directly addresses RT3 (trust with clear boundaries) and RT4 (transparent AI-on/AI-off expectations). MIT emphasizes pairing every policy with a learning-goal rationale.</p>
        </div>
      </div>

      <section class="syllabus-grid">
        ${mit.syllabusMenu.map(opt => `
          <article class="syllabus-card signal-${esc(opt.signal)}">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.4rem;">
              <strong style="font-size:0.78rem; color:var(--text-muted);">${esc(opt.code)}</strong>
              ${renderSourceChip("MIT_REPORT", opt.anchor, true)}
            </div>
            <h3 style="font-size:1.0rem; margin-bottom:0.4rem;">${esc(opt.label)}</h3>
            <p style="font-size:0.84rem;"><strong>Policy:</strong> ${esc(opt.policy)}</p>
            <p style="font-size:0.82rem; color:var(--text-muted); margin-bottom:0;"><strong>Best suited for:</strong> ${esc(opt.bestFor)}</p>
          </article>
        `).join("")}
      </section>

      <div class="section-head" style="margin-top:2.2rem;">
        <div>
          <h2>3. Empirical Evidence from MIT Surveys (Appendix C)</h2>
          <p>Quantitative signals supporting NMEC workshop observations on overreliance, career-readiness gaps, student wellbeing, and AI grading.</p>
        </div>
      </div>

      <section class="survey-grid">
        ${mit.surveyHighlights.map(sh => `
          <article class="survey-card">
            <div class="survey-top">
              <span class="survey-metric">${esc(sh.metric)}</span>
              ${renderSourceChip("MIT_REPORT", sh.anchor, true)}
            </div>
            <div class="survey-bar-track">
              <div class="survey-bar-fill tone-${esc(sh.tone)}" style="width:${Math.min(100, Math.max(4, sh.value))}%;"></div>
            </div>
            <p style="font-size:0.85rem; color:var(--nmec-navy); font-weight:500; margin-bottom:0.25rem;">${esc(sh.label)}</p>
            <span style="font-size:0.75rem; color:var(--text-muted);">${esc(sh.survey)}</span>
          </article>
        `).join("")}
      </section>
    `;
  }

  /* ========================================================================
     VIEW 5: CONSOLIDATED ACTION AGENDA
     ======================================================================== */
  function renderActionsView() {
    const all = getAllActions();
    const actors = getAllActors();
    const filtered = all.filter(a => {
      if (state.filters.actionActor !== "all" && !(a.actors || []).includes(state.filters.actionActor)) return false;
      if (state.filters.actionTable !== "all" && a.themeId !== state.filters.actionTable) return false;
      if (state.filters.actionStatus !== "all" && a.status !== state.filters.actionStatus) return false;
      return true;
    });

    return `
      <div class="section-head" style="margin-top:0;">
        <div>
          <h1>Consolidated Action Agenda (RT1–RT5)</h1>
          <p>Filter proposed actions by responsible actor, Rotating Table, or evidence status (direct workshop output vs. editorial proposal).</p>
        </div>
      </div>

      <div class="filter-bar">
        <label style="font-size:0.8rem; font-weight:700; color:var(--nmec-navy);">Responsible Actor:</label>
        <select id="filterActionActor">
          <option value="all" ${state.filters.actionActor === "all" ? "selected" : ""}>All Actors (${actors.length})</option>
          ${actors.map(act => `<option value="${esc(act)}" ${state.filters.actionActor === act ? "selected" : ""}>${esc(act)}</option>`).join("")}
        </select>

        <label style="font-size:0.8rem; font-weight:700; color:var(--nmec-navy);">Table:</label>
        <select id="filterActionTable">
          <option value="all" ${state.filters.actionTable === "all" ? "selected" : ""}>All Tables</option>
          ${state.data.themes.map(t => `<option value="${t.id}" ${state.filters.actionTable === t.id ? "selected" : ""}>RT${t.number}: ${esc(t.shortName)}</option>`).join("")}
        </select>

        <label style="font-size:0.8rem; font-weight:700; color:var(--nmec-navy);">Origin:</label>
        <select id="filterActionStatus">
          <option value="all" ${state.filters.actionStatus === "all" ? "selected" : ""}>All Origins</option>
          <option value="workshop" ${state.filters.actionStatus === "workshop" ? "selected" : ""}>Workshop Output</option>
          <option value="editorial" ${state.filters.actionStatus === "editorial" ? "selected" : ""}>Editorial Proposal</option>
        </select>

        <span style="margin-left:auto; font-size:0.8rem; color:var(--text-muted);">Showing <strong>${filtered.length}</strong> of ${all.length} actions</span>
      </div>

      <div class="cards-stack">
        ${filtered.map(a => `
          <article class="item-card status-border-${esc(a.status)}">
            <div class="item-card-head">
              <div>
                <button type="button" class="switcher-pill" style="padding:0.12rem 0.5rem; font-size:0.7rem; margin-bottom:0.35rem;" data-zoom-theme="${esc(a.themeId)}">
                  RT${a.themeNumber}: ${esc(a.themeShort)}
                </button>
                <h3 class="item-card-title">${esc(a.title)}</h3>
              </div>
              <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                ${renderStatusBadge(a.status)}
                ${renderSourceChip(a.sourceId, a.sourceAnchor)}
              </div>
            </div>
            <p class="item-card-body">${esc(a.description)}</p>
            <div class="item-card-meta">
              <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
                <span style="font-size:0.75rem; font-weight:700; color:var(--nmec-navy);">Actors:</span>
                ${(a.actors || []).map(act => `<span class="badge badge-actor">${esc(act)}</span>`).join("")}
              </div>
              <span style="font-size:0.8rem; color:var(--text-muted);"><strong>First step:</strong> ${esc(a.firstStep)}</span>
            </div>
          </article>
        `).join("")}
      </div>
    `;
  }

  /* ========================================================================
     VIEW 6: COMPLETE SOURCE REGISTRY
     ======================================================================== */
  function renderSourcesView() {
    const allSources = Object.values(state.data.sources);
    const categories = Array.from(new Set(allSources.map(s => s.category)));
    const q = state.filters.sourceSearch.trim().toLowerCase();

    const filtered = allSources.filter(s => {
      if (state.filters.sourceCategory !== "all" && s.category !== state.filters.sourceCategory) return false;
      if (q && !(s.title + " " + s.code + " " + s.reliability + " " + s.category).toLowerCase().includes(q)) return false;
      return true;
    });

    return `
      <div class="section-head" style="margin-top:0;">
        <div>
          <h1>Verified Source Registry (${allSources.length} Tracked Sources)</h1>
          <p>17 shareable workshop reports, slides, flipcharts, and international benchmarks are bundled directly online (with instant browser readers for Word summaries). 4 raw transcripts / internal prep notes are kept in the NMEC archive for privacy.</p>
        </div>
      </div>

      <div class="filter-bar">
        <input type="search" id="filterSourceSearch" placeholder="Search sources by title, code, or methodological note..." value="${esc(state.filters.sourceSearch)}" />
        <select id="filterSourceCategory">
          <option value="all" ${state.filters.sourceCategory === "all" ? "selected" : ""}>All Categories</option>
          ${categories.map(c => `<option value="${esc(c)}" ${state.filters.sourceCategory === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
        </select>
      </div>

      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Category</th>
              <th>Source Document</th>
              <th>Format</th>
              <th>Reliability &amp; Methodological Note</th>
              <th>Access</th>
            </tr>
          </thead>
          <tbody>
            ${filtered.map(s => `
              <tr>
                <td><code style="font-weight:700; color:var(--nmec-teal-dark);">${esc(s.code)}</code></td>
                <td><span class="badge badge-maturity">${esc(s.category)}</span></td>
                <td>
                  <strong>${esc(s.title)}</strong>
                  ${s.relPath ? `<div style="font-size:0.74rem; color:var(--text-subtle); margin-top:2px;"><code>${esc(s.relPath)}</code></div>` : ""}
                </td>
                <td>${esc(s.format)}</td>
                <td>
                  ${esc(s.reliability)}
                  ${s.internalNote ? `<div style="margin-top:4px; font-size:0.78rem; color:var(--amber-fg);">${esc(s.internalNote)}</div>` : ""}
                </td>
                <td>
                  <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm" data-inspect-source="${esc(s.id)}" data-inspect-anchor="">Inspect</button>
                    ${renderSourceActionButtons(s)}
                  </div>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ========================================================================
     SOURCE INSPECTOR MODAL & LIGHTBOX
     ======================================================================== */
  function openSourceModal(sourceId, anchor) {
    const src = state.data.sources[sourceId];
    if (!src) return;
    const isImg = Boolean(src.relPath && /\.(jpe?g|png|webp|gif)$/i.test(src.relPath));
    const dialog = document.getElementById("sourceModalDialog");
    dialog.classList.toggle("wide", isImg);

    document.getElementById("sourceModalCode").textContent = `${src.code} · ${src.category.toUpperCase()} · ${src.format}`;
    document.getElementById("sourceModalTitle").textContent = src.title;

    const body = document.getElementById("sourceModalBody");
    body.innerHTML = `
      ${anchor ? `
        <div style="background:var(--nmec-ice); border-left:4px solid var(--nmec-teal); padding:0.65rem 0.9rem; border-radius:6px; margin-bottom:1rem; font-size:0.88rem;">
          <strong>Specific Reference Anchor:</strong> ${esc(anchor)}
        </div>
      ` : ""}
      <p style="font-size:0.88rem;"><strong>Reliability &amp; Methodological Context:</strong> ${esc(src.reliability)}</p>
      ${src.internalOnly && !src.relPath ? `
        <div class="maturity-disclosure" style="margin-top:0.8rem;">
          <strong>Internal NMEC Archive Notice:</strong> ${esc(src.internalNote || "This raw/internal file is not published publicly on GitHub.")}
        </div>
      ` : `
        <p style="font-size:0.82rem; color:var(--text-muted);"><strong>Bundled File Path:</strong> <code>${esc(src.relPath)}</code></p>
      `}
      ${isImg ? `
        <div style="margin-top:0.9rem;">
          <img class="lightbox-img" src="${encodeURI(src.relPath)}" alt="${esc(src.title)}" />
        </div>
      ` : ""}
    `;

    const footButtons = [];
    if (src.previewPath) {
      footButtons.push(`<a class="btn btn-primary btn-sm" href="${encodeURI(src.previewPath)}" target="_blank" rel="noopener">Read Online in Browser ↗</a>`);
      footButtons.push(`<a class="btn btn-sm" href="${encodeURI(src.relPath)}" download>Download Original (.docx)</a>`);
    } else if (src.relPath) {
      footButtons.push(`<a class="btn btn-primary btn-sm" href="${encodeURI(src.relPath)}" target="_blank" rel="noopener">Open Original File ↗</a>`);
    }
    footButtons.push(`<button class="btn btn-sm" type="button" id="closeSourceModalInnerBtn">Close</button>`);

    document.getElementById("sourceModalFoot").innerHTML = footButtons.join(" ");
    document.getElementById("closeSourceModalInnerBtn").addEventListener("click", closeSourceModal);
    document.getElementById("sourceModal").classList.add("open");
  }

  function closeSourceModal() {
    document.getElementById("sourceModal").classList.remove("open");
  }

  /* ========================================================================
     ADD NEW ITEM MODAL (EDIT MODE)
     ======================================================================== */
  function openAddItemModal(kind, themeId) {
    const t = getThemeById(themeId);
    state.addContext = { kind, themeId };

    const sourceOptions = Object.values(state.data.sources)
      .map(s => `<option value="${esc(s.id)}" ${t.primarySources[0] === s.id ? "selected" : ""}>${esc(s.code)} — ${esc(s.title)}</option>`)
      .join("");

    document.getElementById("addItemKicker").textContent = `TABLE ${t.number}: ${t.shortName.toUpperCase()} · NEW ENTRY`;
    document.getElementById("addItemModalTitle").textContent =
      kind === "pillar" ? "Add New Pillar / Finding" :
      kind === "tension" ? "Add New Open Tension" : "Add New Action Proposal";

    const body = document.getElementById("addItemModalBody");
    body.innerHTML = `
      <div class="cards-stack">
        <div class="edit-field">
          <label>Title *</label>
          <input class="edit-input" name="title" required placeholder="Concise headline..." />
        </div>
        <div class="edit-field">
          <label>Description / Summary *</label>
          <textarea class="edit-textarea" name="body" required placeholder="Detailed description grounded in workshop or editorial evidence..."></textarea>
        </div>
        ${kind === "action" ? `
          <div class="edit-field">
            <label>Responsible Actors (comma-separated) *</label>
            <input class="edit-input" name="actors" required placeholder="e.g. Programme Teams, NMEC" />
          </div>
          <div class="edit-field">
            <label>Concrete First Step *</label>
            <input class="edit-input" name="firstStep" required placeholder="Actionable next step..." />
          </div>
        ` : ""}
        <div class="edit-row-2">
          <div class="edit-field">
            <label>Evidence Status</label>
            <select class="edit-select" name="status">
              <option value="editorial" selected>Editorial Proposal (default for new additions)</option>
              <option value="workshop">Workshop Finding</option>
              <option value="contested" ${kind === "tension" ? "selected" : ""}>Contested / Open Tension</option>
            </select>
          </div>
          <div class="edit-field">
            <label>Linked Source File *</label>
            <select class="edit-select" name="sourceId" required>${sourceOptions}</select>
          </div>
        </div>
        <div class="edit-field">
          <label>Exact Source Anchor (page, section, post-it, transcript line, or review note) *</label>
          <input class="edit-input" name="sourceAnchor" required placeholder="e.g. Editorial review Dec 2026 / RT3 Report §5" />
        </div>
      </div>
    `;

    document.getElementById("addItemModal").classList.add("open");
  }

  function closeAddItemModal() {
    document.getElementById("addItemModal").classList.remove("open");
    state.addContext = null;
  }

  function handleAddItemSubmit(e) {
    e.preventDefault();
    if (!state.addContext) return;
    const { kind, themeId } = state.addContext;
    const t = getThemeById(themeId);
    const fd = new FormData(e.target);
    const uid = `${themeId}-${kind}-${Date.now().toString(36)}`;

    if (kind === "pillar") {
      t.pillars.push({
        id: uid,
        title: fd.get("title").trim(),
        summary: fd.get("body").trim(),
        status: fd.get("status"),
        sourceId: fd.get("sourceId"),
        sourceAnchor: fd.get("sourceAnchor").trim(),
        notes: ""
      });
    } else if (kind === "tension") {
      t.tensions.push({
        id: uid,
        title: fd.get("title").trim(),
        description: fd.get("body").trim(),
        status: "contested",
        sourceId: fd.get("sourceId"),
        sourceAnchor: fd.get("sourceAnchor").trim()
      });
    } else if (kind === "action") {
      const actors = fd.get("actors").split(",").map(x => x.trim()).filter(Boolean);
      t.actions.push({
        id: uid,
        title: fd.get("title").trim(),
        description: fd.get("body").trim(),
        actors: actors.length ? actors : ["NMEC"],
        firstStep: fd.get("firstStep").trim(),
        status: fd.get("status"),
        sourceId: fd.get("sourceId"),
        sourceAnchor: fd.get("sourceAnchor").trim()
      });
    }

    persistData("Added new entry with source link.");
    closeAddItemModal();
    render();
  }

  /* ========================================================================
     EXPORT FUNCTIONS (MARKDOWN DRAFT, CONTENT.JS, CONTENT.JSON)
     ======================================================================== */
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function buildMarkdownDraft() {
    const d = state.data;
    const lines = [];
    lines.push(`# ${d.meta.title}`);
    lines.push(`**${d.meta.subtitle}**  `);
    lines.push(`*${d.meta.organisation} · ${d.meta.shortTag} · Exported ${new Date().toISOString().slice(0, 10)}*`);
    lines.push("");
    lines.push(`> **Status Notice:** ${d.meta.statusNotice}`);
    lines.push("");
    lines.push("## 1. Overarching Working Thesis");
    lines.push(`> ${d.meta.overarchingThesis}`);
    lines.push(`- **Status:** ${(STATUS_META[d.meta.overarchingThesisStatus] || STATUS_META.editorial).label}`);
    lines.push(`- **Source Anchor:** \`${d.meta.overarchingThesisSource.sourceId}\` — ${d.meta.overarchingThesisSource.anchor}`);
    lines.push("");

    lines.push("## 2. Synthesis by Rotating Table (RT1–RT5)");
    d.themes.forEach(t => {
      lines.push(`### Table ${t.number}: ${t.title}`);
      lines.push(`- **Key Question:** *${t.keyQuestion}*`);
      lines.push(`- **Moderator / Rapporteur:** ${t.moderator} / ${t.rapporteur}`);
      lines.push(`- **Source Maturity:** ${t.maturityBadge} — ${t.maturityNote}`);
      lines.push(`- **Key Message [${(STATUS_META[t.keyMessageStatus] || STATUS_META.editorial).label}]:** "${t.keyMessage}" (*Source: ${t.keyMessageSource.sourceId} · ${t.keyMessageSource.anchor}*)`);
      lines.push("");
      lines.push("#### Core Findings & Principles");
      t.pillars.forEach((p, i) => {
        lines.push(`${i + 1}. **${p.title}** \`[${(STATUS_META[p.status] || STATUS_META.workshop).label}]\` — ${p.summary} (*Source: ${p.sourceId} · ${p.sourceAnchor}*)`);
        if (p.notes) lines.push(`   - *Editorial Review Note:* ${p.notes}`);
      });
      lines.push("");
      lines.push("#### Open Tensions");
      t.tensions.forEach(ten => {
        lines.push(`- **${ten.title}:** ${ten.description} (*Source: ${ten.sourceId} · ${ten.sourceAnchor}*)`);
      });
      lines.push("");
      lines.push("#### MIT Benchmark Comparison (August 2026)");
      t.mitLinks.forEach(ml => {
        lines.push(`- **${ml.mitTitle}** (${ml.relation}, ${ml.mitSection}): ${ml.insight} (*Source: MIT_REPORT · ${ml.sourceAnchor}*)`);
      });
      lines.push("");
      lines.push("#### Proposed Actions");
      t.actions.forEach((a, i) => {
        lines.push(`${i + 1}. **${a.title}** \`[${(STATUS_META[a.status] || STATUS_META.editorial).label}]\` — *Actors: ${(a.actors || []).join(", ")}*  `);
        lines.push(`   ${a.description}  `);
        lines.push(`   *First step:* ${a.firstStep} (*Source: ${a.sourceId} · ${a.sourceAnchor}*)`);
      });
      lines.push("");
    });

    lines.push("## 3. Cross-Table Themes & Unresolved Tensions");
    d.crossCuttingTensions.forEach((cc, i) => {
      const tbls = cc.tables.map(id => id.toUpperCase()).join(", ");
      lines.push(`${i + 1}. **${cc.title}** (${tbls}; ${cc.mitAnchor}) — ${cc.summary}`);
    });
    lines.push("");

    lines.push("## 4. MIT Empirical Survey Highlights (Appendix C)");
    d.mitFramework.surveyHighlights.forEach(sh => {
      lines.push(`- **${sh.metric}** — ${sh.label} (*${sh.survey}; ${sh.anchor}*)`);
    });
    lines.push("");

    lines.push("## 5. Source Registry");
    lines.push("| Code | Category | Document | Path / Availability | Reliability Note |");
    lines.push("|---|---|---|---|---|");
    Object.values(d.sources).forEach(s => {
      const loc = s.relPath ? `\`${s.relPath}\`` : "*Internal NMEC Archive*";
      lines.push(`| ${s.code} | ${s.category} | ${s.title} | ${loc} | ${s.reliability} |`);
    });

    return lines.join("\n");
  }

  /* ========================================================================
     EVENT BINDING
     ======================================================================== */
  function bindDynamicEvents() {
    document.querySelectorAll("[data-zoom-theme]").forEach(el => {
      el.addEventListener("click", () => {
        state.activeThemeId = el.dataset.zoomTheme;
        state.view = "theme";
        window.scrollTo({ top: 0, behavior: "smooth" });
        render();
      });
    });

    document.querySelectorAll("[data-goto-view]").forEach(el => {
      el.addEventListener("click", () => {
        state.view = el.dataset.gotoView;
        window.scrollTo({ top: 0, behavior: "smooth" });
        render();
      });
    });

    document.querySelectorAll("[data-subtab]").forEach(el => {
      el.addEventListener("click", () => {
        state.activeSubtab = el.dataset.subtab;
        render();
      });
    });

    document.querySelectorAll("[data-inspect-source]").forEach(el => {
      el.addEventListener("click", () => {
        openSourceModal(el.dataset.inspectSource, el.dataset.inspectAnchor);
      });
    });

    document.querySelectorAll("[data-action='enable-edit']").forEach(el => {
      el.addEventListener("click", () => { state.editMode = true; render(); });
    });
    document.querySelectorAll("[data-action='open-export']").forEach(el => {
      el.addEventListener("click", () => document.getElementById("exportModal").classList.add("open"));
    });

    document.querySelectorAll("[data-open-add]").forEach(el => {
      el.addEventListener("click", () => openAddItemModal(el.dataset.openAdd, el.dataset.themeId));
    });

    document.querySelectorAll("[data-edit-meta]").forEach(el => {
      el.addEventListener("change", () => {
        state.data.meta[el.dataset.editMeta] = el.value.trim();
        persistData("Saved overarching thesis.");
      });
    });

    document.querySelectorAll("[data-edit-theme-field]").forEach(el => {
      el.addEventListener("change", () => {
        const t = getThemeById(el.dataset.themeId);
        t[el.dataset.editThemeField] = el.value.trim();
        persistData(`Saved RT${t.number} key message.`);
      });
    });

    document.querySelectorAll("[data-edit-item]").forEach(el => {
      el.addEventListener("change", () => {
        const t = getThemeById(el.dataset.themeId);
        const list = t[el.dataset.editItem];
        const item = list && list.find(x => x.id === el.dataset.itemId);
        if (item) {
          item[el.dataset.field] = el.value.trim();
          persistData("Saved editorial change.");
          if (el.dataset.field === "status") render();
        }
      });
    });

    const bindFilter = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(el.type === "search" ? "input" : "change", () => {
        state.filters[key] = el.value;
        render();
        if (el.type === "search") {
          const nextEl = document.getElementById(id);
          if (nextEl) { nextEl.focus(); nextEl.setSelectionRange(nextEl.value.length, nextEl.value.length); }
        }
      });
    };

    bindFilter("filterTensionTable", "tensionTable");
    bindFilter("filterTensionStatus", "tensionStatus");
    bindFilter("filterActionActor", "actionActor");
    bindFilter("filterActionTable", "actionTable");
    bindFilter("filterActionStatus", "actionStatus");
    bindFilter("filterSourceSearch", "sourceSearch");
    bindFilter("filterSourceCategory", "sourceCategory");
  }

  function bindStaticEvents() {
    document.getElementById("brandHomeBtn").addEventListener("click", () => {
      state.view = "overview";
      window.scrollTo({ top: 0, behavior: "smooth" });
      render();
    });

    document.querySelectorAll("#primaryNav .nav-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.view = btn.dataset.view;
        window.scrollTo({ top: 0, behavior: "smooth" });
        render();
      });
    });

    document.getElementById("toggleMitOverlayBtn").addEventListener("click", () => {
      state.showMitOverlay = !state.showMitOverlay;
      render();
    });

    document.getElementById("toggleEditModeBtn").addEventListener("click", () => {
      state.editMode = !state.editMode;
      showToast(state.editMode ? "Edit Mode enabled — changes auto-save locally." : "Edit Mode closed.");
      render();
    });

    const exportModal = document.getElementById("exportModal");
    document.getElementById("openExportModalBtn").addEventListener("click", () => exportModal.classList.add("open"));
    document.getElementById("closeExportModalBtn").addEventListener("click", () => exportModal.classList.remove("open"));
    document.getElementById("closeExportModalBtn2").addEventListener("click", () => exportModal.classList.remove("open"));
    exportModal.addEventListener("click", e => { if (e.target === exportModal) exportModal.classList.remove("open"); });

    document.getElementById("exportMarkdownBtn").addEventListener("click", () => {
      downloadFile("NMEC_AI_ME_Education_Draft_Position_Paper.md", buildMarkdownDraft(), "text/markdown;charset=utf-8");
      showToast("Exported source-traced Markdown draft.");
    });

    document.getElementById("exportContentJsBtn").addEventListener("click", () => {
      const js = "// Updated from NMEC Interactive Position Paper Dashboard\nwindow.NMEC_DEFAULT_DATA = " +
        JSON.stringify(state.data, null, 2) + ";\n";
      downloadFile("content.js", js, "application/javascript;charset=utf-8");
      showToast("Downloaded content.js — replace data/content.js in GitHub to publish.");
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      downloadFile("content.json", JSON.stringify(state.data, null, 2), "application/json;charset=utf-8");
      showToast("Exported content.json.");
    });

    document.getElementById("importJsonInput").addEventListener("change", e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed.meta || !Array.isArray(parsed.themes)) throw new Error("Invalid schema");
          state.data = parsed;
          persistData("Imported JSON dataset successfully.");
          exportModal.classList.remove("open");
          render();
        } catch (err) {
          showToast("Import failed: file is not a valid NMEC dashboard JSON.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("resetBaselineBtn").addEventListener("click", () => {
      if (!confirm("Reset all local browser edits back to the published baseline dataset?")) return;
      localStorage.removeItem(STORAGE_KEY);
      state.data = deepClone(window.NMEC_DEFAULT_DATA);
      state.hasLocalEdits = false;
      exportModal.classList.remove("open");
      showToast("Reset to published baseline.");
      render();
    });

    const sourceModal = document.getElementById("sourceModal");
    document.getElementById("closeSourceModalBtn").addEventListener("click", closeSourceModal);
    sourceModal.addEventListener("click", e => { if (e.target === sourceModal) closeSourceModal(); });

    const addModal = document.getElementById("addItemModal");
    document.getElementById("closeAddItemModalBtn").addEventListener("click", closeAddItemModal);
    document.getElementById("cancelAddItemBtn").addEventListener("click", closeAddItemModal);
    addModal.addEventListener("click", e => { if (e.target === addModal) closeAddItemModal(); });
    document.getElementById("addItemForm").addEventListener("submit", handleAddItemSubmit);

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        closeSourceModal();
        closeAddItemModal();
        exportModal.classList.remove("open");
      }
    });
  }

  bindStaticEvents();
  render();
})();
