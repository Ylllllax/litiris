const manifestUrl = "paper.manifest.json";

const experience = document.querySelector("#experience");
const stage = document.querySelector("#scene-stage");
const spine = document.querySelector("#spine-rail");
const currentLabel = document.querySelector("#scene-current");
const totalLabel = document.querySelector("#scene-total");
const shortTitle = document.querySelector("#paper-short-title");
const languageButtons = [...document.querySelectorAll("[data-language]")];

const uiStrings = {
  "zh-CN": {
    home: "回到首页",
    previous: "上一页",
    next: "下一页",
    gesture: "上下滚动当前页 · 左右键 / 横向滑动换场景",
    skip: "跳至当前研究内容",
    narrative: "论文主线",
    pager: "场景切换",
    figureHint: "鼠标悬停图像时滚轮缩放 · 拖拽移动 · 移出后滚轮恢复页面 · 右键切换科学坐标",
    figureHintPlain: "鼠标悬停图像时滚轮缩放 · 拖拽移动 · 移出后滚轮恢复页面",
    reset: "回到原位",
    goTo: "前往",
    inspectSource: "查阅资料",
    closeResearch: "关闭资料",
    citedMilestone: "引言引用的历史节点",
    contribution: "这项研究带来了什么",
    relevance: "为什么当前论文引用它",
    keyFacts: "快速核对",
    literature: "文献入口",
    contextVisual: "上下文图像",
    visualizationHint: "悬停、聚焦或点击节点查看证据关系 · 方向键切换",
    editorialSynthesis: "编辑性综合图",
    paperAuthored: "论文原图重构",
    evidenceLink: "证据关系",
    openSource: "打开文献",
    openRecord: "打开资料页",
    rightsNote: "图像仅在许可和来源清楚时嵌入；否则保留文献链接。"
  },
  en: {
    home: "Return to opening",
    previous: "Previous",
    next: "Next",
    gesture: "Scroll page · ←/→ or swipe sideways to change scene",
    skip: "Skip to the current research scene",
    narrative: "Research narrative",
    pager: "Scene navigation",
    figureHint: "Hover the image to wheel-zoom · drag to move · leave it to restore page scrolling · right-click for scientific coordinates",
    figureHintPlain: "Hover the image to wheel-zoom · drag to move · leave it to restore page scrolling",
    reset: "Reset view",
    goTo: "Go to",
    inspectSource: "Inspect source",
    closeResearch: "Close research",
    citedMilestone: "Historical milestone cited in the Introduction",
    contribution: "What this study contributed",
    relevance: "Why the current paper cites it",
    keyFacts: "Quick checks",
    literature: "Literature access",
    contextVisual: "Context visual",
    visualizationHint: "Hover, focus, or select a node to inspect the evidence relation · use arrow keys to move",
    editorialSynthesis: "Editorial synthesis",
    paperAuthored: "Paper-authored visual",
    evidenceLink: "Evidence relation",
    openSource: "Open article",
    openRecord: "Open record",
    rightsNote: "Images are embedded only when licensing and provenance are clear; otherwise the literature link is preserved."
  }
};

const state = {
  manifest: null,
  language: "en",
  index: 0,
  transitioning: false,
  wheelAmount: 0,
  wheelTimer: 0,
  pointerFrame: 0,
  touchStart: null
};

let lastResearchTrigger = null;
let researchCloseTimer = 0;
let activeFigureReset = null;

function localize(value) {
  if (value === null || value === undefined) return "";
  if (typeof value !== "object" || Array.isArray(value)) return String(value);
  return value[state.language] ?? value["zh-CN"] ?? value.en ?? Object.values(value)[0] ?? "";
}

