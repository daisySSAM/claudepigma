// 로컬 미리보기용 Figma API 목(mock) — code.js를 수정 없이 실행해 DOM으로 렌더하고 레이아웃을 검사한다.
// 텍스트 크기는 브라우저 실제 폰트 메트릭(Noto Sans KR, keep-all 줄바꿈 = 보수적)으로 잰다.
(function () {
  const WEIGHT = { Regular: 400, Medium: 500, Bold: 700 };
  const meas = document.createElement("div");
  meas.style.cssText = "position:absolute;left:-99999px;top:0;visibility:hidden;";
  document.body.appendChild(meas);

  function hex(p) {
    if (!p || !p.length) return "transparent";
    const c = p[0].color, o = p[0].opacity === undefined ? 1 : p[0].opacity;
    return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${o})`;
  }
  class Node {
    constructor(type) { this.type = type; this.x = 0; this.y = 0; this.width = 100; this.height = 100;
      this.children = []; this.fills = []; this.name = type; this.parent = null; }
    resize(w, h) { this.width = w; this.height = h; }
    appendChild(n) { if (n.parent) n.remove(); n.parent = this; this.children.push(n); }
    remove() { if (this.parent) { const a = this.parent.children; const i = a.indexOf(this); if (i >= 0) a.splice(i, 1); this.parent = null; } }
  }
  class TextNode extends Node {
    constructor() { super("TEXT"); this.characters = ""; this.fontSize = 12; this.fontName = { family: "Noto Sans KR", style: "Regular" };
      this.lineHeight = { value: 16, unit: "PIXELS" }; this.letterSpacing = { value: 0 }; this._auto = "WIDTH_AND_HEIGHT";
      this._fixedW = null; this.ranges = []; this.textAlignHorizontal = "LEFT"; }
    _style(el) {
      el.style.fontFamily = `"${this.fontName.family}", "Noto Sans KR", "Malgun Gothic", sans-serif`;
      el.style.fontWeight = WEIGHT[this.fontName.style] || 400;
      el.style.fontSize = this.fontSize + "px";
      el.style.lineHeight = this.lineHeight.value + "px";
      el.style.letterSpacing = (this.letterSpacing.value || 0) + "px";
      el.style.whiteSpace = "pre-wrap"; el.style.wordBreak = "keep-all"; el.style.overflowWrap = "anywhere";
    }
    _measure() {
      const el = document.createElement("div"); this._style(el); el.textContent = this.characters;
      if (this._fixedW !== null) { el.style.width = this._fixedW + "px"; }
      else { el.style.whiteSpace = "pre"; el.style.display = "inline-block"; }
      meas.appendChild(el); const r = el.getBoundingClientRect(); meas.removeChild(el);
      return { w: this._fixedW !== null ? this._fixedW : r.width, h: Math.max(r.height, this.lineHeight.value) };
    }
    get width() { return this._measure().w; } set width(v) {}
    get height() { return this._measure().h; } set height(v) {}
    resize(w) { this._fixedW = w; }
    set textAutoResize(v) { this._auto = v; if (v === "WIDTH_AND_HEIGHT") this._fixedW = null; }
    get textAutoResize() { return this._auto; }
    setRangeFills(a, b, f) { this.ranges.push([a, b, f]); }
  }
  const page = { children: [], selection: [], appendChild(n) { n.parent = page; page.children.push(n); } };
  window.figma = {
    currentPage: page,
    createFrame: () => new Node("FRAME"),
    createRectangle: () => new Node("RECTANGLE"),
    createEllipse: () => new Node("ELLIPSE"),
    createText: () => new TextNode(),
    loadFontAsync: () => (document.fonts ? document.fonts.ready : Promise.resolve()),
    viewport: { scrollAndZoomIntoView() {} },
    notify: (m) => console.warn("notify:", m),
    closePlugin: (m) => { window.__closeMsg = m; window.dispatchEvent(new Event("built")); },
  };

  // 렌더 + 검사
  window.__render = function (root) {
    const report = { pages: 0, overflow: 0, overlap: 0, errors: 0, details: [] };
    const frames = page.children.filter((n) => n.type === "FRAME");
    report.pages = frames.length;
    frames.forEach((f) => {
      const box = document.createElement("section");
      box.className = "page"; box.title = f.name;
      box.style.cssText = `width:${f.width}px;height:${f.height}px;background:${hex(f.fills)};`;
      const cap = document.createElement("div"); cap.className = "cap"; cap.textContent = f.name;
      const wrap = document.createElement("div"); wrap.className = "wrap"; wrap.appendChild(cap); wrap.appendChild(box);
      root.appendChild(wrap);
      const texts = [];
      f.children.forEach((n) => {
        const el = document.createElement("div");
        el.style.cssText = `position:absolute;left:${n.x}px;top:${n.y}px;`;
        if (n.type === "TEXT") {
          n._style(el);
          const w = n.width, h = n.height;
          el.style.width = (n._fixedW !== null ? n._fixedW : w + 1) + "px";
          el.style.color = hex(n.fills); el.style.textAlign = (n.textAlignHorizontal || "LEFT").toLowerCase();
          if (n._fixedW === null) el.style.whiteSpace = "pre";
          const s = n.characters;
          if (n.ranges.length) {
            let pos = 0; n.ranges.sort((a, b) => a[0] - b[0]).forEach(([a, b, fl]) => {
              if (a > pos) el.appendChild(document.createTextNode(s.slice(pos, a)));
              const sp = document.createElement("span"); sp.style.color = hex(fl); sp.style.fontWeight = 700;
              sp.textContent = s.slice(a, b); el.appendChild(sp); pos = b; });
            el.appendChild(document.createTextNode(s.slice(pos)));
          } else el.textContent = s;
          texts.push({ n, x: n.x, y: n.y, w: n._fixedW !== null ? n._fixedW : w, h, s });
        } else {
          el.style.width = n.width + "px"; el.style.height = n.height + "px"; el.style.background = hex(n.fills);
          if (n.type === "ELLIPSE") el.style.borderRadius = "50%";
          else if (n.cornerRadius) el.style.borderRadius = n.cornerRadius + "px";
          if (n.strokes && n.strokes.length) el.style.border = `${n.strokeWeight || 1}px solid ${hex(n.strokes)}`;
        }
        box.appendChild(el);
      });
      // 검사: 본문 하한(788) 넘침 · 좌우 넘침 · 텍스트끼리 겹침
      const isFull = /디바이더|표지|뒤표지/.test(f.name);
      texts.forEach((t) => {
        const isFolio = Math.abs(t.y - 808) < 1;
        if (!isFull && !isFolio && t.y + t.h > 788.5) { report.overflow++; report.details.push(`${f.name}: 하한 넘침 "${t.s.slice(0, 24)}" (${(t.y + t.h).toFixed(1)})`); }
        if (t.x + t.w > f.width - 49 && t.n._fixedW === null && !isFull) { report.overflow++; report.details.push(`${f.name}: 우측 넘침 "${t.s.slice(0, 24)}"`); }
      });
      for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
        const a = texts[i], b = texts[j];
        // 실제 잉크 폭: 고정폭 텍스트는 마지막 줄 길이를 모르므로 박스 기준(보수적), 정렬 오른쪽 라벨은 제외
        if (a.n.textAlignHorizontal === "RIGHT" || b.n.textAlignHorizontal === "RIGHT") continue;
        if (a.n.textAlignHorizontal === "CENTER" || b.n.textAlignHorizontal === "CENTER") continue;
        const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
        const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
        if (ix > 1 && iy > 2) { report.overlap++; report.details.push(`${f.name}: 겹침 "${a.s.slice(0, 16)}" × "${b.s.slice(0, 16)}"`); }
      }
    });
    return report;
  };
})();
