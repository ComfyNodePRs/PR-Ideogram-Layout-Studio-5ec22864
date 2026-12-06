import { app } from "../../../scripts/app.js";
import { api } from "../../../scripts/api.js";

const STYLE_ID = "ideogram-layout-studio-css";
const CSS_TEXT = `
.ils-root {
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, "PingFang SC", "Microsoft YaHei", sans-serif;
  color: #e5e7eb;
  background: #1b1d22;
  border: 1px solid #323642;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  min-height: 640px;
  font-size: 12px;
  user-select: none;
}
.ils-root * { box-sizing: border-box; }
.ils-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  background: #23262e;
  border-bottom: 1px solid #323642;
  flex-shrink: 0;
}
.ils-badge {
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 11px;
  color: #9ca3af;
  background: #181a20;
  border: 1px solid #323642;
  padding: 2px 7px;
  border-radius: 4px;
}
.ils-badge.linked { color: #60a5fa; border-color: rgba(96,165,250,0.4); }
.ils-switch {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  background: #181a20;
  border: 1px solid #323642;
  padding: 3px 8px;
  border-radius: 5px;
  font-weight: 500;
}
.ils-body {
  display: grid;
  grid-template-columns: minmax(320px, 34%) minmax(360px, 34%) minmax(340px, 32%);
  flex: 1;
  min-height: 0;
}
.ils-left, .ils-mid {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 10px;
  background: #16181d;
  border-right: 1px solid #323642;
  min-height: 0;
}
.ils-mid {
  background: #1b1d22;
  overflow-y: auto;
}
.ils-toolbar, .ils-align-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  flex-wrap: wrap;
}
.ils-btn-group { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
.ils-btn {
  background: #252832;
  color: #e5e7eb;
  border: 1px solid #383d4b;
  border-radius: 4px;
  padding: 3px 7px;
  font-size: 11px;
  cursor: pointer;
  line-height: 1.3;
}
.ils-btn:hover:not(:disabled) { border-color: #60a5fa; color: #fff; }
.ils-btn:disabled { opacity: 0.4; cursor: default; }
.ils-btn.primary { background: #2563eb; border-color: #3b82f6; color: #fff; }
.ils-btn.danger { color: #f87171; }
.ils-btn.danger:hover:not(:disabled) { border-color: #f87171; color: #fca5a5; }
.ils-stage {
  position: relative;
  flex: 1;
  min-height: 240px;
  background: #111318;
  border: 1px solid #2b2f3a;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  overflow: hidden;
}
.ils-mask {
  position: absolute;
  inset: 0;
  z-index: 40;
  background: rgba(17,19,24,0.84);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 12px;
  gap: 4px;
}
.ils-paper {
  position: relative;
  flex-shrink: 0;
  background-color: #1f222a;
  background-image: radial-gradient(#323642 1px, transparent 1px);
  background-size: 14px 14px;
  border: 1px solid #454b5c;
  box-shadow: 0 4px 14px rgba(0,0,0,0.45);
  cursor: crosshair;
  overflow: hidden;
  background-position: center;
  background-repeat: no-repeat;
}
.ils-snap-v, .ils-snap-h {
  position: absolute;
  pointer-events: none;
  z-index: 30;
}
.ils-snap-v { top: 0; bottom: 0; border-left: 1px dashed #60a5fa; }
.ils-snap-h { left: 0; right: 0; border-top: 1px dashed #60a5fa; }
.ils-box {
  position: absolute;
  border-style: solid;
  border-width: 1.5px;
  border-radius: 2px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.ils-box.selected {
  box-shadow: 0 0 0 1.5px rgba(255,255,255,0.85);
  z-index: 21 !important;
  cursor: move;
}
.ils-box.active {
  box-shadow: 0 0 0 2px #fff;
  z-index: 22 !important;
  cursor: move;
}
.ils-box-top {
  display: flex;
  align-items: stretch;
  width: 100%;
  pointer-events: none;
}
.ils-box-head {
  display: inline-flex;
  align-items: center;
  font-size: 9px;
  font-weight: 700;
  padding: 0 4px;
  line-height: 1.35;
  flex-shrink: 0;
  pointer-events: none;
}
.ils-box-swatches {
  display: flex;
  height: 4px;
  flex: 1;
  pointer-events: none;
}
.ils-box-body {
  padding: 2px 4px;
  font-size: 9.5px;
  line-height: 1.25;
  color: rgba(243,244,246,0.78);
  overflow: hidden;
  text-overflow: ellipsis;
  pointer-events: none;
  text-shadow: 0 1px 2px rgba(0,0,0,0.9);
}
.ils-handle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: #fff;
  border: 1px solid #111;
  border-radius: 1px;
  z-index: 25;
}
.ils-handle.nw { top: -4px; left: -4px; cursor: nwse-resize; }
.ils-handle.n  { top: -4px; left: calc(50% - 4px); cursor: ns-resize; }
.ils-handle.ne { top: -4px; right: -4px; cursor: nesw-resize; }
.ils-handle.e  { top: calc(50% - 4px); right: -4px; cursor: ew-resize; }
.ils-handle.se { bottom: -4px; right: -4px; cursor: nwse-resize; }
.ils-handle.s  { bottom: -4px; left: calc(50% - 4px); cursor: ns-resize; }
.ils-handle.sw { bottom: -4px; left: -4px; cursor: nesw-resize; }
.ils-handle.w  { top: calc(50% - 4px); left: -4px; cursor: ew-resize; }

.ils-right {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px 10px;
  overflow-y: auto;
  min-height: 0;
  background: #1b1d22;
}
.ils-section {
  background: #22252d;
  border: 1px solid #323642;
  border-radius: 6px;
  padding: 7px 9px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ils-sec-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
  font-size: 11px;
  color: #d1d5db;
}
.ils-grid2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px;
}
.ils-field {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ils-label {
  font-size: 10px;
  color: #9ca3af;
}
.ils-field-row {
  display: flex;
  gap: 4px;
  align-items: center;
}
.ils-field-row .ils-input { flex: 1; min-width: 0; }
.ils-field-row .ils-preset { width: 118px; flex-shrink: 0; }
.ils-input, .ils-textarea, .ils-select, .ils-preset {
  width: 100%;
  background: #15171c;
  color: #e5e7eb;
  border: 1px solid #353945;
  border-radius: 4px;
  padding: 4px 6px;
  font-size: 11px;
  font-family: inherit;
  user-select: text;
}
.ils-textarea { resize: vertical; min-height: 44px; line-height: 1.35; }
.ils-input:focus, .ils-textarea:focus, .ils-select:focus {
  outline: none;
  border-color: #60a5fa;
}
.ils-palette {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
}
.ils-swatch {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 1px solid rgba(255,255,255,0.28);
  cursor: pointer;
  position: relative;
}
.ils-swatch:hover::after {
  content: "×";
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,0.6);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}
.ils-chips {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
.ils-chip {
  background: #181a20;
  border: 1px solid #353945;
  color: #d1d5db;
  border-radius: 4px;
  padding: 2px 6px;
  font-size: 10px;
  cursor: pointer;
}
.ils-chip.active {
  border-color: #60a5fa;
  background: rgba(59,130,246,0.2);
  color: #fff;
}
.ils-drawer {
  background: #181a20;
  border: 1px solid #323642;
  border-radius: 6px;
  padding: 5px 8px;
}
.ils-drawer summary {
  cursor: pointer;
  font-size: 11px;
  font-weight: 600;
  color: #9ca3af;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.ils-tabs {
  display: flex;
  gap: 4px;
  margin: 6px 0;
}
.ils-tab {
  background: #23262e;
  border: 1px solid #353945;
  color: #9ca3af;
  border-radius: 4px;
  padding: 2px 8px;
  font-size: 10px;
  cursor: pointer;
}
.ils-tab.active { color: #fff; border-color: #60a5fa; background: #1e293b; }
.ils-json {
  width: 100%;
  min-height: 110px;
  background: #111318;
  color: #93c5fd;
  border: 1px solid #2e323d;
  border-radius: 4px;
  padding: 6px;
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 10px;
  resize: vertical;
  user-select: text;
}
.ils-hint { font-size: 10px; color: #6b7280; }
`;

function ensureStyles() {
  if (document.getElementById(STYLE_ID)) return;
  const st = document.createElement("style");
  st.id = STYLE_ID;
  st.textContent = CSS_TEXT;
  document.head.appendChild(st);
}