function ui(key) {
  return (uiStrings[state.language] || uiStrings.en)[key];
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setTheme(theme) {
  const root = document.documentElement.style;
  const atmosphere = theme.atmosphere || [];
  root.setProperty("--ink", theme.ink || "#f4f6f3");
  root.setProperty("--accent", theme.accent || "#76e1cb");
  root.setProperty("--bg-a", atmosphere[0] || "#071014");
  root.setProperty("--bg-b", atmosphere[1] || "#142a31");
  root.setProperty("--bg-c", atmosphere[2] || "#60747b");
}

function sceneIndexById(id) {
  return state.manifest.scenes.findIndex((scene) => scene.id === id);
}

function sourceText(scene) {
  return localize(scene.sourceLabel) || (scene.evidenceIds || []).join(" · ");
}

function ensureResearchPanel() {
  let panel = document.querySelector("#research-panel");
  if (panel) return panel;

  panel = element("div", "research-panel");
  panel.id = "research-panel";
  panel.hidden = true;
  panel.setAttribute("aria-hidden", "true");

  const scrim = element("div", "research-panel__scrim");
  scrim.addEventListener("click", closeResearchPanel);

  const sheet = element("section", "research-panel__sheet");
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-labelledby", "research-panel-title");

  const chrome = element("header", "research-panel__chrome");
  const label = element("p", "research-panel__label", ui("citedMilestone"));
  label.dataset.researchLabel = "true";
  const close = element("button", "research-panel__close", ui("closeResearch"));
  close.type = "button";
  close.dataset.researchClose = "true";
  close.addEventListener("click", closeResearchPanel);
  chrome.append(label, close);

  const content = element("div", "research-panel__content");
  content.id = "research-panel-content";
  sheet.append(chrome, content);
  panel.append(scrim, sheet);
  document.body.append(panel);
  return panel;
}

function closeResearchPanel() {
  const panel = document.querySelector("#research-panel");
  if (!panel || panel.hidden) return;
  panel.classList.remove("is-open");
  panel.setAttribute("aria-hidden", "true");
  delete document.body.dataset.researchOpen;
  experience.removeAttribute("inert");
  window.clearTimeout(researchCloseTimer);
  researchCloseTimer = window.setTimeout(() => { panel.hidden = true; }, 320);
  lastResearchTrigger?.focus();
  lastResearchTrigger = null;
}

function researchLink(link) {
  const anchor = element("a", "research-source__link", localize(link.label) || (link.kind === "record" ? ui("openRecord") : ui("openSource")));
  anchor.href = link.url;
  anchor.target = "_blank";
  anchor.rel = "noreferrer noopener";
  return anchor;
}

function openResearchPanel(cardId, trigger) {
  const card = (state.manifest.researchHistory || []).find((item) => item.id === cardId);
  if (!card) return;
  window.clearTimeout(researchCloseTimer);
  const panel = ensureResearchPanel();
  const content = panel.querySelector("#research-panel-content");
  const label = panel.querySelector("[data-research-label]");
  const close = panel.querySelector("[data-research-close]");
  label.textContent = localize(card.contextLabel) || ui("citedMilestone");
  close.textContent = ui("closeResearch");
  close.setAttribute("aria-label", ui("closeResearch"));
  content.replaceChildren();

  const heading = element("div", "research-card__heading");
  heading.append(element("p", "research-card__date", localize(card.dateLabel) || String(card.year || "")));
  const title = element("h2", "research-card__title", localize(card.title));
  title.id = "research-panel-title";
  heading.append(title);
  if (card.citation) heading.append(element("p", "research-card__citation", localize(card.citation)));
  content.append(heading);

  if (card.summary) content.append(element("p", "research-card__summary", localize(card.summary)));

  if (card.facts?.length) {
    const section = element("section", "research-card__section");
    section.append(element("h3", "", ui("keyFacts")));
    const facts = element("dl", "research-facts");
    card.facts.forEach((fact) => {
      const item = element("div", "research-facts__item");
      item.append(element("dt", "", localize(fact.label)), element("dd", "", localize(fact.value)));
      facts.append(item);
    });
    section.append(facts);
    content.append(section);
  }

  if (card.contribution) {
    const section = element("section", "research-card__section");
    section.append(element("h3", "", ui("contribution")), element("p", "", localize(card.contribution)));
    content.append(section);
  }

  if (card.relevance) {
    const section = element("section", "research-card__section research-card__section--accent");
    section.append(element("h3", "", ui("relevance")), element("p", "", localize(card.relevance)));
    content.append(section);
  }

  if (card.visual?.asset) {
    const section = element("figure", "research-visual");
    section.append(element("h3", "", ui("contextVisual")));
    const image = element("img", "research-visual__image");
    image.src = card.visual.asset;
    image.alt = localize(card.visual.alt);
    section.append(image, element("figcaption", "", localize(card.visual.caption)));
    content.append(section);
  }

  if (card.sources?.length) {
    const section = element("section", "research-card__section");
    section.append(element("h3", "", ui("literature")));
    const sources = element("div", "research-sources");
    card.sources.forEach((source) => {
      const item = element("article", "research-source");
      item.append(element("p", "research-source__role", localize(source.role)));
      item.append(element("h4", "", localize(source.title)));
      if (source.authors) item.append(element("p", "research-source__meta", localize(source.authors)));
      if (source.venue) item.append(element("p", "research-source__meta", localize(source.venue)));
      const links = element("div", "research-source__links");
      (source.links || []).forEach((link) => links.append(researchLink(link)));
      if (links.childElementCount) item.append(links);
      sources.append(item);
    });
    section.append(sources, element("p", "research-card__rights", ui("rightsNote")));
    content.append(section);
  }

  lastResearchTrigger = trigger;
  panel.hidden = false;
  content.scrollTop = 0;
  panel.setAttribute("aria-hidden", "false");
  document.body.dataset.researchOpen = "true";
  experience.setAttribute("inert", "");
  requestAnimationFrame(() => panel.classList.add("is-open"));
  close.focus();
}

function renderPrompt(prompt) {
  const button = element("button", "narrative-prompt", localize(prompt.label));
  button.type = "button";
  button.dataset.promptState = prompt.backgroundState || "";

  const activate = () => {
    experience.dataset.promptState = prompt.backgroundState || "";
  };
  const deactivate = () => {
    if (experience.dataset.promptState === (prompt.backgroundState || "")) {
      delete experience.dataset.promptState;
    }
  };

  button.addEventListener("pointerenter", activate);
  button.addEventListener("pointerleave", deactivate);
  button.addEventListener("focus", activate);
  button.addEventListener("blur", deactivate);
  button.addEventListener("click", () => {
    if (prompt.historyCardId) {
      openResearchPanel(prompt.historyCardId, button);
      return;
    }
    if (!prompt.targetSceneId) return;
    const target = sceneIndexById(prompt.targetSceneId);
    if (target >= 0) goTo(target);
  });
  if (prompt.historyCardId) {
    button.classList.add("narrative-prompt--research");
    button.setAttribute("aria-haspopup", "dialog");
    button.append(element("span", "narrative-prompt__marker", ui("inspectSource")));
  }
  return button;
}

function createVisualization(media) {
  const variant = media.variant || "timeline";
  const items = Array.isArray(media.items) ? media.items : [];
  const figure = element("figure", `visualization-shell visualization-shell--${variant}`);
  figure.setAttribute("aria-label", localize(media.ariaLabel) || localize(media.caption) || "Narrative visualization");

  const header = element("div", "visualization-header");
  const provenance = localize(media.provenanceLabel)
    || ui(media.provenance === "paper-authored" ? "paperAuthored" : "editorialSynthesis");
  header.append(
    element("p", "visualization-provenance", provenance),
    element("p", "visualization-hint", ui("visualizationHint"))
  );

  const track = element("div", "visualization-track");
  track.setAttribute("role", "group");
  track.style.setProperty("--visualization-count", Math.max(1, items.length));
  const detail = element("div", "visualization-detail");
  const detailId = `visualization-detail-${Math.random().toString(36).slice(2)}`;
  detail.id = detailId;
  detail.setAttribute("aria-live", "polite");
  const buttons = [];

  function selectItem(index, { moveFocus = false, reactive = true } = {}) {
    if (!items.length) return;
    const safeIndex = (index + items.length) % items.length;
    const item = items[safeIndex];
    buttons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === safeIndex;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    track.style.setProperty("--visualization-progress", items.length > 1 ? safeIndex / (items.length - 1) : 0);
    detail.replaceChildren();
    if (item.kicker) detail.append(element("p", "visualization-detail__kicker", localize(item.kicker)));
    detail.append(element("h3", "visualization-detail__title", localize(item.title) || localize(item.label)));
    if (item.body) detail.append(element("p", "visualization-detail__body", localize(item.body)));
    if (item.source) detail.append(element("p", "visualization-detail__source", localize(item.source)));
    if (reactive && item.tone) experience.dataset.vizTone = item.tone;
    if (moveFocus) buttons[safeIndex].focus({ preventScroll: true });
  }

  items.forEach((item, index) => {
    const node = element("button", "visualization-node");
    node.type = "button";
    node.setAttribute("aria-controls", detailId);
    node.append(
      element("span", "visualization-node__index", item.marker || String(index + 1).padStart(2, "0")),
      element("span", "visualization-node__label", localize(item.label) || localize(item.title))
    );
    node.addEventListener("pointerenter", () => selectItem(index));
    node.addEventListener("focus", () => selectItem(index));
    node.addEventListener("click", () => selectItem(index));
    node.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      if (event.key === "Home") selectItem(0, { moveFocus: true });
      else if (event.key === "End") selectItem(items.length - 1, { moveFocus: true });
      else selectItem(index + (["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1), { moveFocus: true });
    });
    buttons.push(node);
    track.append(node);
  });

  const canvas = element("div", "visualization-canvas");
  canvas.append(track, detail);
  figure.append(header, canvas);

  if (Array.isArray(media.connections) && media.connections.length) {
    const relations = element("ol", "visualization-relations");
    relations.setAttribute("aria-label", ui("evidenceLink"));
    media.connections.forEach((connection) => {
      const from = items.find((item) => item.id === connection.from);
      const to = items.find((item) => item.id === connection.to);
      const relation = localize(connection.relation);
      relations.append(element("li", "", `${localize(from?.label || from?.title)} → ${relation ? `${relation} → ` : ""}${localize(to?.label || to?.title)}`));
    });
    figure.append(relations);
  }

  if (media.caption) figure.append(element("figcaption", "visualization-caption", localize(media.caption)));
  figure.addEventListener("pointerleave", () => {
    if (!figure.contains(document.activeElement)) delete experience.dataset.vizTone;
  });
  figure.addEventListener("focusout", (event) => {
    if (!figure.contains(event.relatedTarget)) delete experience.dataset.vizTone;
  });
  selectItem(0, { reactive: false });
  return figure;
}

function axisValue(axis, fraction) {
  const f = axis.reversed ? 1 - fraction : fraction;
  if (axis.scale === "log10") {
    const low = Math.log10(axis.min);
    const high = Math.log10(axis.max);
    return 10 ** (low + f * (high - low));
  }
  return axis.min + f * (axis.max - axis.min);
}

function formatValue(value) {
  const magnitude = Math.abs(value);
  if (magnitude !== 0 && (magnitude >= 10000 || magnitude < 0.001)) return value.toExponential(3);
  if (magnitude >= 100) return value.toFixed(1);
  if (magnitude >= 1) return value.toFixed(2);
  return value.toFixed(3);
}

function createFigure(media) {
  const figure = element("figure", "figure-shell");
  if (media.layout) figure.classList.add(`figure-shell--${media.layout}`);

  const viewport = element("div", "figure-viewport");
  viewport.style.setProperty("--figure-aspect", media.aspectRatio || "5 / 3");
  const calibrationList = Array.isArray(media.calibrations)
    ? media.calibrations.filter((value) => value && typeof value === "object")
    : media.calibration
      ? [media.calibration]
      : [];
  const hasScientificProbe = media.coordinateMode === "scientific" && calibrationList.length > 0;
  if (hasScientificProbe) viewport.classList.add("figure-viewport--probe");
  const figureHint = ui(hasScientificProbe ? "figureHint" : "figureHintPlain");
  viewport.setAttribute("aria-label", `${localize(media.alt) || "Figure"}. ${figureHint}`);

  const interactor = element("div", "figure-interactor");
  interactor.tabIndex = 0;
  interactor.dataset.mediaInteractive = "true";
  interactor.setAttribute("aria-label", `${localize(media.alt) || "Figure"}. ${figureHint}`);

  const image = element("img", "figure-media");
  image.src = media.asset;
  image.alt = localize(media.alt);
  image.draggable = false;

  const dot = element("span", "coordinate-dot");
  const readout = element("span", "coordinate-readout");
  dot.hidden = true;
  readout.hidden = true;

  interactor.append(image);
  viewport.append(interactor);
  if (hasScientificProbe) viewport.append(dot, readout);

  const controls = element("div", "figure-controls");
  const hint = element("span", "", figureHint);
  const reset = element("button", "", ui("reset"));
  reset.type = "button";
  controls.append(hint, reset);

  if (media.caption) figure.append(viewport, controls, element("figcaption", "figure-caption", localize(media.caption)));
  else figure.append(viewport, controls);

  const transform = { scale: 1, x: 0, y: 0 };
  const zoom = {
    min: Math.max(0.1, Math.min(1, media.zoom?.min ?? 0.25)),
    max: Math.max(1, media.zoom?.max ?? 10)
  };
  const home = { left: 0, top: 0, width: 1, height: 1 };
  let readoutEnabled = true;
  let dragging = false;
  let dragOrigin = null;
  let free = false;

  function mediaAspectRatio() {
    if (image.naturalWidth > 0 && image.naturalHeight > 0) return image.naturalWidth / image.naturalHeight;
    const parts = String(media.aspectRatio || "5 / 3").split("/").map(Number);
    return parts.length === 2 && parts.every(Number.isFinite) && parts[1] > 0 ? parts[0] / parts[1] : 5 / 3;
  }

  function fitInteractor() {
    if (free) return;
    const rect = viewport.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const aspect = mediaAspectRatio();
    const width = rect.width / rect.height > aspect ? rect.height * aspect : rect.width;
    const height = width / aspect;
    interactor.style.width = `${width}px`;
    interactor.style.height = `${height}px`;
  }

  function applyTransform() {
    if (!free) {
      interactor.style.transform = "";
      return;
    }
    interactor.style.transform = `translate3d(${home.left + transform.x}px, ${home.top + transform.y}px, 0) scale(${transform.scale})`;
  }

  function constrainAxis(viewSize, homeOffset, homeSize, value) {
    const visibleEdge = Math.min(48, homeSize * transform.scale * 0.5);
    const minimum = visibleEdge - homeOffset - homeSize * transform.scale;
    const maximum = viewSize - visibleEdge - homeOffset;
    return Math.min(maximum, Math.max(minimum, value));
  }

  function constrain() {
    if (!free) return;
    transform.x = constrainAxis(window.innerWidth, home.left, home.width, transform.x);
    transform.y = constrainAxis(window.innerHeight, home.top, home.height, transform.y);
  }

  function currentMediaRect() {
    if (!free) return interactor.getBoundingClientRect();
    return {
      left: home.left + transform.x,
      top: home.top + transform.y,
      width: home.width * transform.scale,
      height: home.height * transform.scale
    };
  }

  function activateFreeView() {
    if (free) return;
    if (activeFigureReset && activeFigureReset !== resetView) activeFigureReset();
    const rect = interactor.getBoundingClientRect();
    Object.assign(home, { left: rect.left, top: rect.top, width: rect.width, height: rect.height });
    free = true;
    figure.classList.add("is-free");
    interactor.classList.add("is-free");
    interactor.style.width = `${home.width}px`;
    interactor.style.height = `${home.height}px`;
    document.body.dataset.figureFree = "true";
    activeFigureReset = resetView;
    applyTransform();
  }

  function updateProbe(event) {
    if (!hasScientificProbe || dragging) return;
    const rect = currentMediaRect();
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    const calibration = calibrationList.find((candidate) => {
      const plot = candidate.plotRect;
      return plot && nx >= plot.left && nx <= plot.right && ny >= plot.top && ny <= plot.bottom;
    });

    if (!readoutEnabled || !calibration || nx < 0 || nx > 1 || ny < 0 || ny > 1) {
      dot.hidden = true;
      readout.hidden = true;
      return;
    }

    const plot = calibration.plotRect;
    const xFraction = (nx - plot.left) / (plot.right - plot.left);
    const yFraction = (plot.bottom - ny) / (plot.bottom - plot.top);
    const xValue = axisValue(calibration.x, xFraction);
    const yValue = axisValue(calibration.y, yFraction);
    const panelLabel = localize(calibration.label);
    readout.textContent = `${panelLabel ? `${panelLabel} · ` : ""}x ${formatValue(xValue)} ${calibration.x.unit || ""} · y ${formatValue(yValue)} ${calibration.y.unit || ""}`;

    const viewportRect = viewport.getBoundingClientRect();
    const markerX = free ? event.clientX : event.clientX - viewportRect.left;
    const markerY = free ? event.clientY : event.clientY - viewportRect.top;
    dot.style.left = `${markerX}px`;
    dot.style.top = `${markerY}px`;
    dot.hidden = false;
    const flipX = event.clientX > window.innerWidth * 0.72;
    const flipY = event.clientY > window.innerHeight * 0.78;
    readout.style.left = `${markerX}px`;
    readout.style.top = `${markerY}px`;
    readout.style.transform = `translate(${flipX ? "calc(-100% - 13px)" : "13px"}, ${flipY ? "calc(-100% - 13px)" : "13px"})`;
    readout.hidden = false;
  }

  function resetView({ focus = false } = {}) {
    transform.scale = 1;
    transform.x = 0;
    transform.y = 0;
    readoutEnabled = true;
    dragging = false;
    dragOrigin = null;
    interactor.classList.remove("is-dragging");
    dot.hidden = true;
    readout.hidden = true;
    free = false;
    figure.classList.remove("is-free");
    interactor.classList.remove("is-free");
    interactor.style.removeProperty("transform");
    delete document.body.dataset.figureFree;
    if (activeFigureReset === resetView) activeFigureReset = null;
    fitInteractor();
    if (focus) interactor.focus({ preventScroll: true });
  }

  interactor.addEventListener("pointermove", (event) => {
    if (dragging && dragOrigin) {
      transform.x = dragOrigin.tx + event.clientX - dragOrigin.x;
      transform.y = dragOrigin.ty + event.clientY - dragOrigin.y;
      constrain();
      applyTransform();
      return;
    }
    updateProbe(event);
  });

  interactor.addEventListener("pointerdown", (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    activateFreeView();
    interactor.focus({ preventScroll: true });
    dragging = true;
    interactor.classList.add("is-dragging");
    dragOrigin = { x: event.clientX, y: event.clientY, tx: transform.x, ty: transform.y };
    interactor.setPointerCapture(event.pointerId);
    dot.hidden = true;
    readout.hidden = true;
  });

  const finishDrag = (event) => {
    dragging = false;
    dragOrigin = null;
    interactor.classList.remove("is-dragging");
    if (interactor.hasPointerCapture(event.pointerId)) interactor.releasePointerCapture(event.pointerId);
  };
  interactor.addEventListener("pointerup", finishDrag);
  interactor.addEventListener("pointercancel", finishDrag);
  interactor.addEventListener("pointerleave", () => {
    if (!dragging) {
      dot.hidden = true;
      readout.hidden = true;
    }
  });

  interactor.addEventListener("wheel", (event) => {
    if (event.ctrlKey) return;
    const previous = transform.scale;
    const next = Math.min(zoom.max, Math.max(zoom.min, previous * Math.exp(-event.deltaY * 0.0015)));
    if (next === previous) return;
    event.preventDefault();
    event.stopPropagation();
    activateFreeView();
    const mediaX = (event.clientX - home.left - transform.x) / previous;
    const mediaY = (event.clientY - home.top - transform.y) / previous;
    transform.x = event.clientX - home.left - mediaX * next;
    transform.y = event.clientY - home.top - mediaY * next;
    transform.scale = next;
    constrain();
    applyTransform();
    updateProbe(event);
  }, { passive: false });

  if (hasScientificProbe) {
    interactor.addEventListener("contextmenu", (event) => {
      event.preventDefault();
      readoutEnabled = !readoutEnabled;
      if (!readoutEnabled) {
        dot.hidden = true;
        readout.hidden = true;
      } else {
        updateProbe(event);
      }
    });
  }

  reset.addEventListener("click", () => resetView({ focus: true }));
  interactor.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && free) {
      event.preventDefault();
      resetView({ focus: true });
    }
  });

  image.addEventListener("load", fitInteractor);
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(fitInteractor);
    observer.observe(viewport);
  }
  window.addEventListener("resize", () => {
    if (free) {
      constrain();
      applyTransform();
    } else {
      fitInteractor();
    }
  }, { passive: true });

  return figure;
}

