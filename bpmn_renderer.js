/**
 * Renderizador BPMN 2.0 (estilo Bizagi Modeler) con carriles PHVA y simulación animada de token.
 */

class BizagiBpmnRenderer {
  constructor(svgElement, options = {}) {
    this.svg = svgElement;
    this.onNodeSelect = options.onNodeSelect || (() => {});
    this.getNodeStatus = options.getNodeStatus || (() => null);
    this.diagram = null;
    this.selectedNodeId = null;
    this.activeSimNodeId = null;
    this.activeSimEdgeId = null;
    this.visitedNodeIds = new Set();
    this.visitedEdgeIds = new Set();

    // Pan & Zoom state
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
    this.isPanning = false;
    this.startPan = { x: 0, y: 0 };

    this._initEvents();
  }

  _initEvents() {
    const parent = this.svg.parentElement;
    if (!parent) return;

    parent.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.08 : -0.08;
      this.setZoom(Math.min(1.85, Math.max(0.45, this.zoom + delta)));
    }, { passive: false });

    parent.addEventListener("mousedown", (e) => {
      if (e.target.closest(".bpmn-node")) return;
      this.isPanning = true;
      this.startPan = { x: e.clientX - this.panX, y: e.clientY - this.panY };
      parent.style.cursor = "grabbing";
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.isPanning) return;
      this.panX = e.clientX - this.startPan.x;
      this.panY = e.clientY - this.startPan.y;
      this._applyTransform();
    });

    window.addEventListener("mouseup", () => {
      if (this.isPanning) {
        this.isPanning = false;
        if (parent) parent.style.cursor = "grab";
      }
    });
  }

  setZoom(newZoom) {
    this.zoom = Math.round(newZoom * 100) / 100;
    this._applyTransform();
    const zoomLabel = document.getElementById("zoomLevelLabel");
    if (zoomLabel) zoomLabel.textContent = `${Math.round(this.zoom * 100)}%`;
  }

  fitToContainer() {
    if (!this.diagram || !this.svg.parentElement) return;
    const rect = this.svg.parentElement.getBoundingClientRect();
    const scaleX = (rect.width - 28) / this.diagram.width;
    const scaleY = (rect.height - 24) / this.diagram.height;
    const fit = Math.min(1.08, Math.max(0.5, Math.min(scaleX, scaleY)));
    this.zoom = Math.round(fit * 100) / 100;
    this.panX = Math.max(8, (rect.width - this.diagram.width * this.zoom) / 2);
    this.panY = Math.max(8, (rect.height - this.diagram.height * this.zoom) / 2);
    this._applyTransform();
    const zoomLabel = document.getElementById("zoomLevelLabel");
    if (zoomLabel) zoomLabel.textContent = `${Math.round(this.zoom * 100)}%`;
  }

  _applyTransform() {
    const rootG = this.svg.querySelector("#bpmnViewport");
    if (rootG) {
      rootG.setAttribute("transform", `translate(${this.panX}, ${this.panY}) scale(${this.zoom})`);
    }
  }

  render(diagram, state = {}) {
    this.diagram = diagram;
    if (state.selectedNodeId !== undefined) this.selectedNodeId = state.selectedNodeId;
    if (state.activeSimNodeId !== undefined) this.activeSimNodeId = state.activeSimNodeId;
    if (state.activeSimEdgeId !== undefined) this.activeSimEdgeId = state.activeSimEdgeId;
    if (state.visitedNodeIds) this.visitedNodeIds = state.visitedNodeIds;
    if (state.visitedEdgeIds) this.visitedEdgeIds = state.visitedEdgeIds;

    const ns = "http://www.w3.org/2000/svg";
    this.svg.innerHTML = "";
    this.svg.setAttribute("width", "100%");
    this.svg.setAttribute("height", "100%");

    // Defs: grid, arrowheads, shadows, glow
    const defs = this._el(ns, "defs");
    defs.innerHTML = `
      <pattern id="bizagiGrid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#e2e8f0" stroke-width="0.6"/>
      </pattern>
      <marker id="arrowDefault" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#475569"/>
      </marker>
      <marker id="arrowActive" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7.5" markerHeight="7.5" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#2563eb"/>
      </marker>
      <marker id="arrowPass" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#059669"/>
      </marker>
      <marker id="arrowFail" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#7c3aed"/>
      </marker>
      <filter id="cardShadow" x="-12%" y="-12%" width="124%" height="130%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0f172a" flood-opacity="0.10"/>
      </filter>
      <filter id="activeGlow" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#2563eb" flood-opacity="0.55"/>
      </filter>
    `;
    this.svg.appendChild(defs);

    const viewport = this._el(ns, "g", { id: "bpmnViewport" });
    this.svg.appendChild(viewport);

    // 1. Pool & PHVA Swimlanes
    this._drawPoolAndLanes(ns, viewport, diagram);

    // 2. Edges
    const edgesLayer = this._el(ns, "g", { class: "bpmn-edges-layer" });
    viewport.appendChild(edgesLayer);
    diagram.edges.forEach((edge) => this._drawEdge(ns, edgesLayer, diagram, edge));

    // 3. Nodes & Data Objects
    const nodesLayer = this._el(ns, "g", { class: "bpmn-nodes-layer" });
    viewport.appendChild(nodesLayer);
    diagram.nodes.forEach((node) => this._drawNode(ns, nodesLayer, node));

    // 4. Simulation Token Overlay
    if (this.activeSimNodeId) {
      const activeNode = diagram.nodes.find((n) => n.id === this.activeSimNodeId);
      if (activeNode) this._drawToken(ns, viewport, activeNode.x, activeNode.y);
    }

    this._applyTransform();
  }

  _drawPoolAndLanes(ns, parent, diagram) {
    const W = diagram.width;
    const H = diagram.height;
    const poolHeaderW = 42;
    const laneHeaderW = 46;
    const laneH = H / 4; // 170px per lane
    const lanes = [
      { key: "P", title: "PLANIFICAR", sub: "P", color: "#1d4ed8", bg: "#f8fbff", headerBg: "#dbeafe" },
      { key: "H", title: "HACER", sub: "H", color: "#047857", bg: "#f6fefb", headerBg: "#d1fae5" },
      { key: "V", title: "VERIFICAR", sub: "V", color: "#b45309", bg: "#fffdf5", headerBg: "#fef3c7" },
      { key: "A", title: "ACTUAR", sub: "A", color: "#6d28d9", bg: "#faf8ff", headerBg: "#ede9fe" }
    ];

    // Outer Pool border
    parent.appendChild(this._el(ns, "rect", {
      x: 0, y: 0, width: W, height: H, rx: 6,
      fill: "#ffffff", stroke: "#334155", "stroke-width": 2
    }));

    // Pool vertical header
    parent.appendChild(this._el(ns, "rect", {
      x: 0, y: 0, width: poolHeaderW, height: H, rx: 4,
      fill: "#1e293b", stroke: "#334155", "stroke-width": 1.5
    }));

    const poolText = this._el(ns, "text", {
      x: poolHeaderW / 2, y: H / 2,
      fill: "#f8fafc",
      "font-size": "12.5",
      "font-weight": "700",
      "letter-spacing": "0.6px",
      "text-anchor": "middle",
      "dominant-baseline": "central",
      transform: `rotate(-90 ${poolHeaderW / 2} ${H / 2})`
    });
    poolText.textContent = diagram.poolName;
    parent.appendChild(poolText);

    // Draw each PHVA Swimlane
    lanes.forEach((lane, idx) => {
      const y0 = idx * laneH;

      // Lane background
      parent.appendChild(this._el(ns, "rect", {
        x: poolHeaderW, y: y0, width: W - poolHeaderW, height: laneH,
        fill: lane.bg, stroke: "#94a3b8", "stroke-width": 1
      }));

      // Grid overlay inside lane
      parent.appendChild(this._el(ns, "rect", {
        x: poolHeaderW + laneHeaderW, y: y0, width: W - poolHeaderW - laneHeaderW, height: laneH,
        fill: "url(#bizagiGrid)", opacity: 0.75
      }));

      // Lane header box
      parent.appendChild(this._el(ns, "rect", {
        x: poolHeaderW, y: y0, width: laneHeaderW, height: laneH,
        fill: lane.headerBg, stroke: "#94a3b8", "stroke-width": 1
      }));

      // Lane vertical label
      const lText = this._el(ns, "text", {
        x: poolHeaderW + laneHeaderW / 2, y: y0 + laneH / 2,
        fill: lane.color,
        "font-size": "11.5",
        "font-weight": "800",
        "letter-spacing": "0.8px",
        "text-anchor": "middle",
        "dominant-baseline": "central",
        transform: `rotate(-90 ${poolHeaderW + laneHeaderW / 2} ${y0 + laneH / 2})`
      });
      lText.textContent = `${lane.sub} · ${lane.title}`;
      parent.appendChild(lText);
    });
  }

  _getNodeBounds(node) {
    if (node.type === "start" || node.type === "end") return { w: 42, h: 42 };
    if (node.type === "gateway") return { w: 54, h: 54 };
    return { w: 176, h: 74 };
  }

  _getPort(node, side) {
    const { w, h } = this._getNodeBounds(node);
    switch (side) {
      case "left": return { x: node.x - w / 2, y: node.y };
      case "right": return { x: node.x + w / 2, y: node.y };
      case "top": return { x: node.x, y: node.y - h / 2 };
      case "bottom": return { x: node.x, y: node.y + h / 2 };
      default: return { x: node.x, y: node.y };
    }
  }

  _drawEdge(ns, parent, diagram, edge) {
    const fromNode = diagram.nodes.find((n) => n.id === edge.from);
    const toNode = diagram.nodes.find((n) => n.id === edge.to);
    if (!fromNode || !toNode) return;

    const dx = toNode.x - fromNode.x;
    const dy = toNode.y - fromNode.y;

    let startSide = "right";
    let endSide = "left";

    if (edge.waypoints && edge.waypoints.length > 0) {
      const firstWp = edge.waypoints[0];
      const lastWp = edge.waypoints[edge.waypoints.length - 1];
      startSide = Math.abs(firstWp[0] - fromNode.x) >= Math.abs(firstWp[1] - fromNode.y)
        ? (firstWp[0] >= fromNode.x ? "right" : "left")
        : (firstWp[1] >= fromNode.y ? "bottom" : "top");
      endSide = Math.abs(toNode.x - lastWp[0]) >= Math.abs(toNode.y - lastWp[1])
        ? (toNode.x >= lastWp[0] ? "left" : "right")
        : (toNode.y >= lastWp[1] ? "top" : "bottom");
    } else {
      if (Math.abs(dx) < 35 && Math.abs(dy) > 30) {
        startSide = dy > 0 ? "bottom" : "top";
        endSide = dy > 0 ? "top" : "bottom";
      } else if (dx < -20) {
        startSide = "left";
        endSide = "right";
      } else if (Math.abs(dy) > 60 && dx > 0) {
        startSide = "right";
        endSide = "left";
      }
    }

    const p0 = this._getPort(fromNode, startSide);
    const pEnd = this._getPort(toNode, endSide);

    let pts = [p0];
    if (edge.waypoints && edge.waypoints.length > 0) {
      edge.waypoints.forEach(([wx, wy]) => pts.push({ x: wx, y: wy }));
      // Ensure orthogonal connection to pEnd
      const last = pts[pts.length - 1];
      if (last.x !== pEnd.x && last.y !== pEnd.y) {
        if (endSide === "top" || endSide === "bottom") {
          pts.push({ x: pEnd.x, y: last.y });
        } else {
          pts.push({ x: last.x, y: pEnd.y });
        }
      }
    } else if (p0.x !== pEnd.x && p0.y !== pEnd.y) {
      if (startSide === "right" && endSide === "left") {
        const midX = (p0.x + pEnd.x) / 2;
        pts.push({ x: midX, y: p0.y }, { x: midX, y: pEnd.y });
      } else if ((startSide === "bottom" || startSide === "top") && (endSide === "left" || endSide === "right")) {
        pts.push({ x: p0.x, y: pEnd.y });
      } else {
        const midY = (p0.y + pEnd.y) / 2;
        pts.push({ x: p0.x, y: midY }, { x: pEnd.x, y: midY });
      }
    }
    pts.push(pEnd);

    const pathD = this._buildRoundedOrthoPath(pts, 8);

    const isActive = this.activeSimEdgeId === edge.id;
    const isVisited = this.visitedEdgeIds.has(edge.id);

    let stroke = "#475569";
    let marker = "url(#arrowDefault)";
    let strokeWidth = 1.8;

    if (edge.branch === "pass") {
      stroke = "#059669";
      marker = "url(#arrowPass)";
    } else if (edge.branch === "fail") {
      stroke = "#7c3aed";
      marker = "url(#arrowFail)";
    }
    if (isVisited) {
      stroke = "#2563eb";
      marker = "url(#arrowActive)";
      strokeWidth = 2.4;
    }
    if (isActive) {
      stroke = "#2563eb";
      marker = "url(#arrowActive)";
      strokeWidth = 3.2;
    }

    const pathEl = this._el(ns, "path", {
      d: pathD,
      fill: "none",
      stroke,
      "stroke-width": strokeWidth,
      "marker-end": marker,
      class: isActive ? "bpmn-edge-active" : ""
    });
    if (edge.branch === "fail" || edge.branch === "conditional") {
      pathEl.setAttribute("stroke-dasharray", edge.branch === "conditional" ? "6,4" : "none");
    }
    parent.appendChild(pathEl);

    if (edge.label) {
      const midIdx = Math.floor(pts.length / 2);
      const a = pts[Math.max(0, midIdx - 1)];
      const b = pts[midIdx];
      const lx = (a.x + b.x) / 2;
      const ly = (a.y + b.y) / 2 - 10;

      const labelW = edge.label.length * 6.3 + 14;
      parent.appendChild(this._el(ns, "rect", {
        x: lx - labelW / 2, y: ly - 9, width: labelW, height: 18, rx: 9,
        fill: "#ffffff", stroke: stroke, "stroke-width": 0.9, opacity: 0.95
      }));
      const txt = this._el(ns, "text", {
        x: lx, y: ly,
        fill: stroke,
        "font-size": "10",
        "font-weight": "700",
        "text-anchor": "middle",
        "dominant-baseline": "central"
      });
      txt.textContent = edge.label;
      parent.appendChild(txt);
    }
  }

  _buildRoundedOrthoPath(pts, radius) {
    if (pts.length < 2) return "";
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const next = pts[i + 1];
      const v1x = curr.x - prev.x;
      const v1y = curr.y - prev.y;
      const v2x = next.x - curr.x;
      const v2y = next.y - curr.y;
      const len1 = Math.hypot(v1x, v1y);
      const len2 = Math.hypot(v2x, v2y);
      if (len1 < 1 || len2 < 1) {
        d += ` L ${curr.x} ${curr.y}`;
        continue;
      }
      const r = Math.min(radius, len1 / 2, len2 / 2);
      const p1x = curr.x - (v1x / len1) * r;
      const p1y = curr.y - (v1y / len1) * r;
      const p2x = curr.x + (v2x / len2) * r;
      const p2y = curr.y + (v2y / len2) * r;
      d += ` L ${p1x} ${p1y} Q ${curr.x} ${curr.y} ${p2x} ${p2y}`;
    }
    const last = pts[pts.length - 1];
    d += ` L ${last.x} ${last.y}`;
    return d;
  }

  _drawNode(ns, parent, node) {
    const g = this._el(ns, "g", {
      class: "bpmn-node",
      "data-node-id": node.id,
      style: "cursor: pointer;"
    });
    g.addEventListener("click", (e) => {
      e.stopPropagation();
      this.onNodeSelect(node);
    });

    const isSelected = this.selectedNodeId === node.id;
    const isActiveSim = this.activeSimNodeId === node.id;
    const isVisited = this.visitedNodeIds.has(node.id);
    const status = this.getNodeStatus(node);

    // Draw attached Data Objects (Bizagi Evidences) first
    if (node.dataObjects && node.dataObjects.length > 0) {
      node.dataObjects.forEach((doc, idx) => {
        const docX = node.x + (idx * 70);
        const docY = node.y - 64;
        // Association dashed line
        g.appendChild(this._el(ns, "line", {
          x1: node.x, y1: node.y - 37, x2: docX, y2: docY + 14,
          stroke: "#64748b", "stroke-width": 1.2, "stroke-dasharray": "3,3"
        }));
        this._drawDataObject(ns, g, docX, docY, doc);
      });
    }

    if (node.type === "start") {
      g.appendChild(this._el(ns, "circle", {
        cx: node.x, cy: node.y, r: 21,
        fill: "#ecfdf5",
        stroke: isActiveSim ? "#2563eb" : "#10b981",
        "stroke-width": isSelected || isActiveSim ? 3.2 : 2.2,
        filter: isActiveSim ? "url(#activeGlow)" : "url(#cardShadow)"
      }));
      // Play triangle inside start event
      g.appendChild(this._el(ns, "polygon", {
        points: `${node.x - 4},${node.y - 6} ${node.x - 4},${node.y + 6} ${node.x + 7},${node.y}`,
        fill: "#10b981"
      }));
      this._drawMultilineText(ns, g, node.x, node.y + 34, node.label, "#0f172a", 10.5, 700);
    } else if (node.type === "end") {
      g.appendChild(this._el(ns, "circle", {
        cx: node.x, cy: node.y, r: 21,
        fill: "#fef2f2",
        stroke: isActiveSim ? "#2563eb" : "#dc2626",
        "stroke-width": isSelected || isActiveSim ? 4.8 : 4,
        filter: isActiveSim ? "url(#activeGlow)" : "url(#cardShadow)"
      }));
      g.appendChild(this._el(ns, "rect", {
        x: node.x - 6, y: node.y - 6, width: 12, height: 12, rx: 2,
        fill: "#dc2626"
      }));
      this._drawMultilineText(ns, g, node.x, node.y + 34, node.label, "#0f172a", 10.5, 700);
    } else if (node.type === "gateway") {
      const r = 27;
      g.appendChild(this._el(ns, "polygon", {
        points: `${node.x},${node.y - r} ${node.x + r},${node.y} ${node.x},${node.y + r} ${node.x - r},${node.y}`,
        fill: "#fef9c3",
        stroke: isActiveSim ? "#2563eb" : (isSelected ? "#1d4ed8" : "#ca8a04"),
        "stroke-width": isSelected || isActiveSim ? 3 : 2.2,
        filter: isActiveSim ? "url(#activeGlow)" : "url(#cardShadow)"
      }));
      if (node.gatewayKind === "inclusive") {
        g.appendChild(this._el(ns, "circle", {
          cx: node.x, cy: node.y, r: 10, fill: "none", stroke: "#a16207", "stroke-width": 3
        }));
      } else {
        // Exclusive X
        g.appendChild(this._el(ns, "path", {
          d: `M ${node.x - 7} ${node.y - 7} L ${node.x + 7} ${node.y + 7} M ${node.x + 7} ${node.y - 7} L ${node.x - 7} ${node.y + 7}`,
          stroke: "#a16207", "stroke-width": 3, "stroke-linecap": "round"
        }));
      }
      this._drawMultilineText(ns, g, node.x, node.y + 40, node.label, "#1e293b", 10.5, 700);
    } else {
      // BPMN Task Box (Bizagi style)
      const w = 176;
      const h = 74;
      const x0 = node.x - w / 2;
      const y0 = node.y - h / 2;
      const phaseColor = window.QUALIFICATION_MODEL.meta.phvaPhases[node.lane]?.color || "#2563eb";

      const borderStroke = isActiveSim
        ? "#2563eb"
        : (isSelected ? "#1e40af" : (isVisited ? "#60a5fa" : "#64748b"));

      g.appendChild(this._el(ns, "rect", {
        x: x0, y: y0, width: w, height: h, rx: 10,
        fill: isSelected ? "#f0f7ff" : "#ffffff",
        stroke: borderStroke,
        "stroke-width": isSelected || isActiveSim ? 2.8 : 1.6,
        filter: isActiveSim ? "url(#activeGlow)" : "url(#cardShadow)"
      }));

      // Top PHVA accent stripe
      g.appendChild(this._el(ns, "rect", {
        x: x0 + 1, y: y0 + 1, width: w - 2, height: 6, rx: 4,
        fill: phaseColor
      }));

      // Task type icon (top-left)
      this._drawTaskIcon(ns, g, x0 + 14, y0 + 19, node.taskKind, phaseColor);

      // Live Compliance Status Dot (top-right)
      if (status) {
        g.appendChild(this._el(ns, "circle", {
          cx: x0 + w - 13, cy: y0 + 17, r: 5.5,
          fill: status.color, stroke: "#ffffff", "stroke-width": 1.5
        }));
      }

      // Main Task Label
      this._drawMultilineText(ns, g, node.x, node.y + 1, node.label, "#0f172a", 11, 600);

      // Sublabel pill at bottom
      if (node.sublabel) {
        const sub = this._el(ns, "text", {
          x: node.x, y: y0 + h - 9,
          fill: "#64748b",
          "font-size": "9.3",
          "font-weight": "600",
          "text-anchor": "middle"
        });
        sub.textContent = node.sublabel;
        g.appendChild(sub);
      }
    }

    parent.appendChild(g);
  }

  _drawDataObject(ns, g, cx, cy, doc) {
    const w = 22;
    const h = 26;
    const x0 = cx - w / 2;
    const y0 = cy - h / 2;
    const fold = 6;
    const badgeColor = doc.channel === "SIIES" ? "#2563eb" : (doc.channel === "Visita in situ" ? "#d97706" : "#0d9488");

    const path = `M ${x0} ${y0} L ${x0 + w - fold} ${y0} L ${x0 + w} ${y0 + fold} L ${x0 + w} ${y0 + h} L ${x0} ${y0 + h} Z`;
    g.appendChild(this._el(ns, "path", {
      d: path, fill: "#ffffff", stroke: badgeColor, "stroke-width": 1.4
    }));
    g.appendChild(this._el(ns, "path", {
      d: `M ${x0 + w - fold} ${y0} L ${x0 + w - fold} ${y0 + fold} L ${x0 + w} ${y0 + fold}`,
      fill: "none", stroke: badgeColor, "stroke-width": 1.2
    }));

    const lines = doc.label.split("\n");
    lines.forEach((line, idx) => {
      const t = this._el(ns, "text", {
        x: cx + 16, y: cy - 3 + idx * 10,
        fill: "#334155", "font-size": "8.5", "font-weight": "600"
      });
      t.textContent = line;
      g.appendChild(t);
    });
  }

  _drawTaskIcon(ns, g, x, y, kind, color) {
    if (kind === "script") {
      const t = this._el(ns, "text", {
        x: x - 4, y: y + 3, fill: color, "font-size": "11", "font-weight": "800"
      });
      t.textContent = "fx";
      g.appendChild(t);
    } else if (kind === "service") {
      g.appendChild(this._el(ns, "circle", { cx: x, cy: y, r: 5, fill: "none", stroke: color, "stroke-width": 1.6 }));
      g.appendChild(this._el(ns, "circle", { cx: x, cy: y, r: 1.8, fill: color }));
    } else if (kind === "business") {
      g.appendChild(this._el(ns, "rect", { x: x - 5, y: y - 4, width: 10, height: 8, rx: 1, fill: "none", stroke: color, "stroke-width": 1.4 }));
      g.appendChild(this._el(ns, "line", { x1: x - 5, y1: y - 1, x2: x + 5, y2: y - 1, stroke: color, "stroke-width": 1.2 }));
    } else if (kind === "manual") {
      g.appendChild(this._el(ns, "path", {
        d: `M ${x - 5} ${y + 3} L ${x - 5} ${y - 2} L ${x + 4} ${y - 2} L ${x + 4} ${y + 3} Z`,
        fill: "none", stroke: color, "stroke-width": 1.4
      }));
    } else {
      // User task icon
      g.appendChild(this._el(ns, "circle", { cx: x, cy: y - 2.5, r: 2.6, fill: color }));
      g.appendChild(this._el(ns, "path", {
        d: `M ${x - 4.5} ${y + 4} C ${x - 4.5} ${y + 1}, ${x + 4.5} ${y + 1}, ${x + 4.5} ${y + 4}`,
        fill: "none", stroke: color, "stroke-width": 1.5
      }));
    }
  }

  _drawToken(ns, parent, x, y) {
    const tokenG = this._el(ns, "g", { class: "sim-token" });
    tokenG.appendChild(this._el(ns, "circle", {
      cx: x, cy: y - 28, r: 11, fill: "#2563eb", opacity: 0.25, class: "token-pulse"
    }));
    tokenG.appendChild(this._el(ns, "circle", {
      cx: x, cy: y - 28, r: 6.5, fill: "#2563eb", stroke: "#ffffff", "stroke-width": 2
    }));
    parent.appendChild(tokenG);
  }

  _drawMultilineText(ns, parent, x, y, text, fill, fontSize, fontWeight) {
    const lines = String(text).split("\n");
    const lineHeight = fontSize + 3;
    const startY = y - ((lines.length - 1) * lineHeight) / 2;
    lines.forEach((line, idx) => {
      const t = this._el(ns, "text", {
        x, y: startY + idx * lineHeight,
        fill,
        "font-size": fontSize,
        "font-weight": fontWeight,
        "text-anchor": "middle",
        "dominant-baseline": "central"
      });
      t.textContent = line;
      parent.appendChild(t);
    });
  }

  _el(ns, tag, attrs = {}) {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  }
}

window.BizagiBpmnRenderer = BizagiBpmnRenderer;