const I18N = {
  zh: {
    title: "Ideogram 布局工作台",
    enableLayout: "启用布局框",
    preserveBg: "保持原图",
    showLabels: "框内文字",
    dup: "复制",
    tplPick: "版式模板...",
    boxEnabled: "启用此框",
    tabMing: "Ming Caption",
    skippedTag: "已跳过",
    addObj: "+ 物体",
    addText: "+ 文本",
    undo: "撤销",
    del: "删除",
    clear: "清空",
    alignL: "左",
    alignCX: "中X",
    alignR: "右",
    alignT: "顶",
    alignCY: "中Y",
    alignB: "底",
    distX: "均X",
    distY: "均Y",
    globalTitle: "全局提示词 (Ideogram)",
    highLevel: "高级描述 (high_level_description)",
    background: "背景环境 (background)",
    style: "风格类型 (style)",
    artStyle: "艺术风格 (art_style)",
    photo: "摄影参数 (photo)",
    aesthetics: "美学 (aesthetics)",
    lighting: "光照 (lighting)",
    medium: "媒介 (medium)",
    palette: "全局色板",
    boxTitle: "元素属性",
    noBox: "在左侧画布拖拽建框，或点击已有框进行编辑",
    boxType: "类型",
    objType: "物体 (obj)",
    textType: "文本 (text)",
    boxText: "文本内容 (text)",
    boxDesc: "元素描述 (desc)",
    boxPalette: "局部色板 (最多5色)",
    moveUp: "上移",
    moveDown: "下移",
    drawerTitle: "实时 JSON / 数据预览与导入",
    tabIdeogram: "Ideogram JSON",
    tabElements: "Elements & BBoxes",
    copy: "复制",
    copied: "已复制",
    importJson: "导入 JSON",
    importOk: (n) => `已导入 ${n} 个元素`,
    importErr: (m) => `导入失败: ${m}`,
    disabledTitle: "布局框已禁用",
    disabledDesc: "当前仅输出全局提示词，保留已有框数据",
    hint: "空白处拖拽建框 · Shift+点击多选 · Alt+点击切换重叠框 · Del删除",
    styleArtOpt: "艺术风格 (art_style)",
    stylePhotoOpt: "摄影写实 (photo)",
    styleNoneOpt: "无风格 (none)",
    presetPick: "选择预设...",
    addColor: "+",
  },
  en: {
    title: "Ideogram Layout Studio",
    enableLayout: "Enable Layout",
    preserveBg: "Keep Original",
    showLabels: "Labels",
    dup: "Dup",
    tplPick: "Templates...",
    boxEnabled: "Active",
    tabMing: "Ming Caption",
    skippedTag: "skip",
    addObj: "+ Object",
    addText: "+ Text",
    undo: "Undo",
    del: "Del",
    clear: "Clear",
    alignL: "L",
    alignCX: "CX",
    alignR: "R",
    alignT: "T",
    alignCY: "CY",
    alignB: "B",
    distX: "DistX",
    distY: "DistY",
    globalTitle: "Global Prompt (Ideogram)",
    highLevel: "High-Level Description",
    background: "Background / Environment",
    style: "Style",
    artStyle: "Art Style",
    photo: "Photo Details",
    aesthetics: "Aesthetics",
    lighting: "Lighting",
    medium: "Medium",
    palette: "Color Palette",
    boxTitle: "Element Inspector",
    noBox: "Drag on canvas to create a box, or click an existing box",
    boxType: "Type",
    objType: "Object (obj)",
    textType: "Text (text)",
    boxText: "Text Content",
    boxDesc: "Description (desc)",
    boxPalette: "Element Palette (max 5)",
    moveUp: "Up",
    moveDown: "Down",
    drawerTitle: "Live JSON Preview & Import",
    tabIdeogram: "Ideogram JSON",
    tabElements: "Elements & BBoxes",
    copy: "Copy",
    copied: "Copied",
    importJson: "Import JSON",
    importOk: (n) => `Imported ${n} element(s)`,
    importErr: (m) => `Import error: ${m}`,
    disabledTitle: "Layout Disabled",
    disabledDesc: "Outputs global prompt only while preserving box data",
    hint: "Drag empty to draw · Shift+Click multi-select · Alt+Click cycle · Del remove",
    styleArtOpt: "Art Style (art_style)",
    stylePhotoOpt: "Photo (photo)",
    styleNoneOpt: "None (none)",
    presetPick: "Presets...",
    addColor: "+",
  },
};

const PRESETS = {
  art_style: [
    ["世纪中叶丝网印刷海报", "mid-century screen-print travel-poster illustration, flat unmodulated colour planes, hand-cut stencil edges, warm off-white paper stock with fine print grain"],
    ["现代极简扁平矢量", "modern minimalist flat vector illustration, clean geometric shapes, bold color blocking"],
    ["日系赛璐璐动漫", "Japanese cel-shaded anime illustration, crisp line art, expressive lighting"],
    ["吉卜力手绘水彩", "Studio Ghibli inspired hand-painted watercolor style, soft organic textures, nostalgic warmth"],
    ["赛博朋克霓虹插画", "cyberpunk futuristic illustration, neon glow, high-tech urban grit"],
    ["包豪斯几何构成", "Bauhaus geometric modernist poster design, primary shapes, structured grid"],
    ["复古波普艺术", "retro pop art style, Ben-Day halftone dots, bold comic outlines"],
    ["浮世绘木刻版画", "traditional Ukiyo-e woodblock print style, mineral pigments, flowing linework"],
    ["3D皮克斯风格", "Pixar-style 3D stylized character render, subsurface scattering, soft studio charm"],
    ["厚涂油画质感", "expressive impasto oil painting, rich visible brushstrokes, painterly texture"],
    ["黑白钢笔线稿", "fine ink line art and crosshatching on textured cream paper"],
    ["瑞士国际主义排版", "Swiss international typographic style, asymmetric grid, clean sans-serif hierarchy"],
    ["新中式国潮插画", "modern Chinese guochao illustration, intricate traditional motifs, contemporary flat color"],
    ["蒸汽波复古合成", "vaporwave retro synthwave aesthetic, chrome gradients, 80s grid horizon"],
  ],
  photo: [
    ["35mm 人文纪实", "35mm lens, f/2.8, natural film grain, candid documentary framing"],
    ["85mm 人像浅景深", "85mm portrait lens, f/1.4, creamy bokeh, shallow depth of field"],
    ["24mm 建筑广角", "24mm wide-angle lens, f/8, deep focus, crisp architectural lines"],
    ["50mm 标准写实", "50mm prime lens, f/2.0, natural perspective, sharp focus"],
    ["100mm 微距特写", "100mm macro lens, f/4, extreme surface detail"],
    ["柯达 Portra 400 胶片", "Kodak Portra 400 35mm film, warm skin tones, subtle organic grain"],
    ["电影变形宽银幕", "anamorphic cinema lens, 2.39:1 aspect feel, subtle horizontal flare"],
    ["商业棚拍中画幅", "medium format 80mm studio photography, ultra sharp, clean commercial finish"],
  ],
  aesthetics: [
    ["复古怀旧 · 中世纪现代", "mid-century modern, vintage travel poster, classical grace, nostalgic, artful"],
    ["极简主义 · 留白高级感", "minimalist, clean, generous negative space, editorial sophistication"],
    ["电影感 · 情绪低饱和", "cinematic, moody, desaturated, atmospheric storytelling"],
    ["高饱和活力 · 波普撞色", "vibrant, high saturation, bold contrasting colors, energetic"],
    ["梦幻柔焦 · 空灵唯美", "dreamy, ethereal, soft pastel tones, delicate romanticism"],
    ["暗黑哥特 · 戏剧张力", "dark gothic, dramatic chiaroscuro, intense high contrast"],
    ["清新日系 · 通透自然", "fresh, airy, natural daylight, serene everyday warmth"],
    ["奢华精致 · 杂志大片", "luxury, refined, high-fashion editorial, sleek polish"],
    ["工业粗野 · 机械蓝图", "industrial brutalist, raw utilitarian, technical blueprint feel"],
  ],
  lighting: [
    ["午后硬朗斜射阳光", "hard late-afternoon sun from the upper right throwing crisp diagonal shadows; no gradients"],
    ["黄金时刻暖阳", "golden hour warm sunlight, long soft shadows, rich amber rim glow"],
    ["柔和漫射棚拍光", "soft diffused studio lighting, even illumination, gentle shadow wrap"],
    ["戏剧性伦勃朗光", "dramatic Rembrandt chiaroscuro lighting, deep shadows, sculpted highlights"],
    ["逆光轮廓光", "strong rim light, backlit silhouette against bright sky"],
    ["阴天均匀柔光", "overcast soft ambient daylight, no harsh shadows, true-to-life colors"],
    ["赛博霓虹双色光", "neon dual-tone cyan and magenta lighting, glossy reflections"],
    ["体积光 / 丁达尔效应", "volumetric god rays piercing through atmospheric haze"],
    ["暖色室内烛光/钨丝灯", "warm tungsten indoor lighting, cozy ambient glow"],
  ],
  medium: [
    ["平面设计 (graphic_design)", "graphic_design"],
    ["摄影照片 (photograph)", "photograph"],
    ["数字插画 (illustration)", "illustration"],
    ["3D 渲染 (3d_render)", "3d_render"],
    ["油画 / 绘画 (painting)", "painting"],
    ["矢量艺术 (vector_art)", "vector_art"],
    ["水彩画 (watercolor)", "watercolor"],
    ["丝网版画 (screen_print)", "screen_print"],
    ["概念设计 (concept_art)", "concept_art"],
    ["动漫二次元 (anime)", "anime"],
    ["像素画 (pixel_art)", "pixel_art"],
    ["黏土定格 (claymation)", "claymation"],
    ["拼贴艺术 (collage)", "collage"],
  ],
};