function renderScene(scene, index) {
  const article = element("article", "scene");
  if (scene.media?.type === "visualization") article.classList.add("scene--visualization");
  article.id = scene.id;
  article.dataset.sceneIndex = index;
  article.setAttribute("aria-hidden", index === state.index ? "false" : "true");

  const copy = element("div", "scene__copy");
  copy.append(element("p", "scene__eyebrow", localize(scene.eyebrow) || scene.kind));
  copy.append(element(index === 0 ? "h1" : "h2", "", localize(scene.title)));
  copy.append(element("p", "scene__body", localize(scene.body)));
  const source = sourceText(scene);
  if (source) copy.append(element("p", "source-line", source));

  if (scene.prompts?.length) {
    const prompts = element("div", "prompt-list");
    scene.prompts.forEach((prompt) => prompts.append(renderPrompt(prompt)));
    copy.append(prompts);
  }

  article.append(copy);
  if (scene.media?.type === "figure" || scene.media?.type === "visualization") {
    const media = element("div", "scene__media");
    media.append(scene.media.type === "figure" ? createFigure(scene.media) : createVisualization(scene.media));
    article.append(media);
  } else {
    article.append(element("div", "scene__media"));
  }

  if (index === state.index) article.classList.add("is-active");
  return article;
}

function updateNavigation() {
  currentLabel.textContent = String(state.index + 1).padStart(2, "0");
  const activeChapterId = state.manifest.scenes[state.index].chapterId;
  document.querySelectorAll(".spine__node").forEach((node) => {
    if (node.dataset.chapterId === activeChapterId) node.setAttribute("aria-current", "step");
    else node.removeAttribute("aria-current");
  });
  document.querySelectorAll("[data-action='previous']").forEach((button) => {
    button.disabled = state.index === 0;
  });
  document.querySelectorAll("[data-action='next']").forEach((button) => {
    button.disabled = state.index === state.manifest.scenes.length - 1;
  });
}

