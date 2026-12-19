/**
 * Controlador principal del Simulador PHVA del Modelo de Cualificación Académica (CACES).
 */

(function () {
  const MODEL = window.QUALIFICATION_MODEL;
  const STORAGE_KEY = "caces_cualificacion_phva_state_v1";

  // Estado de simulación de la institución
  const state = {
    activeDiagramId: "MACRO",
    activeView: "diagram", // 'diagram' | 'matrix' | 'dashboard'
    activeInspectorTab: "resumen", // 'resumen' | 'evaluacion' | 'evidencias'
    selectedNodeId: "m_diag",
    selectedIndicatorId: "5.1.1",
    includeArts: false,
    includeOnline: false,
    preset: "brechas",
    // Valores cuantitativos por indicador
    quantValues: {},
    // Utilidades por Elemento Fundamental (1, 0.7, 0.35, 0)
    efRatings: {},
    // Evidencias verificadas { evId: boolean }
    evidenceChecks: {},
    // Estado del motor de simulación de flujo Bizagi
    sim: {
      running: false,
      timer: null,
      speedMs: 1200,
      currentNodeId: null,
      activeEdgeId: null,
      visitedNodes: new Set(),
      visitedEdges: new Set(),
      stepsCount: 0
    }
  };

  let renderer = null;

  // ---------- Inicialización y Presets ----------
  function getAllIndicators() {
    const list = [];
    MODEL.criteria.forEach((c) => {
      c.indicators.forEach((ind) => {
        list.push({ ...ind, criterionId: c.id, criterionName: c.name, criterionColor: c.color });
      });
    });
    return list;
  }

  function isIndicatorApplicable(ind) {
    if (ind.conditional === "arts" && !state.includeArts) return false;
    if (ind.conditional === "online" && !state.includeOnline) return false;
    return true;
  }

  function applyPreset(presetName) {
    state.preset = presetName;
    const allInds = getAllIndicators();

    allInds.forEach((ind) => {
      // Variables cuantitativas
      if (ind.formulaVars) {
        state.quantValues[ind.id] = state.quantValues[ind.id] || {};
        ind.formulaVars.forEach((v) => {
          state.quantValues[ind.id][v.key] = v.defaultVal;
        });
      }
      if (ind.supportIndicator && ind.supportIndicator.vars) {
        state.quantValues[ind.id] = state.quantValues[ind.id] || {};
        ind.supportIndicator.vars.forEach((v) => {
          state.quantValues[ind.id][v.key] = v.defaultVal;
        });
      }

      // Ajustes según escenario
      if (presetName === "optimo") {
        if (ind.id === "5.2.1") state.quantValues[ind.id] = { PFPEI: 15, TP: 20 }; // 75%
        if (ind.id === "5.2.2") state.quantValues[ind.id] = { PMTTPE: 10, NMT: 4, NTP: 6 }; // 100%
        if (ind.id === "5.2.3") state.quantValues[ind.id] = { NT: 14, NTC: 12, NMT: 4 }; // 87.5%
        if (ind.id === "5.2.4") state.quantValues[ind.id] = { MSE: 260000, NTC: 12, NMT: 4 }; // $1,547
        if (ind.id === "5.3.1") state.quantValues[ind.id] = { NPEAV: 40, NAM: 40 }; // 100%
        if (ind.id === "5.3.2") state.quantValues[ind.id] = { NLT: 3, NF: 4, NCL: 5, NG: 6, NTC: 12, NMT: 4, NTP: 4 }; // 1.93
        if (ind.id === "Anexo1") state.quantValues[ind.id] = { PFPECA: 8, TP: 20 }; // 40%
      } else if (presetName === "brechas") {
        if (ind.id === "5.2.1") state.quantValues[ind.id] = { PFPEI: 9, TP: 20 }; // 45% (Cuasi)
        if (ind.id === "5.2.2") state.quantValues[ind.id] = { PMTTPE: 8, NMT: 4, NTP: 6 }; // 80% (Cuasi)
        if (ind.id === "5.2.3") state.quantValues[ind.id] = { NT: 9, NTC: 12, NMT: 4 }; // 56.25%
        if (ind.id === "5.2.4") state.quantValues[ind.id] = { MSE: 215000, NTC: 12, NMT: 4 }; // $1,279 (Sat)
        if (ind.id === "5.3.1") state.quantValues[ind.id] = { NPEAV: 34, NAM: 40 }; // 85% (Cuasi)
        if (ind.id === "5.3.2") state.quantValues[ind.id] = { NLT: 1, NF: 2, NCL: 3, NG: 4, NTC: 12, NMT: 4, NTP: 4 }; // 0.93 (Cuasi)
        if (ind.id === "Anexo1") state.quantValues[ind.id] = { PFPECA: 4, TP: 20 }; // 20%
      } else if (presetName === "critico") {
        if (ind.id === "5.2.1") state.quantValues[ind.id] = { PFPEI: 5, TP: 20 }; // 25% (Poco)
        if (ind.id === "5.2.2") state.quantValues[ind.id] = { PMTTPE: 6, NMT: 4, NTP: 6 }; // 60% (Def)
        if (ind.id === "5.2.3") state.quantValues[ind.id] = { NT: 4, NTC: 12, NMT: 4 }; // 25%
        if (ind.id === "5.2.4") state.quantValues[ind.id] = { MSE: 165000, NTC: 12, NMT: 4 }; // $982 (Poco)
        if (ind.id === "5.3.1") state.quantValues[ind.id] = { NPEAV: 26, NAM: 40 }; // 65% (Def)
        if (ind.id === "5.3.2") state.quantValues[ind.id] = { NLT: 0, NF: 1, NCL: 2, NG: 4, NTC: 12, NMT: 4, NTP: 4 }; // 0.50 (Def)
        if (ind.id === "Anexo1") state.quantValues[ind.id] = { PFPECA: 2, TP: 20 }; // 10%
      }

      // Elementos fundamentales
      if (ind.fundamentalElements) {
        ind.fundamentalElements.forEach((ef, idx) => {
          if (presetName === "optimo") {
            state.efRatings[ef.id] = 1;
          } else if (presetName === "brechas") {
            state.efRatings[ef.id] = idx % 3 === 1 ? 0.7 : (idx % 4 === 3 ? 0.35 : 1);
          } else if (presetName === "critico") {
            state.efRatings[ef.id] = idx % 2 === 0 ? 0.35 : 0;
          }
        });
      }

      // Evidencias
      if (ind.evidences) {
        ind.evidences.forEach((ev, idx) => {
          if (presetName === "optimo") state.evidenceChecks[ev.id] = true;
          else if (presetName === "brechas") state.evidenceChecks[ev.id] = idx % 2 === 0;
          else if (presetName === "critico") state.evidenceChecks[ev.id] = idx === 0;
        });
      }
    });

    saveState();
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.quantValues && parsed.efRatings) {
          state.quantValues = parsed.quantValues;
          state.efRatings = parsed.efRatings;
          state.evidenceChecks = parsed.evidenceChecks || {};
          state.includeArts = Boolean(parsed.includeArts);
          state.includeOnline = Boolean(parsed.includeOnline);
          state.preset = parsed.preset || "custom";
          return;
        }
      }
    } catch (_) {}
    applyPreset("brechas");
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        quantValues: state.quantValues,
        efRatings: state.efRatings,
        evidenceChecks: state.evidenceChecks,
        includeArts: state.includeArts,
        includeOnline: state.includeOnline,
        preset: state.preset
      }));
    } catch (_) {}
  }

  // ---------- Motor de Cálculo CACES ----------
  function evaluateQuantitative(ind) {
    const v = state.quantValues[ind.id] || {};
    let value = 0;

    if (ind.id === "5.2.1") {
      value = v.TP > 0 ? (100 * v.PFPEI) / v.TP : 0;
    } else if (ind.id === "5.2.2") {
      const denom = (Number(v.NMT) || 0) + (Number(v.NTP) || 0);
      value = denom > 0 ? (100 * v.PMTTPE) / denom : 0;
    } else if (ind.id === "5.2.4") {
      const denom = (Number(v.NTC) || 0) + 0.5 * (Number(v.NMT) || 0);
      value = denom > 0 ? ((1 / 12) * v.MSE) / denom : 0;
    } else if (ind.id === "5.3.1") {
      value = v.NAM > 0 ? (100 * v.NPEAV) / v.NAM : 0;
    } else if (ind.id === "5.3.2") {
      const num = 4 * (Number(v.NLT) || 0) + 1.5 * (Number(v.NF) || 0) + (Number(v.NCL) || 0) + (Number(v.NG) || 0);
      const denom = (Number(v.NTC) || 0) + 0.5 * (Number(v.NMT) || 0) + 0.25 * (Number(v.NTP) || 0);
      value = denom > 0 ? num / denom : 0;
    } else if (ind.id === "Anexo1") {
      value = v.TP > 0 ? (100 * v.PFPECA) / v.TP : 0;
    }

    let matchedRow = ind.valuationTable[ind.valuationTable.length - 1];
    for (const row of ind.valuationTable) {
      if (row.min === 100 && value >= 100) {
        matchedRow = row;
        break;
      }
      if (value >= row.min && value < row.max) {
        matchedRow = row;
        break;
      }
    }

    const catObj = MODEL.meta.categories.find((c) => c.utility === matchedRow.utility) || MODEL.meta.categories[3];
    return {
      rawValue: value,
      utility: matchedRow.utility,
      category: matchedRow.category,
      color: catObj.color,
      badge: catObj.badge
    };
  }

  function evaluateQualitative(ind) {
    const efs = ind.fundamentalElements || [];
    let utilitySum = 0;
    efs.forEach((ef) => {
      const r = state.efRatings[ef.id] !== undefined ? Number(state.efRatings[ef.id]) : 0;
      utilitySum += ef.weight * r;
    });
    const utility = Math.min(1, Math.max(0, Math.round(utilitySum * 10000) / 10000));

    let catObj = MODEL.meta.categories[3];
    if (utility >= 0.85) catObj = MODEL.meta.categories[0];
    else if (utility >= 0.7) catObj = MODEL.meta.categories[1];
    else if (utility >= 0.35) catObj = MODEL.meta.categories[2];

    let supportVal = null;
    if (ind.supportIndicator) {
      const v = state.quantValues[ind.id] || {};
      const denom = (Number(v.NTC) || 0) + (Number(v.NMT) || 0);
      supportVal = denom > 0 ? (100 * (Number(v.NT) || 0)) / denom : 0;
    }

    return {
      utility,
      category: catObj.label,
      color: catObj.color,
      badge: catObj.badge,
      supportVal
    };
  }

  function evaluateIndicator(ind) {
    if (ind.type === "Cuantitativo") return evaluateQuantitative(ind);
    return evaluateQualitative(ind);
  }

  function evaluateCriterion(criterionId) {
    const criterion = MODEL.criteria.find((c) => c.id === criterionId);
    if (!criterion) return { utility: 0, applicableCount: 0, color: "#64748b", label: "N/A" };
    const applicable = criterion.indicators.filter(isIndicatorApplicable);
    if (applicable.length === 0) return { utility: 1, applicableCount: 0, color: "#64748b", label: "No aplica" };

    const sum = applicable.reduce((acc, ind) => acc + evaluateIndicator(ind).utility, 0);
    const avg = sum / applicable.length;
    let catObj = MODEL.meta.categories[3];
    if (avg >= 0.85) catObj = MODEL.meta.categories[0];
    else if (avg >= 0.7) catObj = MODEL.meta.categories[1];
    else if (avg >= 0.35) catObj = MODEL.meta.categories[2];

    return { utility: avg, applicableCount: applicable.length, color: catObj.color, label: catObj.label };
  }

  function evaluateGlobal() {
    const applicable = getAllIndicators().filter(isIndicatorApplicable);
    if (applicable.length === 0) return { utility: 0, evDone: 0, evTotal: 0 };
    const sum = applicable.reduce((acc, ind) => acc + evaluateIndicator(ind).utility, 0);

    let evDone = 0;
    let evTotal = 0;
    applicable.forEach((ind) => {
      (ind.evidences || []).forEach((ev) => {
        evTotal++;
        if (state.evidenceChecks[ev.id]) evDone++;
      });
    });

    return {
      utility: sum / applicable.length,
      evDone,
      evTotal,
      applicableCount: applicable.length
    };
  }

  // ---------- Renderizado de Navegación y Topbar ----------
  function renderNavigation() {
    const nav = document.getElementById("criteriaNav");
    const globalEval = evaluateGlobal();
    const globalPct = (globalEval.utility * 100).toFixed(1);
    const globalEl = document.getElementById("globalScoreVal");
    globalEl.textContent = `${globalPct}%`;
    globalEl.style.color = globalEval.utility >= 0.7 ? "#34d399" : (globalEval.utility >= 0.4 ? "#fbbf24" : "#f87171");

    const items = [
      {
        id: "MACRO",
        title: "Vista Global: Macroproceso PHVA",
        score: globalEval.utility,
        color: globalEval.utility >= 0.7 ? "#10b981" : (globalEval.utility >= 0.4 ? "#f59e0b" : "#ef4444"),
        sub: `${globalEval.applicableCount} indicadores activos · ${globalEval.evDone}/${globalEval.evTotal} evidencias`
      }
    ];

    MODEL.criteria.forEach((c) => {
      const ev = evaluateCriterion(c.id);
      items.push({
        id: c.id,
        title: c.shortName,
        score: ev.applicableCount > 0 ? ev.utility : null,
        color: ev.color,
        sub: ev.applicableCount > 0 ? `${ev.applicableCount} indic. · ${ev.label}` : "Desactivado (Artes/Online)"
      });
    });

    nav.innerHTML = items.map((item) => {
      const activeClass = state.activeDiagramId === item.id ? "active" : "";
      const pctText = item.score === null ? "N/A" : `${Math.round(item.score * 100)}%`;
      const widthPct = item.score === null ? 0 : Math.round(item.score * 100);
      return `
        <button class="nav-item ${activeClass}" data-diag="${item.id}">
          <div class="nav-item-top">
            <span class="nav-item-title">${item.title}</span>
            <span class="nav-item-score" style="background:${item.color}20;color:${item.color};">${pctText}</span>
          </div>
          <div class="nav-progress-track">
            <div class="nav-progress-fill" style="width:${widthPct}%;background:${item.color};"></div>
          </div>
          <div style="font-size:10.5px;color:var(--text-light);">${item.sub}</div>
        </button>
      `;
    }).join("");

    nav.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchDiagram(btn.dataset.diag);
      });
    });
  }

  function switchDiagram(diagramId) {
    stopSimulation();
    state.activeDiagramId = diagramId;
    const diagram = MODEL.diagrams[diagramId];
    if (diagram && diagram.nodes.length > 0) {
      const firstTask = diagram.nodes.find((n) => n.indicatorId) || diagram.nodes[0];
      state.selectedNodeId = firstTask.id;
      if (firstTask.indicatorId) state.selectedIndicatorId = firstTask.indicatorId;
    }
    document.getElementById("diagramTitleTag").textContent = diagram.title;
    renderNavigation();
    renderActiveDiagram(true);
    renderInspector();
    if (state.activeView === "matrix") renderMatrixView();
    if (state.activeView === "dashboard") renderDashboardView();
  }

  function renderActiveDiagram(fit = false) {
    const diagram = MODEL.diagrams[state.activeDiagramId];
    if (!diagram || !renderer) return;
    renderer.render(diagram, {
      selectedNodeId: state.selectedNodeId,
      activeSimNodeId: state.sim.currentNodeId,
      activeSimEdgeId: state.sim.activeEdgeId,
      visitedNodeIds: state.sim.visitedNodes,
      visitedEdgeIds: state.sim.visitedEdges
    });
    if (fit) renderer.fitToContainer();
  }

  // ---------- Inspector Interactivo ----------
  function getIndicatorById(id) {
    return getAllIndicators().find((i) => i.id === id) || null;
  }

  function renderInspector() {
    const diagram = MODEL.diagrams[state.activeDiagramId];
    const node = diagram?.nodes.find((n) => n.id === state.selectedNodeId) || null;
    const ind = getIndicatorById(node?.indicatorId || state.selectedIndicatorId) || getAllIndicators()[0];

    const header = document.getElementById("inspectorHeader");
    const laneMeta = node ? MODEL.meta.phvaPhases[node.lane] : MODEL.meta.phvaPhases.P;
    const lanePillClass = `pill-${(laneMeta.code || "P").toLowerCase()}`;
    const evalRes = evaluateIndicator(ind);

    header.innerHTML = `
      <div class="kicker">
        <span class="pill ${lanePillClass}">${laneMeta.code} · ${laneMeta.name}</span>
        <span class="pill" style="background:#e2e8f0;color:#334155;">${ind.code} · ${ind.type}</span>
        <span class="pill ${evalRes.badge}">${evalRes.category} (${(evalRes.utility * 100).toFixed(0)}%)</span>
      </div>
      <h2>${node ? node.label.replace(/\n/g, " ") : ind.name}</h2>
      <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px;">
        Indicador vinculado: <strong>${ind.code} ${ind.name}</strong>
      </div>
    `;

    // Selector de indicadores del criterio si el diagrama tiene varios
    const criterion = MODEL.criteria.find((c) => c.id === ind.criterionId);
    let switcherHtml = "";
    if (criterion && criterion.indicators.length > 1) {
      switcherHtml = `
        <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:2px;">
          ${criterion.indicators.map((ci) => `
            <button class="btn ${ci.id === ind.id ? "btn-primary" : ""}" style="padding:3px 8px;font-size:11px;" data-switch-ind="${ci.id}">
              ${ci.code}
            </button>
          `).join("")}
        </div>
      `;
    }

    const body = document.getElementById("inspectorBody");

    if (state.activeInspectorTab === "resumen") {
      body.innerHTML = `
        ${switcherHtml}
        ${node && node.phvaNote ? `
          <div class="info-block" style="border-left:4px solid ${laneMeta.color};">
            <h4>Orientación PHVA del Nodo</h4>
            <p>${node.phvaNote}</p>
          </div>
        ` : ""}
        <div class="info-block">
          <h4>Estándar del Modelo CACES</h4>
          <p>${ind.standard}</p>
        </div>
        <div class="info-block">
          <h4>Descripción Metodológica</h4>
          <p>${ind.description}</p>
        </div>
        ${ind.highlights ? `
          <div class="info-block">
            <h4>Puntos Clave de Cumplimiento</h4>
            <ul>${ind.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
          </div>
        ` : ""}
        <div class="info-block">
          <h4>Período de Evaluación</h4>
          <p>${ind.period}</p>
        </div>
      `;
    } else if (state.activeInspectorTab === "evaluacion") {
      body.innerHTML = switcherHtml + renderEvaluationTab(ind, evalRes);
      bindEvaluationListeners(ind);
    } else if (state.activeInspectorTab === "evidencias") {
      const evs = ind.evidences || [];
      const done = evs.filter((e) => state.evidenceChecks[e.id]).length;
      body.innerHTML = `
        ${switcherHtml}
        <div class="info-block" style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <h4>Verificación de Evidencias</h4>
            <p><strong>${done} de ${evs.length}</strong> evidencias listas</p>
          </div>
          <button class="btn" id="btnToggleAllEv">${done === evs.length ? "Desmarcar todas" : "Marcar todas"}</button>
        </div>
        ${evs.map((ev) => {
          const checked = Boolean(state.evidenceChecks[ev.id]);
          const chClass = ev.channel === "SIIES" ? "pill-siies" : (ev.channel === "Visita in situ" ? "pill-insitu" : "pill-mixto");
          return `
            <label class="ev-item ${checked ? "checked" : ""}">
              <input type="checkbox" data-ev-id="${ev.id}" ${checked ? "checked" : ""} />
              <div style="flex:1;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;gap:6px;">
                  <strong style="font-size:12px;">${ev.code}</strong>
                  <span class="pill ${chClass}">${ev.channel}</span>
                </div>
                <div style="font-size:12px;line-height:1.4;color:var(--text-main);">${ev.text}</div>
              </div>
            </label>
          `;
        }).join("")}
      `;
      body.querySelectorAll("input[data-ev-id]").forEach((cb) => {
        cb.addEventListener("change", () => {
          state.evidenceChecks[cb.dataset.evId] = cb.checked;
          saveState();
          refreshAll();
        });
      });
      const toggleBtn = document.getElementById("btnToggleAllEv");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          const markAll = done !== evs.length;
          evs.forEach((e) => { state.evidenceChecks[e.id] = markAll; });
          saveState();
          refreshAll();
        });
      }
    }

    body.querySelectorAll("[data-switch-ind]").forEach((b) => {
      b.addEventListener("click", () => {
        state.selectedIndicatorId = b.dataset.switchInd;
        // Sincronizar con un nodo del diagrama si existe
        const matchNode = diagram?.nodes.find((n) => n.indicatorId === state.selectedIndicatorId);
        if (matchNode) state.selectedNodeId = matchNode.id;
        renderActiveDiagram(false);
        renderInspector();
      });
    });
  }

  function renderEvaluationTab(ind, evalRes) {
    if (ind.type === "Cuantitativo") {
      const vals = state.quantValues[ind.id] || {};
      const unitStr = ind.unit === "USD"
        ? `USD ${evalRes.rawValue.toLocaleString("es-EC", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
        : `${evalRes.rawValue.toFixed(2)} ${ind.unit}`;

      return `
        <div class="formula-box">
          <div style="font-size:10.5px;color:#94a3b8;margin-bottom:3px;">FÓRMULA OFICIAL</div>
          <div>${ind.formula}</div>
        </div>
        <div class="formula-result-banner">
          <div>
            <div style="font-size:11px;color:var(--text-light);">Resultado Simulado</div>
            <div style="font-size:19px;font-weight:800;color:${evalRes.color};">${unitStr}</div>
          </div>
          <div style="text-align:right;">
            <span class="pill ${evalRes.badge}">${evalRes.category}</span>
            <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">Utilidad: <strong>${evalRes.utility}</strong></div>
          </div>
        </div>
        <div class="info-block">
          <h4>Variables de Entrada (Simulación en Vivo)</h4>
          ${ind.formulaVars.map((v) => `
            <div class="var-input-row">
              <label>
                <span>${v.label}</span>
                <strong>${vals[v.key] ?? v.defaultVal}</strong>
              </label>
              <input type="number" data-qvar="${v.key}" min="${v.min}" max="${v.max}" step="${v.step}" value="${vals[v.key] ?? v.defaultVal}" />
            </div>
          `).join("")}
        </div>
        <div class="info-block">
          <h4>Método de Valoración</h4>
          <table class="mini-table">
            <thead><tr><th>Rango</th><th>Categoría</th><th>Utilidad</th></tr></thead>
            <tbody>
              ${ind.valuationTable.map((row) => `
                <tr style="${row.utility === evalRes.utility && row.category === evalRes.category ? "background:#eff6ff;font-weight:700;" : ""}">
                  <td>${row.range}</td>
                  <td>${row.category}</td>
                  <td>${row.utility}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    // Cualitativo (Anexo 3)
    const efs = ind.fundamentalElements || [];
    const vals = state.quantValues[ind.id] || {};
    return `
      <div class="formula-result-banner" style="margin-top:0;">
        <div>
          <div style="font-size:11px;color:var(--text-light);">Utilidad del Indicador (Anexo 3)</div>
          <div style="font-size:20px;font-weight:800;color:${evalRes.color};">${evalRes.utility.toFixed(3)} / 1.000</div>
        </div>
        <div style="text-align:right;">
          <span class="pill ${evalRes.badge}">${evalRes.category}</span>
          <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">${efs.length} Elementos Fundamentales</div>
        </div>
      </div>

      ${ind.supportIndicator ? `
        <div class="info-block">
          <h4>${ind.supportIndicator.label}</h4>
          <div class="formula-box" style="margin-bottom:8px;">${ind.supportIndicator.formula} → <strong>${evalRes.supportVal.toFixed(1)}%</strong></div>
          ${ind.supportIndicator.vars.map((v) => `
            <div class="var-input-row">
              <label><span>${v.label}</span><strong>${vals[v.key] ?? v.defaultVal}</strong></label>
              <input type="number" data-qvar="${v.key}" min="${v.min}" max="${v.max}" step="${v.step}" value="${vals[v.key] ?? v.defaultVal}" />
            </div>
          `).join("")}
        </div>
      ` : ""}

      <div>
        <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:var(--text-light);margin-bottom:6px;">
          Elementos Fundamentales (Orden Descendente)
        </div>
        ${efs.map((ef) => {
          const cur = state.efRatings[ef.id] !== undefined ? Number(state.efRatings[ef.id]) : 0;
          const contrib = (ef.weight * cur).toFixed(3);
          return `
            <div class="ef-item">
              <div class="ef-head">
                <strong>${ef.code} <span style="font-weight:500;color:var(--text-light);">(Val. Posición: ${ef.posValue})</span></strong>
                <span class="ef-weight">Peso: ${(ef.weight * 100).toFixed(1)}% · Aporte: ${contrib}</span>
              </div>
              <div class="ef-text">${ef.text}</div>
              <div class="ef-rating-group">
                ${[
                  { u: 1, lbl: "Sat (1)", cls: "active-1" },
                  { u: 0.7, lbl: "Cuasi (0.7)", cls: "active-07" },
                  { u: 0.35, lbl: "Poco (0.35)", cls: "active-035" },
                  { u: 0, lbl: "Def (0)", cls: "active-0" }
                ].map((opt) => `
                  <button class="ef-rate-btn ${cur === opt.u ? opt.cls : ""}" data-ef-id="${ef.id}" data-ef-val="${opt.u}">
                    ${opt.lbl}
                  </button>
                `).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function bindEvaluationListeners(ind) {
    const body = document.getElementById("inspectorBody");
    body.querySelectorAll("input[data-qvar]").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.quantValues[ind.id] = state.quantValues[ind.id] || {};
        state.quantValues[ind.id][inp.dataset.qvar] = Number(inp.value) || 0;
        state.preset = "custom";
        document.getElementById("presetSelect").value = "custom";
        saveState();
        refreshAll();
      });
    });

    body.querySelectorAll("button[data-ef-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.efRatings[btn.dataset.efId] = Number(btn.dataset.efVal);
        state.preset = "custom";
        document.getElementById("presetSelect").value = "custom";
        saveState();
        refreshAll();
      });
    });
  }

  // ---------- Vistas Alternativas: Matriz y Tablero ----------
  function renderMatrixView() {
    const container = document.getElementById("viewMatrix");
    const inds = getAllIndicators().filter(isIndicatorApplicable);

    container.innerHTML = `
      <div style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div>
          <h2 style="font-size:17px;">Matriz Interactiva de Indicadores, Estándares y Fórmulas</h2>
          <p style="font-size:12.5px;color:var(--text-muted);">Haz clic en cualquier tarjeta para simular sus variables, valorar elementos fundamentales o abrir su diagrama PHVA.</p>
        </div>
      </div>
      <div class="matrix-grid">
        ${inds.map((ind) => {
          const ev = evaluateIndicator(ind);
          const evDone = (ind.evidences || []).filter((e) => state.evidenceChecks[e.id]).length;
          const evTot = (ind.evidences || []).length;
          const metricStr = ind.type === "Cuantitativo"
            ? (ind.unit === "USD" ? `USD ${ev.rawValue.toFixed(0)}` : `${ev.rawValue.toFixed(1)} ${ind.unit}`)
            : `Utilidad ${ev.utility.toFixed(2)}`;
          return `
            <div class="indicator-card" data-card-ind="${ind.id}" data-card-crit="${ind.criterionId}">
              <div class="indicator-card-head">
                <div>
                  <span class="pill" style="background:${ind.criterionColor}18;color:${ind.criterionColor};margin-bottom:4px;">${ind.code} · ${ind.type}</span>
                  <h3 style="font-size:13.5px;line-height:1.3;">${ind.name}</h3>
                </div>
                <span class="pill ${ev.badge}">${ev.category}</span>
              </div>
              <p style="font-size:12px;color:var(--text-muted);line-height:1.4;">${ind.standard}</p>
              ${ind.formula ? `<div class="formula-box" style="font-size:11px;padding:7px 9px;">${ind.formula}</div>` : ""}
              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px;border-top:1px solid var(--border);font-size:11.5px;">
                <strong>Valor: ${metricStr}</strong>
                <span style="color:var(--text-light);">Evidencias: ${evDone}/${evTot}</span>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;

    container.querySelectorAll(".indicator-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedIndicatorId = card.dataset.cardInd;
        state.activeInspectorTab = "evaluacion";
        document.querySelectorAll(".insp-tab").forEach((t) => {
          t.classList.toggle("active", t.dataset.tab === "evaluacion");
        });
        renderInspector();
      });
    });
  }

  function renderDashboardView() {
    const container = document.getElementById("viewDashboard");
    const g = evaluateGlobal();
    const applicable = getAllIndicators().filter(isIndicatorApplicable);
    const satCount = applicable.filter((i) => evaluateIndicator(i).utility >= 0.7).length;
    const gapCount = applicable.length - satCount;

    container.innerHTML = `
      <h2 style="font-size:17px;margin-bottom:12px;">Tablero de Cumplimiento y Brechas PHVA</h2>
      <div class="dash-kpis">
        <div class="kpi-card">
          <div class="kpi-sub">Índice Global de Cualificación</div>
          <div class="kpi-num" style="color:${g.utility >= 0.7 ? "var(--sat)" : "var(--poco)"};">${(g.utility * 100).toFixed(1)}%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-sub">Indicadores Satisfactorios / Cuasi</div>
          <div class="kpi-num" style="color:var(--sat);">${satCount} / ${applicable.length}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-sub">Indicadores con Brechas (Actuar)</div>
          <div class="kpi-num" style="color:${gapCount > 0 ? "var(--def)" : "var(--sat)"};">${gapCount}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-sub">Evidencias Verificadas (SIIES / In situ)</div>
          <div class="kpi-num" style="color:var(--primary);">${g.evDone} / ${g.evTotal}</div>
        </div>
      </div>

      <div class="info-block" style="background:#fff;margin-bottom:14px;">
        <h4>Desempeño por Criterio del Modelo</h4>
        <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">
          ${MODEL.criteria.map((c) => {
            const ev = evaluateCriterion(c.id);
            if (ev.applicableCount === 0) return "";
            const pct = Math.round(ev.utility * 100);
            return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px;">
                  <strong>${c.name}</strong>
                  <span style="color:${ev.color};font-weight:800;">${pct}% · ${ev.label}</span>
                </div>
                <div class="nav-progress-track" style="height:9px;">
                  <div class="nav-progress-fill" style="width:${pct}%;background:${ev.color};"></div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="info-block" style="background:#fff;">
        <h4>Acciones Prioritarias de Mejora (Fase A — Actuar)</h4>
        <ul style="margin-top:6px;">
          ${applicable
            .map((ind) => ({ ind, ev: evaluateIndicator(ind) }))
            .filter((x) => x.ev.utility < 0.7)
            .map((x) => `
              <li>
                <strong>${x.ind.code} ${x.ind.name}</strong> (${x.ev.category}, utilidad ${x.ev.utility.toFixed(2)}):
                Incorporar acciones correctivas en PEDI/POA y verificar evidencias antes de la postulación en SIIES.
              </li>
            `).join("") || "<li>Todos los indicadores aplicables alcanzan nivel Cuasi Satisfactorio o Satisfactorio (>= 0.70).</li>"}
        </ul>
      </div>
    `;
  }

  // ---------- Motor de Simulación de Flujo Bizagi ----------
  function evaluateGatewayDecision(node) {
    if (node.conditionType === "macro_cond") {
      return state.includeArts || state.includeOnline ? "conditional" : "default";
    }
    if (node.conditionType === "global_pass") {
      const g = evaluateGlobal();
      return g.utility >= 0.7 ? "pass" : "fail";
    }
    if (node.conditionType === "criterion_pass") {
      const c = evaluateCriterion(node.criterionTarget);
      return c.utility >= 0.7 ? "pass" : "fail";
    }
    return "pass";
  }

  function stepSimulation() {
    const diagram = MODEL.diagrams[state.activeDiagramId];
    if (!diagram) return;

    if (!state.sim.currentNodeId) {
      const startNode = diagram.nodes.find((n) => n.type === "start") || diagram.nodes[0];
      state.sim.currentNodeId = startNode.id;
      state.sim.visitedNodes = new Set([startNode.id]);
      state.sim.visitedEdges = new Set();
      state.sim.activeEdgeId = null;
      state.sim.stepsCount = 1;
      state.selectedNodeId = startNode.id;
      updateSimBanner(startNode, null);
      renderActiveDiagram(false);
      renderInspector();
      return;
    }

    const currNode = diagram.nodes.find((n) => n.id === state.sim.currentNodeId);
    if (!currNode) {
      stopSimulation();
      return;
    }

    if (currNode.type === "end") {
      updateSimBanner(currNode, "Flujo PHVA completado satisfactoriamente en el modelo.");
      stopSimulation();
      return;
    }

    const outgoing = diagram.edges.filter((e) => e.from === currNode.id);
    if (outgoing.length === 0) {
      stopSimulation();
      return;
    }

    let chosenEdge = outgoing[0];
    let decisionMsg = null;

    if (currNode.type === "gateway") {
      const branch = evaluateGatewayDecision(currNode);
      chosenEdge = outgoing.find((e) => e.branch === branch) || outgoing[0];
      decisionMsg = `Compuerta "${currNode.label.replace(/\n/g, " ")}" evaluada → Ruta: ${chosenEdge.label || branch}`;
    }

    // Evitar bucles infinitos en simulación automática si vuelve a Planificar tras Actuar
    if (state.sim.stepsCount > 14) {
      updateSimBanner(currNode, "Ciclo PHVA de mejora continua completado (retroalimentación a Planificar).");
      stopSimulation();
      return;
    }

    const nextNode = diagram.nodes.find((n) => n.id === chosenEdge.to);
    if (!nextNode) {
      stopSimulation();
      return;
    }

    state.sim.activeEdgeId = chosenEdge.id;
    state.sim.visitedEdges.add(chosenEdge.id);
    state.sim.currentNodeId = nextNode.id;
    state.sim.visitedNodes.add(nextNode.id);
    state.sim.stepsCount += 1;
    state.selectedNodeId = nextNode.id;
    if (nextNode.indicatorId) state.selectedIndicatorId = nextNode.indicatorId;

    updateSimBanner(nextNode, decisionMsg);
    renderActiveDiagram(false);
    renderInspector();
  }

  function updateSimBanner(node, extraMsg) {
    const banner = document.getElementById("simBannerText");
    const lane = MODEL.meta.phvaPhases[node.lane];
    const ind = node.indicatorId ? getIndicatorById(node.indicatorId) : null;
    const ev = ind ? evaluateIndicator(ind) : null;
    const statusText = ev ? ` · Estado actual: <strong>${ev.category} (${Math.round(ev.utility * 100)}%)</strong>` : "";

    banner.innerHTML = `
      <strong>[${lane.code} · ${lane.name}]</strong> ${node.label.replace(/\n/g, " ")}${statusText}
      ${extraMsg ? `<br><span style="color:#cbd5e1;">${extraMsg}</span>` : ""}
    `;
  }

  function startSimulation() {
    if (state.sim.running) {
      stopSimulation();
      return;
    }
    state.sim.running = true;
    document.getElementById("btnSimPlay").textContent = "⏸ Pausar";
    stepSimulation();
    state.sim.timer = setInterval(stepSimulation, state.sim.speedMs);
  }

  function stopSimulation() {
    state.sim.running = false;
    if (state.sim.timer) {
      clearInterval(state.sim.timer);
      state.sim.timer = null;
    }
    const btn = document.getElementById("btnSimPlay");
    if (btn) btn.textContent = "▶ Simular Flujo";
  }

  function resetSimulation() {
    stopSimulation();
    state.sim.currentNodeId = null;
    state.sim.activeEdgeId = null;
    state.sim.visitedNodes = new Set();
    state.sim.visitedEdges = new Set();
    state.sim.stepsCount = 0;
    document.getElementById("simBannerText").innerHTML =
      "Simulación reiniciada. Pulsa <strong>▶ Simular Flujo</strong> o <strong>⏭ Paso</strong> para recorrer el proceso PHVA.";
    renderActiveDiagram(false);
  }

  function refreshAll() {
    renderNavigation();
    renderActiveDiagram(false);
    renderInspector();
    if (state.activeView === "matrix") renderMatrixView();
    if (state.activeView === "dashboard") renderDashboardView();
  }

  // ---------- Eventos Globales ----------
  function initUI() {
    const svg = document.getElementById("bpmnCanvas");
    renderer = new BizagiBpmnRenderer(svg, {
      onNodeSelect: (node) => {
        state.selectedNodeId = node.id;
        if (node.indicatorId) state.selectedIndicatorId = node.indicatorId;
        renderActiveDiagram(false);
        renderInspector();
      },
      getNodeStatus: (node) => {
        if (!node.indicatorId) return null;
        const ind = getIndicatorById(node.indicatorId);
        if (!ind) return null;
        return evaluateIndicator(ind);
      }
    });

    // Toggles Artes / Online & Presets
    const presetSel = document.getElementById("presetSelect");
    const artsCb = document.getElementById("toggleArts");
    const onlineCb = document.getElementById("toggleOnline");

    presetSel.value = state.preset;
    artsCb.checked = state.includeArts;
    onlineCb.checked = state.includeOnline;

    presetSel.addEventListener("change", () => {
      if (presetSel.value !== "custom") {
        applyPreset(presetSel.value);
        refreshAll();
      }
    });

    artsCb.addEventListener("change", () => {
      state.includeArts = artsCb.checked;
      saveState();
      refreshAll();
    });

    onlineCb.addEventListener("change", () => {
      state.includeOnline = onlineCb.checked;
      saveState();
      refreshAll();
    });

    // View tabs (Diagrama / Matriz / Tablero)
    document.querySelectorAll(".view-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeView = tab.dataset.view;
        document.querySelectorAll(".view-tab").forEach((t) => t.classList.toggle("active", t === tab));

        const vDiag = document.getElementById("viewDiagram");
        const vMat = document.getElementById("viewMatrix");
        const vDash = document.getElementById("viewDashboard");
        const simTb = document.getElementById("simToolbar");
        const zoomTb = document.getElementById("zoomToolbar");

        vDiag.style.display = state.activeView === "diagram" ? "block" : "none";
        vMat.classList.toggle("active", state.activeView === "matrix");
        vDash.classList.toggle("active", state.activeView === "dashboard");
        simTb.style.display = state.activeView === "diagram" ? "flex" : "none";
        zoomTb.style.display = state.activeView === "diagram" ? "flex" : "none";

        if (state.activeView === "diagram") renderActiveDiagram(true);
        if (state.activeView === "matrix") renderMatrixView();
        if (state.activeView === "dashboard") renderDashboardView();
      });
    });

    // Inspector tabs
    document.querySelectorAll(".insp-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.activeInspectorTab = tab.dataset.tab;
        document.querySelectorAll(".insp-tab").forEach((t) => t.classList.toggle("active", t === tab));
        renderInspector();
      });
    });

    // Simulation controls
    document.getElementById("btnSimPlay").addEventListener("click", startSimulation);
    document.getElementById("btnSimStep").addEventListener("click", () => {
      stopSimulation();
      stepSimulation();
    });
    document.getElementById("btnSimReset").addEventListener("click", resetSimulation);
    document.getElementById("simSpeed").addEventListener("change", (e) => {
      state.sim.speedMs = Number(e.target.value);
      if (state.sim.running) {
        stopSimulation();
        startSimulation();
      }
    });

    // Zoom controls
    document.getElementById("btnZoomIn").addEventListener("click", () => renderer.setZoom(Math.min(1.85, renderer.zoom + 0.12)));
    document.getElementById("btnZoomOut").addEventListener("click", () => renderer.setZoom(Math.max(0.45, renderer.zoom - 0.12)));
    document.getElementById("btnZoomFit").addEventListener("click", () => renderer.fitToContainer());

    // Export JSON report
    document.getElementById("btnExportJson").addEventListener("click", () => {
      const report = {
        fecha: new Date().toISOString(),
        escenario: state.preset,
        modalidades: { artes: state.includeArts, online: state.includeOnline },
        resumenGlobal: evaluateGlobal(),
        criterios: MODEL.criteria.map((c) => ({
          id: c.id,
          nombre: c.name,
          evaluacion: evaluateCriterion(c.id),
          indicadores: c.indicators.filter(isIndicatorApplicable).map((ind) => ({
            codigo: ind.code,
            nombre: ind.name,
            resultado: evaluateIndicator(ind),
            evidenciasMarcadas: (ind.evidences || []).filter((e) => state.evidenceChecks[e.id]).length,
            totalEvidencias: (ind.evidences || []).length
          }))
        }))
      };
      const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "simulacion_cualificacion_caces.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    window.addEventListener("resize", () => {
      if (state.activeView === "diagram") renderer.fitToContainer();
    });

    switchDiagram("MACRO");
  }

  loadState();
  initUI();
})();