const LAYOUT_TEMPLATES = {
  poster: {
    label: "经典海报 (标题+主体+副标)",
    boxes: [
      { type: "text", text: "主标题 TITLE", desc: "顶部醒目大标题文字，居中排版", x: 0.08, y: 0.06, w: 0.84, h: 0.14 },
      { type: "obj", text: "", desc: "画面视觉核心主体，位于中央构图焦点", x: 0.16, y: 0.24, w: 0.68, h: 0.56 },
      { type: "text", text: "副标题说明文字", desc: "底部居中精致副标题与日期信息", x: 0.14, y: 0.84, w: 0.72, h: 0.1 },
    ],
  },
  bottom_text: {
    label: "底部加字横幅",
    boxes: [
      { type: "text", text: "在此输入标题文字", desc: "底部居中醒目排版标题，与画面光影和色调和谐融合", x: 0.08, y: 0.82, w: 0.84, h: 0.12 },
    ],
  },
  ecommerce: {
    label: "电商主图 (顶标+产品+卖点)",
    boxes: [
      { type: "text", text: "限时特惠 · 新品上市", desc: "顶部促销利益点标签条，清晰易读", x: 0.08, y: 0.04, w: 0.84, h: 0.1 },
      { type: "obj", text: "", desc: "核心商品特写主体，质感精致，光影立体", x: 0.18, y: 0.18, w: 0.64, h: 0.56 },
      { type: "text", text: "核心卖点 · 品质保障", desc: "底部卖点文案与价格角标区域", x: 0.1, y: 0.78, w: 0.8, h: 0.16 },
    ],
  },
  split_lr: {
    label: "左右图文分栏",
    boxes: [
      { type: "obj", text: "", desc: "左侧主体视觉画面区域", x: 0.05, y: 0.1, w: 0.44, h: 0.8 },
      { type: "text", text: "主标题", desc: "右侧上方大标题文字", x: 0.54, y: 0.16, w: 0.41, h: 0.18 },
      { type: "text", text: "详细说明正文内容", desc: "右侧下方正文与要点排版", x: 0.54, y: 0.4, w: 0.41, h: 0.44 },
    ],
  },
  cards_3: {
    label: "三列卡片排版",
    boxes: [
      { type: "obj", text: "", desc: "左列视觉元素", x: 0.05, y: 0.14, w: 0.28, h: 0.62 },
      { type: "obj", text: "", desc: "中列视觉元素", x: 0.36, y: 0.14, w: 0.28, h: 0.62 },
      { type: "obj", text: "", desc: "右列视觉元素", x: 0.67, y: 0.14, w: 0.28, h: 0.62 },
      { type: "text", text: "底部总标题", desc: "底部居中通栏标题", x: 0.1, y: 0.82, w: 0.8, h: 0.1 },
    ],
  },
};

function gcdInt(a, b) {
  a = Math.abs(Math.round(a)) || 1;
  b = Math.abs(Math.round(b)) || 1;
  while (b) { const t = b; b = a % b; a = t; }
  return a || 1;
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const grid1000 = (v) => Math.max(0, Math.min(1000, Math.round(v * 1000)));

function contrastColor(hex) {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex || "");
  if (!m) return "#fff";
  const lum = 0.299 * parseInt(m[1], 16) + 0.587 * parseInt(m[2], 16) + 0.114 * parseInt(m[3], 16);
  return lum > 145 ? "#111827" : "#ffffff";
}

function resolveLiveBg(node) {
  const inp = node.inputs?.find((i) => i.name === "background");
  if (!inp || inp.link == null || !app.graph) return "";
  const link = app.graph.links?.[inp.link];
  if (!link) return "";
  const src = app.graph.getNodeById(link.origin_id);
  if (!src) return "";
  if (src.imgs?.[0]?.src) return src.imgs[0].src;
  const imgW = src.widgets?.find((w) => w.name === "image");
  if (imgW?.value && typeof imgW.value === "string") {
    const parts = imgW.value.split("/");
    const filename = parts.pop();
    const subfolder = parts.join("/");
    return api.apiURL(`/view?filename=${encodeURIComponent(filename)}&type=input&subfolder=${encodeURIComponent(subfolder)}`);
  }
  return "";
}

function normBbox(b) {
  const x = Number(b.x || 0);
  const y = Number(b.y || 0);
  const w = Number(b.w || 0);
  const h = Number(b.h || 0);
  let ymin = grid1000(y);
  let xmin = grid1000(x);
  let ymax = grid1000(y + h);
  let xmax = grid1000(x + w);
  if (ymin > ymax) [ymin, ymax] = [ymax, ymin];
  if (xmin > xmax) [xmin, xmax] = [xmax, xmin];
  return [ymin, xmin, ymax, xmax];
}

function buildElementsJS(boxes) {
  return boxes.map((b) => {
    const etype = b.type === "text" ? "text" : "obj";
    const el = { type: etype, bbox: normBbox(b) };
    if (etype === "text") el.text = b.text || "";
    el.desc = b.desc || "";
    if (Array.isArray(b.palette) && b.palette.length) el.color_palette = b.palette.slice(0, 5);
    return el;
  });
}

function isBoxSkippedByPreserve(b, boxes, preserve) {
  if (!preserve || boxes.length <= 1) return false;
  const activeBoxes = boxes.filter((x) => x.enabled !== false);
  if (activeBoxes.length <= 1) return false;
  return b.type !== "text" && b.x <= 0.01 && b.y <= 0.01 && b.w >= 0.98 && b.h >= 0.98;
}

function buildIdeogramJsonJS(state) {
  const preserve = !!state.preserve_bg;
  let boxes = state.enabled ? (state.boxes || []).filter((b) => b.enabled !== false) : [];
  if (preserve && boxes.length > 1) {
    const filtered = boxes.filter(
      (b) => !(b.type !== "text" && b.x <= 0.01 && b.y <= 0.01 && b.w >= 0.98 && b.h >= 0.98)
    );
    if (filtered.length) boxes = filtered;
  }
  const elements = buildElementsJS(boxes);
  const out = {};
  let highLevel = state.high_level_description || "";
  let bgDesc = state.background || "";
  if (preserve) {
    const prefix = "Keep the original background, scene, composition, and lighting from image 1 completely unchanged; only add or edit the specified elements.";
    highLevel = highLevel.trim() ? `${prefix} ${highLevel}` : prefix;
    const bgPrefix = "Keep the original reference image background completely unchanged.";
    bgDesc = bgDesc.trim() ? `${bgPrefix} ${bgDesc}` : bgPrefix;
  }
  if (highLevel.trim()) {
    out.high_level_description = highLevel;
  }
  const kind = preserve ? "none" : (state.style || "none");
  if (kind !== "none") {
    const sd = {
      aesthetics: state.aesthetics || "",
      lighting: state.lighting || "",
    };
    if (kind === "photo") {
      sd.photo = state.photo || "";
      sd.medium = state.medium || "";
    } else {
      sd.medium = state.medium || "";
      sd.art_style = state.art_style || "";
    }
    if (Array.isArray(state.color_palette) && state.color_palette.length) {
      sd.color_palette = state.color_palette;
    }
    out.style_description = sd;
  }
  out.compositional_deconstruction = {
    background: bgDesc,
    elements,
  };
  return out;
}

function buildMingCaptionJS(state, dims) {
  const cap = buildIdeogramJsonJS(state);
  const g = gcdInt(dims.w, dims.h);
  const sd = cap.style_description || {};
  const hasSd = !!cap.style_description;
  const styleVal = sd.art_style || sd.photo || "";
  const imageStyle = hasSd ? `${sd.medium || ""}; ${styleVal}; aesthetics: ${sd.aesthetics || ""}` : "";
  const comp = cap.compositional_deconstruction || {};
  const baseDesc = [cap.high_level_description || "", comp.background || ""].map((s) => s.trim()).filter(Boolean).join(" ");
  const layers = [
    {
      description: baseDesc,
      coordinates: "cx: 0.500, cy: 0.500, w: 1.000, h: 1.000",
      hierarchy_and_relation: "Base layer: fills the whole canvas, behind every other layer.",
      color_specs: sd.color_palette || [],
    },
  ];
  (comp.elements || []).forEach((el) => {
    const [ymin, xmin, ymax, xmax] = el.bbox || [0, 0, 1000, 1000];
    const cx = (xmin + xmax) / 2000;
    const cy = (ymin + ymax) / 2000;
    const bw = (xmax - xmin) / 1000;
    const bh = (ymax - ymin) / 1000;
    const prefix = el.text ? `Text layer reading "${el.text}". ` : "";
    layers.push({
      description: `${prefix}${el.desc || ""}`,
      coordinates: `cx: ${cx.toFixed(3)}, cy: ${cy.toFixed(3)}, w: ${bw.toFixed(3)}, h: ${bh.toFixed(3)}`,
      hierarchy_and_relation: "Sits above the layers listed before it.",
      color_specs: el.color_palette || [],
    });
  });
  return {
    canvas_settings: {
      aspect_ratio: `${Math.round(dims.w / g)}:${Math.round(dims.h / g)}, ${dims.w} × ${dims.h} px`,
      ambient_lighting: sd.lighting || "",
      image_style: imageStyle,
    },
    layers,
  };
}