function goTo(nextIndex) {
  if (state.transitioning || nextIndex === state.index) return;
  if (nextIndex < 0 || nextIndex >= state.manifest.scenes.length) return;

  if (activeFigureReset) activeFigureReset();
  state.transitioning = true;
  delete experience.dataset.promptState;
  delete experience.dataset.vizTone;
  const scenes = [...document.querySelectorAll(".scene")];
  const outgoing = scenes[state.index];
  const incoming = scenes[nextIndex];
  outgoing.classList.add("is-leaving");
  incoming.classList.add("is-active");
  incoming.setAttribute("aria-hidden", "false");

  state.index = nextIndex;
  updateNavigation();
  history.replaceState(null, "", `#${state.manifest.scenes[nextIndex].id}`);

  window.setTimeout(() => {
    outgoing.classList.remove("is-active", "is-leaving");
    outgoing.setAttribute("aria-hidden", "true");
    state.transitioning = false;
  }, 920);
}

function renderNavigation() {
  state.manifest.chapters.forEach((chapter) => {
    const index = sceneIndexById(chapter.sceneIds[0]);
    const button = element("button", "spine__node");
    button.type = "button";
    button.dataset.chapterId = chapter.id;
    button.setAttribute("aria-label", `${ui("goTo")}: ${localize(chapter.label)}`);
    button.append(element("span", "", localize(chapter.label)));
    button.addEventListener("click", () => goTo(index));
    spine.append(button);
  });
}

