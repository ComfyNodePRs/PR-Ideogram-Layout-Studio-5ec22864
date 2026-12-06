# Ideogram-Layout-Studio

A unified three-column ComfyUI custom node that merges **Create Bounding Boxes**, **Build JSON Prompt (Ideogram)**, **Ming Image 0.2 Design Caption Compilation**, and **Live JSON / Image Preview** into a single streamlined interactive workspace.

![Ideogram-Layout-Studio Preview](assets/preview.jpg)

## Installation

### Via ComfyUI-Manager / Comfy Registry
Search for **`Ideogram-Layout-Studio`** in ComfyUI-Manager, or install via CLI:
```bash
comfy node install ideogram-layout-studio
```

### Manual Installation
```bash
cd ComfyUI/custom_nodes
git clone https://github.com/demon820308/Ideogram-Layout-Studio.git
```
No extra `pip` dependencies are required beyond standard ComfyUI (`torch`, `numpy`, `Pillow`, and built-in `comfy_extras`).

### Built-in Workflow Template
After installation and restarting ComfyUI, open **Workflow → Browse Templates → Extensions → Ideogram-Layout-Studio** to load `Ideogram-Layout-Studio_Ming0.2_海报改图` directly.

## Features

* **All-in-One Three-Column Studio**: Replaces `CreateBoundingBoxes` + `BuildJsonPromptIdeogram` + `Ideogram JSON to Ming Caption` subgraph + `PreviewAny` + `PreviewImage` with one clean node.
* **Direct `ming_caption` Output**: Compiles valid Ming Image 0.2 Design (`canvas_settings` + `layers`) JSON directly in Python with proper escaping—no fragile regex-loop subgraphs or box-count limits—while keeping standard `prompt` (`DICT`), `elements` (`ARRAY`), `bboxes` (`BOUNDING_BOX`), and `preview` (`IMAGE`) outputs for full Ideogram 4 compatibility.
* **Keep Original Mode (`保持原图` / `Keep Original`)**: One-click toggle that locks global style/background overrides, automatically skips full-canvas object boxes, and prepends background-preservation instructions for local image editing.
* **Instant Background & Aspect-Ratio Sync**: Reads upstream `LoadImage` previews and `GetImageSize` / `INT` dimensions live on the canvas without running the queue first.
* **Rich Canvas Controls**:
  * Drag on empty space to draw boxes, 8-handle resize, smart snap guides, smallest-box-first hit testing, and `Alt + Click` to cycle overlapping boxes.
  * `Shift + Click` multi-select for alignment (`L / CX / R / T / CY / B`) and distribution (`DistX / DistY`).
  * Built-in layout templates, box duplication (`Ctrl+D`), undo (`Ctrl+Z`), arrow-key nudging (`↑↓←→`, `Shift` for larger steps), per-box enable/disable toggle, and a `Labels` visibility switch for unobstructed background alignment.
* **Built-In Presets & Color Palettes**: Chinese-labeled preset pickers for `art_style`, `photo`, `aesthetics`, `lighting`, and `medium`, plus interactive global and per-box color palette editors.
* **Bilingual UI (`中 / EN`) & Live JSON Drawer**: Inspect `Ideogram JSON`, `Ming Caption`, and `Elements & BBoxes` live, copy with one click, or import existing Ideogram JSON back onto the canvas.

---

## 中文说明

**Ideogram-Layout-Studio** 是面向 **Ideogram JSON 布局提示词** 与 **Ming Image 0.2 Design** 图像设计/编辑工作流的一体化三栏交互工作台节点，将原本分散的「创建边界框 + 构建 Ideogram JSON 提示 + Ming Caption 转换子图 + 多组预览节点」整合为单个清晰易用的节点。

### 核心特性
1. **三栏宽屏工作台**：左栏交互画布、中栏全局提示词与中文预设、右栏元素属性与实时 JSON 抽屉，内置 `中 / EN` 一键切换。
2. **原生直出 `ming_caption`**：内置 Python 原生 JSON 编译器，直接输出 Ming Image 0.2 Design 所需的 `canvas_settings` + `layers` 提示词，彻底告别脆弱的正则循环子图（不再受框数量和引号/花括号转义限制）；同时完整保留 `prompt` / `elements` / `bboxes` / `preview` 输出，兼容 Ideogram 4 工作流。
3. **一键「保持原图」模式**：勾选后自动锁定中栏风格/背景字段、跳过覆盖全图的物体框（画布上虚线标出 `已跳过`），适合在参考底图上直接加字或做局部元素编辑。
4. **免运行实时底图与画幅同步**：连接 `LoadImage` 与 `GetImageSize` 后，无需先跑队列即可在画布上实时看到参考底图与精确比例。
5. **顺手的排版与快捷键**：
   * 支持空白处拖拽建框、8 向缩放、智能吸附参考线、`Alt + 点击` 切换重叠框、`Shift + 点击` 多选对齐与等距分布。
   * 内置 5 套常用**版式模板**、**复制 (`Ctrl+D`)**、**撤销 (`Ctrl+Z`)**、**方向键 `↑↓←→` 微调**（`Shift` 大步移动）、**框内文字开关**与**单框启用开关**。
6. **内置中文预设与色板**：为风格类型、艺术风格、摄影参数、美学、光照、媒介内置丰富中文预设下拉框；全局/局部色板支持点 `+` 选色、点 `×` 删除。

### 内置工作流模板
安装并重启 ComfyUI 后，在左上角 **工作流 → 浏览模板（Browse Templates）→ 扩展（Extensions）→ Ideogram-Layout-Studio** 中即可一键加载自带的 `Ideogram-Layout-Studio_Ming0.2_海报改图` 示例工作流。

### 上游格式与兼容性说明
本插件为独立编写的前端交互与布局编译工程插件（MIT 协议）：
* 后端复用 ComfyUI 官方内置 `comfy_extras/nodes_bounding_boxes.py` 与 `comfy_extras/color_util.py` 的边界框及色板规范；
* `prompt` / `elements` 输出兼容 ComfyUI 官方 `BuildJsonPromptIdeogram` / `CreateBoundingBoxes` 格式；
* `ming_caption` 输出遵循 [inclusionAI/Ming-Image](https://github.com/inclusionAI/Ming-Image)（Ming Image 0.2 Design）的图层 JSON 提示词规范。