function resolveLiveDims(node, wWidget, hWidget) {
  let w = Number(wWidget?.value) || 896;
  let h = Number(hWidget?.value) || 1152;
  let linked = false;
  const readUpstreamInt = (slotName) => {
    const inp = node.inputs?.find((i) => i.name === slotName);
    if (!inp || inp.link == null || !app.graph) return null;
    const link = app.graph.links?.[inp.link];
    if (!link) return null;
    const src = app.graph.getNodeById(link.origin_id);
    if (!src) return null;
    if (src.type === "GetImageSize") {
      const imgInp = src.inputs?.find((i) => i.name === "image");
      const imgLink = imgInp?.link != null ? app.graph.links?.[imgInp.link] : null;
      const imgSrc = imgLink ? app.graph.getNodeById(imgLink.origin_id) : null;
      const imgEl = imgSrc?.imgs?.[0];
      if (imgEl?.naturalWidth && imgEl?.naturalHeight) {
        return slotName === "width" ? imgEl.naturalWidth : imgEl.naturalHeight;
      }
    }
    const wdg = src.widgets?.find((x) => typeof x.value === "number");
    return wdg ? Number(wdg.value) : null;
  };
  const uw = readUpstreamInt("width");
  const uh = readUpstreamInt("height");
  if (uw && uw > 0) { w = uw; linked = true; }
  if (uh && uh > 0) { h = uh; linked = true; }
  return { w: Math.max(64, Math.round(w)), h: Math.max(64, Math.round(h)), linked };
}

function createPaletteEditor(container, colors, maxColors, onChange) {
  container.innerHTML = "";
  (colors || []).forEach((hex, idx) => {
    const sw = document.createElement("div");
    sw.className = "ils-swatch";
    sw.style.background = hex;
    sw.title = hex;
    sw.onclick = () => {
      const next = colors.filter((_, i) => i !== idx);
      onChange(next);
    };
    container.appendChild(sw);
  });
  if ((colors || []).length < maxColors) {
    const wrap = document.createElement("label");
    wrap.style.cssText = "position:relative;display:inline-flex;align-items:center;justify-content:center;width:20px;height:18px;border:1px dashed #60a5fa;border-radius:4px;color:#93c5fd;font-size:13px;font-weight:700;cursor:pointer;line-height:1;";
    wrap.title = "添加颜色";
    wrap.textContent = "+";
    const picker = document.createElement("input");
    picker.type = "color";
    picker.value = "#3b82f6";
    picker.style.cssText = "position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;";
    picker.onchange = () => {
      const val = picker.value.toUpperCase();
      if (!(colors || []).some((c) => String(c).toUpperCase() === val)) {
        onChange([...(colors || []), val]);
      }
    };
    wrap.appendChild(picker);
    container.appendChild(wrap);
  }
}