function renderAll() {
  if (activeFigureReset) activeFigureReset();
  delete document.body.dataset.figureFree;
  delete experience.dataset.vizTone;
  stage.replaceChildren();
  spine.replaceChildren();
  const meta = state.manifest.meta;
  document.documentElement.lang = state.language;
  document.title = localize(meta.title);
  shortTitle.textContent = localize(meta.shortTitle) || localize(meta.title);
  document.querySelector("[data-go='0']").setAttribute("aria-label", ui("home"));
  document.querySelector(".skip-link").textContent = ui("skip");
  document.querySelector(".spine").setAttribute("aria-label", ui("narrative"));
  document.querySelector(".pager").setAttribute("aria-label", ui("pager"));
  document.querySelector("[data-action='previous']").textContent = ui("previous");
  document.querySelector("[data-action='next']").textContent = ui("next");
  document.querySelector("#gesture-hint").textContent = ui("gesture");
  languageButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === state.language)));
  state.manifest.scenes.forEach((scene, index) => stage.append(renderScene(scene, index)));
  renderNavigation();
  updateNavigation();
}

function currentSceneElement() {
  return document.querySelector(".scene.is-active");
}

function canScrollScene(scene, direction) {
  if (!scene) return false;
  const maxScroll = scene.scrollHeight - scene.clientHeight;
  if (maxScroll <= 2) return false;
  if (direction > 0) return scene.scrollTop < maxScroll - 2;
  return scene.scrollTop > 2;
}

function scrollCurrentScene(direction) {
  const scene = currentSceneElement();
  if (!canScrollScene(scene, direction)) return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  scene.scrollBy({
    top: direction * Math.max(140, scene.clientHeight * 0.55),
    behavior: reduced ? "auto" : "smooth"
  });
  return true;
}

function bindGlobalInteraction() {
  document.querySelector("[data-action='previous']").addEventListener("click", () => goTo(state.index - 1));
  document.querySelector("[data-action='next']").addEventListener("click", () => goTo(state.index + 1));
  document.querySelector("[data-go='0']").addEventListener("click", () => goTo(0));
  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.language === state.language) return;
      state.language = button.dataset.language;
      state.transitioning = false;
      const sceneHash = `#${state.manifest.scenes[state.index].id}`;
      if (location.protocol === "file:") {
        history.replaceState(null, "", sceneHash);
      } else {
        const url = new URL(location.href);
        url.searchParams.set("lang", state.language);
        history.replaceState(null, "", `${url.pathname}${url.search}${sceneHash}`);
      }
      renderAll();
    });
  });

  window.addEventListener("keydown", (event) => {
    if (document.body.dataset.researchOpen === "true") {
      if (event.key === "Escape") {
        event.preventDefault();
        closeResearchPanel();
      }
      return;
    }
    if (event.defaultPrevented || event.target.closest("[data-media-interactive]")) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(state.index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(state.index - 1);
    } else if (["ArrowDown", "PageDown", " "].includes(event.key)) {
      event.preventDefault();
      if (!scrollCurrentScene(1)) goTo(state.index + 1);
    } else if (["ArrowUp", "PageUp"].includes(event.key)) {
      event.preventDefault();
      if (!scrollCurrentScene(-1)) goTo(state.index - 1);
    }
  });

  window.addEventListener("wheel", (event) => {
    if (document.body.dataset.researchOpen === "true") return;
    if (event.ctrlKey || event.defaultPrevented) return;
    const hoveredScene = event.target.closest(".scene.is-active");
    if (hoveredScene && canScrollScene(hoveredScene, event.deltaY)) {
      state.wheelAmount = 0;
      return;
    }
    state.wheelAmount += event.deltaY;
    window.clearTimeout(state.wheelTimer);
    state.wheelTimer = window.setTimeout(() => { state.wheelAmount = 0; }, 180);
    if (Math.abs(state.wheelAmount) < 72) return;
    goTo(state.index + Math.sign(state.wheelAmount));
    state.wheelAmount = 0;
  }, { passive: true });

  window.addEventListener("touchstart", (event) => {
    if (document.body.dataset.researchOpen === "true") return;
    if (event.target.closest("[data-media-interactive]")) return;
    const touch = event.changedTouches[0];
    state.touchStart = { x: touch.clientX, y: touch.clientY };
  }, { passive: true });

  window.addEventListener("touchend", (event) => {
    if (document.body.dataset.researchOpen === "true") return;
    if (!state.touchStart || event.target.closest("[data-media-interactive]")) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - state.touchStart.x;
    const dy = touch.clientY - state.touchStart.y;
    state.touchStart = null;
    if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      goTo(state.index - Math.sign(dx));
    }
  }, { passive: true });

  window.addEventListener("pointermove", (event) => {
    if (state.pointerFrame) return;
    state.pointerFrame = requestAnimationFrame(() => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      document.documentElement.style.setProperty("--px", x.toFixed(4));
      document.documentElement.style.setProperty("--py", y.toFixed(4));
      state.pointerFrame = 0;
    });
  }, { passive: true });
}

async function start() {
  try {
    if (window.PAPER_MANIFEST) {
      state.manifest = window.PAPER_MANIFEST;
    } else {
      const response = await fetch(manifestUrl);
      if (!response.ok) throw new Error(`Manifest request failed: ${response.status}`);
      state.manifest = await response.json();
    }

    const hashIndex = sceneIndexById(location.hash.slice(1));
    state.index = hashIndex >= 0 ? hashIndex : 0;
    setTheme(state.manifest.theme || {});
    const supported = state.manifest.meta.languages || [state.manifest.meta.language || "zh-CN"];
    const requested = new URL(location.href).searchParams.get("lang");
    state.language = supported.includes(requested) ? requested : (state.manifest.meta.defaultLanguage || supported[0]);
    totalLabel.textContent = String(state.manifest.scenes.length).padStart(2, "0");

    bindGlobalInteraction();
    renderAll();
    experience.setAttribute("aria-busy", "false");
  } catch (error) {
    console.error(error);
    stage.replaceChildren(element("p", "loading-error", "Unable to load the paper scenes. Check manifest-data.js or paper.manifest.json."));
    experience.setAttribute("aria-busy", "false");
  }
}

start();