app.registerExtension({
  name: "Ideogram.LayoutStudio",
  async beforeRegisterNodeDef(nodeType, nodeData) {
    if (nodeData.name !== "IdeogramLayoutStudio") return;

    const origCreated = nodeType.prototype.onNodeCreated;
    nodeType.prototype.onNodeCreated = function () {
      const r = origCreated?.apply(this, arguments);
      ensureStyles();
      const node = this;
      node.size = [Math.max(node.size?.[0] || 0, 1160), Math.max(node.size?.[1] || 0, 700)];

      const stateWidget = node.widgets?.find((w) => w.name === "state_json");
      const wWidget = node.widgets?.find((w) => w.name === "width");
      const hWidget = node.widgets?.find((w) => w.name === "height");

      if (stateWidget) {
        stateWidget.type = "hidden";
        stateWidget.computeSize = () => [0, -4];
      }
      const removeStateSocket = () => {
        const idx = node.inputs?.findIndex((i) => i.name === "state_json");
        if (idx != null && idx >= 0) node.removeInput(idx);
      };
      removeStateSocket();

      let lang = "zh";
      let nextId = 1;
      let selectedId = null;
      let selectedIds = new Set();
      let previewTab = "ideogram";
      let showLabels = true;
      let history = [];
      let curDims = { w: 896, h: 1152, linked: false };
      let curBgUrl = "";
      let executedBgUrl = "";
      let state = {
        enabled: true,
        preserve_bg: false,
        high_level_description: "",
        background: "",
        style: "art_style",
        photo: "",
        art_style: "",
        aesthetics: "",
        lighting: "",
        medium: "graphic_design",
        color_palette: [],
        boxes: [],
      };

      const root = document.createElement("div");
      root.className = "ils-root";
      root.tabIndex = 0;
      root.innerHTML = `
        <div class="ils-topbar">
          <div class="ils-btn-group">
            <strong data-i18n="title">Ideogram 布局工作台</strong>
            <span class="ils-badge" data-el="dimsBadge">896 × 1152</span>
          </div>
          <div class="ils-btn-group">
            <label class="ils-switch">
              <input type="checkbox" data-el="chkPreserveBg" />
              <span data-i18n="preserveBg">保持原图</span>
            </label>
            <label class="ils-switch">
              <input type="checkbox" data-el="chkEnabled" checked />
              <span data-i18n="enableLayout">启用布局框</span>
            </label>
            <button type="button" class="ils-btn" data-el="btnLang">中 / EN</button>
          </div>
        </div>
        <div class="ils-body">
          <div class="ils-left">
            <div class="ils-toolbar">
              <div class="ils-btn-group">
                <button type="button" class="ils-btn primary" data-el="btnAddObj" data-i18n="addObj">+ 物体</button>
                <button type="button" class="ils-btn" data-el="btnAddText" data-i18n="addText">+ 文本</button>
                <button type="button" class="ils-btn" data-el="btnDup" data-i18n="dup">复制</button>
                <select class="ils-preset" style="width:94px;" data-el="selTpl"></select>
              </div>
              <div class="ils-btn-group">
                <label class="ils-switch" style="padding:2px 6px;font-size:10px;">
                  <input type="checkbox" data-el="chkShowLabels" checked />
                  <span data-i18n="showLabels">框内文字</span>
                </label>
                <button type="button" class="ils-btn" data-el="btnUndo" data-i18n="undo">撤销</button>
                <button type="button" class="ils-btn danger" data-el="btnDel" data-i18n="del">删除</button>
                <button type="button" class="ils-btn danger" data-el="btnClear" data-i18n="clear">清空</button>
              </div>
            </div>
            <div class="ils-align-bar" data-el="alignBar">
              <div class="ils-btn-group">
                <button type="button" class="ils-btn" data-align="left" data-i18n="alignL">左</button>
                <button type="button" class="ils-btn" data-align="cx" data-i18n="alignCX">中X</button>
                <button type="button" class="ils-btn" data-align="right" data-i18n="alignR">右</button>
                <button type="button" class="ils-btn" data-align="top" data-i18n="alignT">顶</button>
                <button type="button" class="ils-btn" data-align="cy" data-i18n="alignCY">中Y</button>
                <button type="button" class="ils-btn" data-align="bottom" data-i18n="alignB">底</button>
                <button type="button" class="ils-btn" data-align="distX" data-i18n="distX">均X</button>
                <button type="button" class="ils-btn" data-align="distY" data-i18n="distY">均Y</button>
              </div>
            </div>
            <div class="ils-stage" data-el="stage">
              <div class="ils-paper" data-el="paper"></div>
              <div class="ils-mask" data-el="mask" style="display:none;">
                <strong data-i18n="disabledTitle">布局框已禁用</strong>
                <span class="ils-hint" data-i18n="disabledDesc"></span>
              </div>
            </div>
            <div class="ils-hint" data-i18n="hint"></div>
          </div>
          <div class="ils-mid">
            <div class="ils-section">
              <div class="ils-sec-title"><span data-i18n="globalTitle">全局提示词 (Ideogram)</span></div>
              <div class="ils-field">
                <label class="ils-label" data-i18n="highLevel"></label>
                <textarea class="ils-textarea" style="min-height:66px;" data-el="inpHigh"></textarea>
              </div>
              <div class="ils-field">
                <label class="ils-label" data-i18n="background"></label>
                <textarea class="ils-textarea" style="min-height:66px;" data-el="inpBg"></textarea>
              </div>
              <div class="ils-field">
                <label class="ils-label" data-i18n="style"></label>
                <select class="ils-select" data-el="selStyle">
                  <option value="art_style" data-i18n="styleArtOpt">艺术风格 (art_style)</option>
                  <option value="photo" data-i18n="stylePhotoOpt">摄影写实 (photo)</option>
                  <option value="none" data-i18n="styleNoneOpt">无风格 (none)</option>
                </select>
              </div>
              <div class="ils-field" data-el="styleSubField">
                <label class="ils-label" data-el="styleSubLabel"></label>
                <div class="ils-field-row">
                  <input class="ils-input" data-el="inpStyleSub" />
                  <select class="ils-preset" data-el="preStyleSub"></select>
                </div>
              </div>
              <div class="ils-field">
                <label class="ils-label" data-i18n="aesthetics"></label>
                <div class="ils-field-row">
                  <input class="ils-input" data-el="inpAes" />
                  <select class="ils-preset" data-el="preAes"></select>
                </div>
              </div>
              <div class="ils-field">
                <label class="ils-label" data-i18n="lighting"></label>
                <div class="ils-field-row">
                  <input class="ils-input" data-el="inpLight" />
                  <select class="ils-preset" data-el="preLight"></select>
                </div>
              </div>
              <div class="ils-field">
                <label class="ils-label" data-i18n="medium"></label>
                <div class="ils-field-row">
                  <input class="ils-input" data-el="inpMed" />
                  <select class="ils-preset" data-el="preMed"></select>
                </div>
              </div>
              <div class="ils-field">
                <label class="ils-label" data-i18n="palette"></label>
                <div class="ils-palette" data-el="globalPalette"></div>
              </div>
            </div>
          </div>
          <div class="ils-right" data-el="rightPane">
            <div class="ils-section">
              <div class="ils-sec-title">
                <span data-i18n="boxTitle">元素属性</span>
                <div class="ils-btn-group">
                  <label class="ils-switch" style="padding:1px 6px;font-size:10px;" data-el="boxEnableWrap">
                    <input type="checkbox" data-el="chkBoxEnabled" checked />
                    <span data-i18n="boxEnabled">启用此框</span>
                  </label>
                  <button type="button" class="ils-btn" data-el="btnMoveUp" data-i18n="moveUp">上移</button>
                  <button type="button" class="ils-btn" data-el="btnMoveDown" data-i18n="moveDown">下移</button>
                </div>
              </div>
              <div class="ils-chips" data-el="boxChips"></div>
              <div data-el="boxEmpty" class="ils-hint" data-i18n="noBox"></div>
              <div data-el="boxForm" style="display:none;flex-direction:column;gap:6px;">
                <div class="ils-grid2">
                  <div class="ils-field">
                    <label class="ils-label" data-i18n="boxType"></label>
                    <select class="ils-select" data-el="selBoxType">
                      <option value="obj" data-i18n="objType"></option>
                      <option value="text" data-i18n="textType"></option>
                    </select>
                  </div>
                  <div class="ils-field" data-el="boxTextField">
                    <label class="ils-label" data-i18n="boxText"></label>
                    <input class="ils-input" data-el="inpBoxText" />
                  </div>
                </div>
                <div class="ils-field">
                  <label class="ils-label" data-i18n="boxDesc"></label>
                  <textarea class="ils-textarea" data-el="inpBoxDesc"></textarea>
                </div>
                <div class="ils-field">
                  <label class="ils-label" data-i18n="boxPalette"></label>
                  <div class="ils-palette" data-el="boxPalette"></div>
                </div>
              </div>
            </div>

            <details class="ils-drawer" data-el="drawer">
              <summary><span data-i18n="drawerTitle"></span></summary>
              <div class="ils-tabs" data-el="tabs">
                <button type="button" class="ils-tab active" data-tab="ideogram" data-i18n="tabIdeogram"></button>
                <button type="button" class="ils-tab" data-tab="ming" data-i18n="tabMing"></button>
                <button type="button" class="ils-tab" data-tab="elements" data-i18n="tabElements"></button>
              </div>
              <textarea class="ils-json" data-el="jsonArea"></textarea>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;gap:6px;">
                <span class="ils-hint" data-el="jsonStatus"></span>
                <div class="ils-btn-group">
                  <button type="button" class="ils-btn" data-el="btnCopy" data-i18n="copy"></button>
                  <button type="button" class="ils-btn primary" data-el="btnImport" data-i18n="importJson"></button>
                </div>
              </div>
            </details>
          </div>
        </div>
      `;

      const el = {};
      root.querySelectorAll("[data-el]").forEach((n) => { el[n.dataset.el] = n; });
      const t = () => I18N[lang];

      const widget = node.addDOMWidget("studio", "ideogram_layout_studio", root, {
        serialize: false,
        hideOnZoom: false,
      });
      widget.computeSize = (w) => [Math.max(w || 1160, 1160), 680];

      const fillPresetSelect = (sel, items) => {
        sel.innerHTML = "";
        const def = document.createElement("option");
        def.value = "";
        def.textContent = t().presetPick;
        sel.appendChild(def);
        items.forEach(([label, val]) => {
          const opt = document.createElement("option");
          opt.value = val;
          opt.textContent = label;
          sel.appendChild(opt);
        });
      };

      const pushHistory = () => {
        history.push(JSON.stringify(state.boxes));
        if (history.length > 40) history.shift();
      };

      const syncToWidget = () => {
        if (!stateWidget) return;
        stateWidget.value = JSON.stringify(state);
      };

      const loadFromWidget = () => {
        try {
          const parsed = stateWidget?.value ? JSON.parse(stateWidget.value) : null;
          if (parsed && typeof parsed === "object") {
            state = { ...state, ...parsed };
            state.boxes = Array.isArray(parsed.boxes) ? parsed.boxes.map((b) => ({
              id: b.id || nextId++,
              enabled: b.enabled !== false,
              type: b.type === "text" ? "text" : "obj",
              text: String(b.text || ""),
              desc: String(b.desc || ""),
              palette: Array.isArray(b.palette) ? b.palette.slice(0, 5) : [],
              x: clamp01(Number(b.x || 0)),
              y: clamp01(Number(b.y || 0)),
              w: clamp01(Number(b.w || 0.2)),
              h: clamp01(Number(b.h || 0.2)),
            })) : [];
            nextId = Math.max(nextId, ...state.boxes.map((b) => b.id + 1), 1);
          }
        } catch (e) {}
        selectedId = state.boxes[0]?.id ?? null;
        selectedIds = selectedId != null ? new Set([selectedId]) : new Set();
      };

      const applyI18n = () => {
        const L = t();
        root.querySelectorAll("[data-i18n]").forEach((n) => {
          const k = n.dataset.i18n;
          if (typeof L[k] === "string") n.textContent = L[k];
        });
        el.styleSubLabel.textContent = state.style === "photo" ? L.photo : L.artStyle;
        fillPresetSelect(el.preStyleSub, state.style === "photo" ? PRESETS.photo : PRESETS.art_style);
        fillPresetSelect(el.preAes, PRESETS.aesthetics);
        fillPresetSelect(el.preLight, PRESETS.lighting);
        fillPresetSelect(el.preMed, PRESETS.medium);
        el.selTpl.innerHTML = "";
        const defTpl = document.createElement("option");
        defTpl.value = "";
        defTpl.textContent = L.tplPick;
        el.selTpl.appendChild(defTpl);
        Object.entries(LAYOUT_TEMPLATES).forEach(([k, tpl]) => {
          const opt = document.createElement("option");
          opt.value = k;
          opt.textContent = tpl.label;
          el.selTpl.appendChild(opt);
        });
      };

      const fitPaper = () => {
        const cw = el.stage.clientWidth;
        const ch = el.stage.clientHeight;
        if (!cw || !ch) return;
        const maxW = Math.max(80, cw - 16);
        const maxH = Math.max(80, ch - 16);
        const aspect = curDims.w / curDims.h;
        let pw = maxW;
        let ph = pw / aspect;
        if (ph > maxH) { ph = maxH; pw = ph * aspect; }
        el.paper.style.width = `${Math.round(pw)}px`;
        el.paper.style.height = `${Math.round(ph)}px`;
      };

      const renderBoxes = () => {
        el.paper.querySelectorAll(".ils-box").forEach((n) => n.remove());
        state.boxes.forEach((b, idx) => {
          const boxEl = document.createElement("div");
          const isActive = b.id === selectedId;
          const isSel = selectedIds.has(b.id);
          const skipped = b.enabled === false || isBoxSkippedByPreserve(b, state.boxes, state.preserve_bg);
          boxEl.className = `ils-box${isSel ? " selected" : ""}${isActive ? " active" : ""}`;
          boxEl.dataset.id = String(b.id);
          const color = b.palette?.[0] || (b.type === "text" ? "#f59e0b" : "#3b82f6");
          boxEl.style.left = `${b.x * 100}%`;
          boxEl.style.top = `${b.y * 100}%`;
          boxEl.style.width = `${b.w * 100}%`;
          boxEl.style.height = `${b.h * 100}%`;
          boxEl.style.borderColor = color;
          boxEl.style.borderStyle = skipped ? "dashed" : "solid";
          boxEl.style.opacity = skipped ? "0.38" : "1";
          boxEl.style.background = `${color}${isSel || isActive ? "20" : "0a"}`;
          boxEl.style.zIndex = String(10 + idx);

          const topRow = document.createElement("div");
          topRow.className = "ils-box-top";
          const head = document.createElement("div");
          head.className = "ils-box-head";
          head.style.background = color;
          head.style.color = contrastColor(color);
          head.textContent = `${String(idx + 1).padStart(2, "0")}${skipped ? ` (${t().skippedTag})` : ""}`;
          topRow.appendChild(head);

          if (b.palette?.length) {
            const swRow = document.createElement("div");
            swRow.className = "ils-box-swatches";
            b.palette.slice(0, 5).forEach((c) => {
              const s = document.createElement("div");
              s.style.flex = "1";
              s.style.background = c;
              swRow.appendChild(s);
            });
            topRow.appendChild(swRow);
          }
          boxEl.appendChild(topRow);

          if (showLabels) {
            const body = document.createElement("div");
            body.className = "ils-box-body";
            body.textContent = b.type === "text" && b.text ? `"${b.text}" ${b.desc || ""}` : (b.desc || "");
            boxEl.appendChild(body);
          }

          if (isActive) {
            ["nw", "n", "ne", "e", "se", "s", "sw", "w"].forEach((dir) => {
              const h = document.createElement("div");
              h.className = `ils-handle ${dir}`;
              h.dataset.handle = dir;
              boxEl.appendChild(h);
            });
          }
          el.paper.appendChild(boxEl);
        });
      };

      const renderInspector = () => {
        el.chkEnabled.checked = !!state.enabled;
        el.chkPreserveBg.checked = !!state.preserve_bg;
        const lockBg = !!state.preserve_bg;
        [el.inpBg, el.selStyle, el.inpStyleSub, el.preStyleSub, el.inpAes, el.preAes, el.inpLight, el.preLight, el.inpMed, el.preMed].forEach((c) => {
          if (!c) return;
          c.disabled = lockBg;
          const field = c.closest(".ils-field");
          if (field) field.style.opacity = lockBg ? "0.45" : "1";
        });
        if (el.globalPalette?.parentElement) {
          el.globalPalette.parentElement.style.opacity = lockBg ? "0.45" : "1";
          el.globalPalette.style.pointerEvents = lockBg ? "none" : "auto";
        }
        el.mask.style.display = state.enabled ? "none" : "flex";
        el.inpHigh.value = state.high_level_description || "";
        el.inpBg.value = state.background || "";
        el.selStyle.value = state.style || "art_style";
        el.styleSubField.style.display = state.style === "none" ? "none" : "flex";
        el.inpStyleSub.value = state.style === "photo" ? (state.photo || "") : (state.art_style || "");
        el.inpAes.value = state.aesthetics || "";
        el.inpLight.value = state.lighting || "";
        el.inpMed.value = state.medium || "";
        const syncPre = (sel, val) => {
          sel.value = [...sel.options].some((o) => o.value === val) ? val : "";
        };
        syncPre(el.preStyleSub, el.inpStyleSub.value);
        syncPre(el.preAes, el.inpAes.value);
        syncPre(el.preLight, el.inpLight.value);
        syncPre(el.preMed, el.inpMed.value);

        createPaletteEditor(el.globalPalette, state.color_palette || [], 16, (next) => {
          state.color_palette = next;
          syncToWidget();
          render();
        });

        el.boxChips.innerHTML = "";
        state.boxes.forEach((b, idx) => {
          const c = document.createElement("button");
          c.type = "button";
          const skipped = b.enabled === false || isBoxSkippedByPreserve(b, state.boxes, state.preserve_bg);
          c.className = `ils-chip${b.id === selectedId ? " active" : ""}`;
          c.style.opacity = skipped ? "0.45" : "1";
          c.textContent = `#${String(idx + 1).padStart(2, "0")} ${b.type}${skipped ? " ✕" : ""}`;
          c.onclick = (ev) => {
            if (ev.shiftKey) {
              if (selectedIds.has(b.id)) selectedIds.delete(b.id);
              else selectedIds.add(b.id);
              selectedId = b.id;
            } else {
              selectedId = b.id;
              selectedIds = new Set([b.id]);
            }
            render();
          };
          el.boxChips.appendChild(c);
        });

        const cur = state.boxes.find((b) => b.id === selectedId);
        el.boxEmpty.style.display = cur ? "none" : "block";
        el.boxForm.style.display = cur ? "flex" : "none";
        el.boxEnableWrap.style.display = cur ? "inline-flex" : "none";
        if (cur) {
          el.chkBoxEnabled.checked = cur.enabled !== false;
          el.selBoxType.value = cur.type;
          el.boxTextField.style.display = cur.type === "text" ? "flex" : "none";
          el.inpBoxText.value = cur.text || "";
          el.inpBoxDesc.value = cur.desc || "";
          createPaletteEditor(el.boxPalette, cur.palette || [], 5, (next) => {
            cur.palette = next;
            syncToWidget();
            render();
          });
        }

        const multi = selectedIds.size >= 2;
        el.alignBar.querySelectorAll("[data-align]").forEach((btn) => {
          const isDist = btn.dataset.align.startsWith("dist");
          btn.disabled = isDist ? selectedIds.size < 3 : !multi;
        });
        el.btnUndo.disabled = history.length === 0;
        el.btnDup.disabled = !cur;
        el.btnDel.disabled = !cur && selectedIds.size === 0;
        el.btnClear.disabled = state.boxes.length === 0;
      };

      const renderDrawer = () => {
        el.tabs.querySelectorAll(".ils-tab").forEach((b) => {
          b.classList.toggle("active", b.dataset.tab === previewTab);
        });
        if (previewTab === "ideogram") {
          el.jsonArea.value = JSON.stringify(buildIdeogramJsonJS(state), null, 2);
        } else if (previewTab === "ming") {
          el.jsonArea.value = JSON.stringify(buildMingCaptionJS(state, curDims), null, 2);
        } else {
          const activeBoxes = (state.boxes || []).filter((b) => b.enabled !== false);
          const elements = buildElementsJS(activeBoxes);
          const bboxes = activeBoxes.map((b) => ({
            x: Math.round(b.x * curDims.w),
            y: Math.round(b.y * curDims.h),
            width: Math.round(b.w * curDims.w),
            height: Math.round(b.h * curDims.h),
          }));
          el.jsonArea.value = JSON.stringify({ elements, bboxes: bboxes.length ? [bboxes] : [] }, null, 2);
        }
      };

      const applyBg = () => {
        const live = resolveLiveBg(node);
        const bgUrl = live || executedBgUrl;
        if (bgUrl === curBgUrl) return;
        curBgUrl = bgUrl;
        if (bgUrl) {
          el.paper.style.backgroundImage = `linear-gradient(rgba(20,22,28,0.52), rgba(20,22,28,0.52)), url("${bgUrl}")`;
          el.paper.style.backgroundSize = "cover";
        } else {
          el.paper.style.backgroundImage = "";
          el.paper.style.backgroundSize = "";
        }
      };

      const render = (skipInputs = false) => {
        curDims = resolveLiveDims(node, wWidget, hWidget);
        el.dimsBadge.textContent = `${curDims.w} × ${curDims.h}`;
        el.dimsBadge.classList.toggle("linked", curDims.linked);
        applyI18n();
        fitPaper();
        applyBg();
        renderBoxes();
        if (!skipInputs) renderInspector();
        renderDrawer();
      };

      // Canvas interactions (drag create, move, resize, snap guides)
      const clearSnaps = () => el.paper.querySelectorAll(".ils-snap-v,.ils-snap-h").forEach((n) => n.remove());
      const showSnaps = (xs, ys) => {
        clearSnaps();
        xs.forEach((x) => {
          const l = document.createElement("div");
          l.className = "ils-snap-v";
          l.style.left = `${x * 100}%`;
          el.paper.appendChild(l);
        });
        ys.forEach((y) => {
          const l = document.createElement("div");
          l.className = "ils-snap-h";
          l.style.top = `${y * 100}%`;
          el.paper.appendChild(l);
        });
      };

      el.paper.addEventListener("mousedown", (e) => {
        if (!state.enabled || e.button !== 0) return;
        e.stopPropagation();
        const rect = el.paper.getBoundingClientRect();
        const px = clamp01((e.clientX - rect.left) / rect.width);
        const py = clamp01((e.clientY - rect.top) / rect.height);
        const handleEl = e.target.closest?.(".ils-handle");

        if (handleEl && selectedId != null) {
          const box = state.boxes.find((b) => b.id === selectedId);
          if (!box) return;
          pushHistory();
          const dir = handleEl.dataset.handle;
          const orig = { ...box };
          const onMove = (ev) => {
            const nx = clamp01((ev.clientX - rect.left) / rect.width);
            const ny = clamp01((ev.clientY - rect.top) / rect.height);
            let x1 = orig.x, y1 = orig.y, x2 = orig.x + orig.w, y2 = orig.y + orig.h;
            if (dir.includes("w")) x1 = Math.min(x2 - 0.02, nx);
            if (dir.includes("e")) x2 = Math.max(x1 + 0.02, nx);
            if (dir.includes("n")) y1 = Math.min(y2 - 0.02, ny);
            if (dir.includes("s")) y2 = Math.max(y1 + 0.02, ny);
            box.x = x1; box.y = y1; box.w = x2 - x1; box.h = y2 - y1;
            renderBoxes();
            renderDrawer();
          };
          const onUp = () => {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
            syncToWidget();
            render();
          };
          window.addEventListener("mousemove", onMove);
          window.addEventListener("mouseup", onUp);
          return;
        }

        const hits = state.boxes
          .filter((b) => px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h)
          .sort((a, b) => a.w * a.h - b.w * b.h);

        if (hits.length) {
          let target = hits[0];
          if (e.altKey && hits.length > 1) {
            const curIdx = hits.findIndex((b) => b.id === selectedId);
            target = hits[(curIdx + 1) % hits.length];
          }
          if (e.shiftKey) {
            if (selectedIds.has(target.id)) selectedIds.delete(target.id);
            else selectedIds.add(target.id);
            selectedId = target.id;
          } else if (!selectedIds.has(target.id)) {
            selectedId = target.id;
            selectedIds = new Set([target.id]);
          } else {
            selectedId = target.id;
          }
          render();

          pushHistory();
          const moving = state.boxes.filter((b) => selectedIds.has(b.id));
          const origs = moving.map((b) => ({ b, x: b.x, y: b.y }));
          const others = state.boxes.filter((b) => !selectedIds.has(b.id));
          const snapX = [0, 0.05, 0.5, 0.95, 1, ...others.flatMap((o) => [o.x, o.x + o.w / 2, o.x + o.w])];
          const snapY = [0, 0.05, 0.5, 0.95, 1, ...others.flatMap((o) => [o.y, o.y + o.h / 2, o.y + o.h])];

          const onMove = (ev) => {
            const dx = (ev.clientX - rect.left) / rect.width - px;
            const dy = (ev.clientY - rect.top) / rect.height - py;
            let sx = dx, sy = dy;
            const guidesX = [], guidesY = [];
            if (origs.length === 1) {
              const o = origs[0];
              const nx = clamp01(o.x + dx);
              const ny = clamp01(o.y + dy);
              for (const tX of snapX) {
                if (Math.abs(nx - tX) < 0.012) { sx = tX - o.x; guidesX.push(tX); break; }
                if (Math.abs(nx + o.b.w - tX) < 0.012) { sx = tX - o.b.w - o.x; guidesX.push(tX); break; }
                if (Math.abs(nx + o.b.w / 2 - tX) < 0.012) { sx = tX - o.b.w / 2 - o.x; guidesX.push(tX); break; }
              }
              for (const tY of snapY) {
                if (Math.abs(ny - tY) < 0.012) { sy = tY - o.y; guidesY.push(tY); break; }
                if (Math.abs(ny + o.b.h - tY) < 0.012) { sy = tY - o.b.h - o.y; guidesY.push(tY); break; }
                if (Math.abs(ny + o.b.h / 2 - tY) < 0.012) { sy = tY - o.b.h / 2 - o.y; guidesY.push(tY); break; }
              }
            }
            origs.forEach(({ b, x, y }) => {
              b.x = Math.max(0, Math.min(1 - b.w, x + sx));
              b.y = Math.max(0, Math.min(1 - b.h, y + sy));
            });
            showSnaps(guidesX, guidesY);
            renderBoxes();
            renderDrawer();
          };
          const onUp = () => {
            clearSnaps();
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
            syncToWidget();
            render();
          };
          window.addEventListener("mousemove", onMove);
          window.addEventListener("mouseup", onUp);
          return;
        }

        // Draw new box
        pushHistory();
        const nb = { id: nextId++, type: "obj", text: "", desc: "", palette: [], x: px, y: py, w: 0.01, h: 0.01 };
        state.boxes.push(nb);
        selectedId = nb.id;
        selectedIds = new Set([nb.id]);
        const onMove = (ev) => {
          const nx = clamp01((ev.clientX - rect.left) / rect.width);
          const ny = clamp01((ev.clientY - rect.top) / rect.height);
          nb.x = Math.min(px, nx);
          nb.y = Math.min(py, ny);
          nb.w = Math.max(0.02, Math.abs(nx - px));
          nb.h = Math.max(0.02, Math.abs(ny - py));
          renderBoxes();
          renderDrawer();
        };
        const onUp = () => {
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
          if (nb.w < 0.025 && nb.h < 0.025) { nb.w = 0.25; nb.h = 0.25; }
          syncToWidget();
          render();
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });

      // Global & box input bindings
      const bindInput = (elem, getter, setter, rebuildStyle = false) => {
        elem.addEventListener("input", () => {
          setter(elem.value);
          syncToWidget();
          if (rebuildStyle) render();
          else renderDrawer();
        });
      };
      bindInput(el.inpHigh, () => state.high_level_description, (v) => { state.high_level_description = v; });
      bindInput(el.inpBg, () => state.background, (v) => { state.background = v; });
      bindInput(el.inpAes, () => state.aesthetics, (v) => { state.aesthetics = v; });
      bindInput(el.inpLight, () => state.lighting, (v) => { state.lighting = v; });
      bindInput(el.inpMed, () => state.medium, (v) => { state.medium = v; });
      bindInput(el.inpStyleSub, () => "", (v) => {
        if (state.style === "photo") state.photo = v;
        else state.art_style = v;
      });
      const bindPreset = (sel, inp, setter) => {
        sel.onchange = () => {
          if (!sel.value) return;
          inp.value = sel.value;
          setter(sel.value);
          syncToWidget();
          renderDrawer();
        };
      };
      bindPreset(el.preStyleSub, el.inpStyleSub, (v) => {
        if (state.style === "photo") state.photo = v;
        else state.art_style = v;
      });
      bindPreset(el.preAes, el.inpAes, (v) => { state.aesthetics = v; });
      bindPreset(el.preLight, el.inpLight, (v) => { state.lighting = v; });
      bindPreset(el.preMed, el.inpMed, (v) => { state.medium = v; });
      el.selStyle.onchange = () => {
        state.style = el.selStyle.value;
        syncToWidget();
        render();
      };
      el.chkEnabled.onchange = () => {
        state.enabled = el.chkEnabled.checked;
        syncToWidget();
        render();
      };
      el.chkPreserveBg.onchange = () => {
        state.preserve_bg = el.chkPreserveBg.checked;
        syncToWidget();
        render();
      };
      el.btnLang.onclick = () => {
        lang = lang === "zh" ? "en" : "zh";
        render();
      };

      el.selBoxType.onchange = () => {
        const cur = state.boxes.find((b) => b.id === selectedId);
        if (!cur) return;
        cur.type = el.selBoxType.value;
        syncToWidget();
        render();
      };
      el.inpBoxText.addEventListener("input", () => {
        const cur = state.boxes.find((b) => b.id === selectedId);
        if (!cur) return;
        cur.text = el.inpBoxText.value;
        syncToWidget();
        renderBoxes();
        renderDrawer();
      });
      el.inpBoxDesc.addEventListener("input", () => {
        const cur = state.boxes.find((b) => b.id === selectedId);
        if (!cur) return;
        cur.desc = el.inpBoxDesc.value;
        syncToWidget();
        renderBoxes();
        renderDrawer();
      });

      el.chkBoxEnabled.onchange = () => {
        const cur = state.boxes.find((b) => b.id === selectedId);
        if (!cur) return;
        cur.enabled = el.chkBoxEnabled.checked;
        syncToWidget();
        render();
      };
      el.chkShowLabels.onchange = () => {
        showLabels = el.chkShowLabels.checked;
        renderBoxes();
      };
      el.selTpl.onchange = () => {
        const key = el.selTpl.value;
        el.selTpl.value = "";
        const tpl = LAYOUT_TEMPLATES[key];
        if (!tpl) return;
        pushHistory();
        state.boxes = tpl.boxes.map((b) => ({
          id: nextId++,
          enabled: true,
          type: b.type,
          text: b.text || "",
          desc: b.desc || "",
          palette: [],
          x: b.x,
          y: b.y,
          w: b.w,
          h: b.h,
        }));
        selectedId = state.boxes[0]?.id ?? null;
        selectedIds = selectedId != null ? new Set([selectedId]) : new Set();
        syncToWidget();
        render();
      };
      const dupSelected = () => {
        const cur = state.boxes.find((b) => b.id === selectedId);
        if (!cur) return;
        pushHistory();
        const copy = {
          ...cur,
          id: nextId++,
          palette: [...(cur.palette || [])],
          x: Math.min(1 - cur.w, cur.x + 0.03),
          y: Math.min(1 - cur.h, cur.y + 0.03),
        };
        state.boxes.push(copy);
        selectedId = copy.id;
        selectedIds = new Set([copy.id]);
        syncToWidget();
        render();
      };
      el.btnDup.onclick = dupSelected;

      const addBox = (type) => {
        pushHistory();
        const nb = { id: nextId++, enabled: true, type, text: "", desc: "", palette: [], x: 0.15, y: 0.15, w: 0.4, h: 0.3 };
        state.boxes.push(nb);
        selectedId = nb.id;
        selectedIds = new Set([nb.id]);
        syncToWidget();
        render();
      };
      el.btnAddObj.onclick = () => addBox("obj");
      el.btnAddText.onclick = () => addBox("text");

      const moveBox = (dir) => {
        const idx = state.boxes.findIndex((b) => b.id === selectedId);
        const targetIdx = idx + dir;
        if (idx < 0 || targetIdx < 0 || targetIdx >= state.boxes.length) return;
        pushHistory();
        const [item] = state.boxes.splice(idx, 1);
        state.boxes.splice(targetIdx, 0, item);
        syncToWidget();
        render();
      };
      el.btnMoveUp.onclick = () => moveBox(-1);
      el.btnMoveDown.onclick = () => moveBox(1);

      const doUndo = () => {
        if (!history.length) return;
        state.boxes = JSON.parse(history.pop());
        if (!state.boxes.some((b) => b.id === selectedId)) selectedId = state.boxes[0]?.id ?? null;
        selectedIds = selectedId != null ? new Set([selectedId]) : new Set();
        syncToWidget();
        render();
      };
      el.btnUndo.onclick = doUndo;

      const deleteSelected = () => {
        if (!selectedIds.size) return;
        pushHistory();
        state.boxes = state.boxes.filter((b) => !selectedIds.has(b.id));
        selectedId = state.boxes[0]?.id ?? null;
        selectedIds = selectedId != null ? new Set([selectedId]) : new Set();
        syncToWidget();
        render();
      };
      el.btnDel.onclick = deleteSelected;

      el.btnClear.onclick = () => {
        if (!state.boxes.length) return;
        pushHistory();
        state.boxes = [];
        selectedId = null;
        selectedIds = new Set();
        syncToWidget();
        render();
      };

      el.alignBar.querySelectorAll("[data-align]").forEach((btn) => {
        btn.onclick = () => {
          const sel = state.boxes.filter((b) => selectedIds.has(b.id));
          if (sel.length < 2) return;
          pushHistory();
          const mode = btn.dataset.align;
          const minX = Math.min(...sel.map((b) => b.x));
          const maxX = Math.max(...sel.map((b) => b.x + b.w));
          const minY = Math.min(...sel.map((b) => b.y));
          const maxY = Math.max(...sel.map((b) => b.y + b.h));
          if (mode === "left") sel.forEach((b) => { b.x = minX; });
          else if (mode === "right") sel.forEach((b) => { b.x = maxX - b.w; });
          else if (mode === "cx") sel.forEach((b) => { b.x = (minX + maxX) / 2 - b.w / 2; });
          else if (mode === "top") sel.forEach((b) => { b.y = minY; });
          else if (mode === "bottom") sel.forEach((b) => { b.y = maxY - b.h; });
          else if (mode === "cy") sel.forEach((b) => { b.y = (minY + maxY) / 2 - b.h / 2; });
          else if (mode === "distX" && sel.length >= 3) {
            const s = [...sel].sort((a, b) => a.x - b.x);
            const span = s[s.length - 1].x - s[0].x;
            s.forEach((b, i) => { b.x = s[0].x + (span * i) / (s.length - 1); });
          } else if (mode === "distY" && sel.length >= 3) {
            const s = [...sel].sort((a, b) => a.y - b.y);
            const span = s[s.length - 1].y - s[0].y;
            s.forEach((b, i) => { b.y = s[0].y + (span * i) / (s.length - 1); });
          }
          syncToWidget();
          render();
        };
      });

      el.tabs.querySelectorAll(".ils-tab").forEach((btn) => {
        btn.onclick = () => { previewTab = btn.dataset.tab; renderDrawer(); };
      });
      el.btnCopy.onclick = async () => {
        try {
          await navigator.clipboard.writeText(el.jsonArea.value);
          el.btnCopy.textContent = t().copied;
          setTimeout(() => { el.btnCopy.textContent = t().copy; }, 1000);
        } catch (e) {}
      };
      el.btnImport.onclick = () => {
        try {
          const parsed = JSON.parse(el.jsonArea.value);
          pushHistory();
          let elems = null;
          if (Array.isArray(parsed)) {
            elems = parsed;
          } else if (parsed?.compositional_deconstruction) {
            if (parsed.high_level_description != null) state.high_level_description = String(parsed.high_level_description);
            if (parsed.compositional_deconstruction.background != null) state.background = String(parsed.compositional_deconstruction.background);
            if (parsed.style_description) {
              const sd = parsed.style_description;
              state.aesthetics = String(sd.aesthetics || "");
              state.lighting = String(sd.lighting || "");
              state.medium = String(sd.medium || "");
              if (sd.photo != null) { state.style = "photo"; state.photo = String(sd.photo); }
              else if (sd.art_style != null) { state.style = "art_style"; state.art_style = String(sd.art_style); }
              if (Array.isArray(sd.color_palette)) state.color_palette = sd.color_palette;
            }
            elems = parsed.compositional_deconstruction.elements;
          } else if (Array.isArray(parsed?.elements)) {
            elems = parsed.elements;
          }
          if (!Array.isArray(elems)) throw new Error("Missing elements array");

          state.boxes = elems.map((it) => {
            const [ymin, xmin, ymax, xmax] = (it.bbox || [0, 0, 200, 200]).map(Number);
            const fx1 = clamp01(xmin / 1000), fx2 = clamp01(xmax / 1000);
            const fy1 = clamp01(ymin / 1000), fy2 = clamp01(ymax / 1000);
            return {
              id: nextId++,
              type: it.type === "text" ? "text" : "obj",
              text: String(it.text || ""),
              desc: String(it.desc || ""),
              palette: Array.isArray(it.color_palette) ? it.color_palette.slice(0, 5) : [],
              x: Math.min(fx1, fx2),
              y: Math.min(fy1, fy2),
              w: Math.max(0.02, Math.abs(fx2 - fx1)),
              h: Math.max(0.02, Math.abs(fy2 - fy1)),
            };
          });
          state.enabled = true;
          selectedId = state.boxes[0]?.id ?? null;
          selectedIds = selectedId != null ? new Set([selectedId]) : new Set();
          el.jsonStatus.textContent = t().importOk(state.boxes.length);
          el.jsonStatus.style.color = "#4ade80";
          syncToWidget();
          render();
        } catch (err) {
          el.jsonStatus.textContent = t().importErr(err.message);
          el.jsonStatus.style.color = "#f87171";
        }
      };

      root.addEventListener("keydown", (e) => {
        const tag = document.activeElement?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") { e.preventDefault(); doUndo(); }
        else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d") { e.preventDefault(); dupSelected(); }
        else if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); deleteSelected(); }
        else if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key) && selectedIds.size) {
          e.preventDefault();
          const step = e.shiftKey ? 0.025 : 0.005;
          const dx = e.key === "ArrowLeft" ? -step : e.key === "ArrowRight" ? step : 0;
          const dy = e.key === "ArrowUp" ? -step : e.key === "ArrowDown" ? step : 0;
          state.boxes.filter((b) => selectedIds.has(b.id)).forEach((b) => {
            b.x = Math.max(0, Math.min(1 - b.w, b.x + dx));
            b.y = Math.max(0, Math.min(1 - b.h, b.y + dy));
          });
          syncToWidget();
          renderBoxes();
          renderDrawer();
        }
      });

      const origConfigure = node.onConfigure;
      node.onConfigure = function () {
        origConfigure?.apply(this, arguments);
        removeStateSocket();
        loadFromWidget();
        requestAnimationFrame(() => render());
      };

      const origResize = node.onResize;
      node.onResize = function () {
        origResize?.apply(this, arguments);
        fitPaper();
      };

      const origExecuted = node.onExecuted;
      node.onExecuted = function (message) {
        origExecuted?.apply(this, arguments);
        if (Array.isArray(message?.bg_images) && message.bg_images[0]) {
          const imgInfo = message.bg_images[0];
          executedBgUrl = api.apiURL(`/view?filename=${encodeURIComponent(imgInfo.filename)}&type=${encodeURIComponent(imgInfo.type || "temp")}&subfolder=${encodeURIComponent(imgInfo.subfolder || "")}`);
        }
        render();
      };

      const pollTimer = setInterval(() => {
        if (!root.isConnected) return;
        const next = resolveLiveDims(node, wWidget, hWidget);
        const liveBg = resolveLiveBg(node) || executedBgUrl;
        if (next.w !== curDims.w || next.h !== curDims.h || next.linked !== curDims.linked || liveBg !== curBgUrl) render();
      }, 350);

      const ro = new ResizeObserver(() => fitPaper());
      ro.observe(el.stage);

      const origRemoved = node.onRemoved;
      node.onRemoved = function () {
        clearInterval(pollTimer);
        ro.disconnect();
        origRemoved?.apply(this, arguments);
      };

      loadFromWidget();
      syncToWidget();
      requestAnimationFrame(() => render());
      return r;
    };
  },
});
