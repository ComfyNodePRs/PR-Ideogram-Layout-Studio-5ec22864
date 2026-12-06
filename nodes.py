import json
import math

import nodes
from comfy_extras.color_util import normalize_palette
from comfy_extras.nodes_bounding_boxes import (
    _bg_from_image,
    boxes_from_input,
    boxes_to_regions,
    build_elements,
    fractions_to_bbox_frame,
    render_preview,
)


class _AnyType(str):
    def __ne__(self, _other) -> bool:
        return False


_ANY = _AnyType("*")


def _clamp01(v: float) -> float:
    return max(0.0, min(1.0, v))


def _state_to_regions(boxes: list) -> list[dict]:
    regions: list[dict] = []
    for b in boxes:
        if not isinstance(b, dict) or b.get("enabled", True) is False:
            continue
        x = float(b.get("x", 0.0) or 0.0)
        y = float(b.get("y", 0.0) or 0.0)
        w = float(b.get("w", 0.0) or 0.0)
        h = float(b.get("h", 0.0) or 0.0)
        x1, x2 = _clamp01(min(x, x + w)), _clamp01(max(x, x + w))
        y1, y2 = _clamp01(min(y, y + h)), _clamp01(max(y, y + h))
        if x2 - x1 <= 0 or y2 - y1 <= 0:
            continue
        regions.append({
            "x": x1,
            "y": y1,
            "w": x2 - x1,
            "h": y2 - y1,
            "type": "text" if b.get("type") == "text" else "obj",
            "text": str(b.get("text", "") or ""),
            "desc": str(b.get("desc", "") or ""),
            "palette": normalize_palette(b.get("palette") or [])[:5],
        })
    return regions


def build_ideogram_prompt(state_raw: str, width: int, height: int, bboxes=None) -> tuple[dict, list, list, list]:
    try:
        state = json.loads(state_raw) if isinstance(state_raw, str) and state_raw.strip() else {}
    except (ValueError, TypeError):
        state = {}
    if not isinstance(state, dict):
        state = {}

    enabled = bool(state.get("enabled", True))
    preserve_bg = bool(state.get("preserve_bg", False))
    raw_boxes = state.get("boxes") if isinstance(state.get("boxes"), list) else []

    regions: list[dict] = []
    if enabled:
        if raw_boxes:
            regions = _state_to_regions(raw_boxes)
        elif bboxes is not None:
            incoming = boxes_from_input(bboxes, width, height)
            regions = boxes_to_regions(incoming, width, height)
        if preserve_bg and len(regions) > 1:
            filtered = [
                r for r in regions
                if not (r["type"] == "obj" and r["x"] <= 0.01 and r["y"] <= 0.01 and r["w"] >= 0.98 and r["h"] >= 0.98)
            ]
            if filtered:
                regions = filtered

    elements = build_elements(regions)
    bbox_frame = fractions_to_bbox_frame(regions, width, height)

    high_level = str(state.get("high_level_description", "") or "")
    background_desc = str(state.get("background", "") or "")
    kind = "none" if preserve_bg else str(state.get("style", "art_style") or "none")
    if preserve_bg:
        prefix = "Keep the original background, scene, composition, and lighting from image 1 completely unchanged; only add or edit the specified elements."
        high_level = f"{prefix} {high_level}".strip() if high_level.strip() else prefix
        bg_prefix = "Keep the original reference image background completely unchanged."
        background_desc = f"{bg_prefix} {background_desc}".strip() if background_desc.strip() else bg_prefix
    if kind not in ("none", "photo", "art_style"):
        kind = "none"
    photo = str(state.get("photo", "") or "")
    art_style = str(state.get("art_style", "") or "")
    aesthetics = str(state.get("aesthetics", "") or "")
    lighting = str(state.get("lighting", "") or "")
    medium = str(state.get("medium", "") or "")
    palette = normalize_palette(state.get("color_palette") or [])

    caption: dict = {}
    if high_level.strip():
        caption["high_level_description"] = high_level
    if kind != "none":
        style_desc: dict = {"aesthetics": aesthetics, "lighting": lighting}
        if kind == "photo":
            style_desc["photo"] = photo
            style_desc["medium"] = medium
        else:
            style_desc["medium"] = medium
            style_desc["art_style"] = art_style
        if palette:
            style_desc["color_palette"] = palette
        caption["style_description"] = style_desc
    caption["compositional_deconstruction"] = {
        "background": background_desc,
        "elements": elements,
    }
    return caption, elements, bbox_frame, regions


def build_ming_caption(caption: dict, elements: list, width: int, height: int) -> str:
    g = math.gcd(max(1, width), max(1, height))
    aspect = f"{width // g}:{height // g}, {width} \u00d7 {height} px"
    sd = caption.get("style_description") if isinstance(caption.get("style_description"), dict) else {}
    lighting = str(sd.get("lighting", "") or "")
    style_val = str(sd.get("art_style") or sd.get("photo") or "")
    medium = str(sd.get("medium", "") or "")
    aesthetics = str(sd.get("aesthetics", "") or "")
    image_style = f"{medium}; {style_val}; aesthetics: {aesthetics}" if sd else ""

    comp = caption.get("compositional_deconstruction") if isinstance(caption.get("compositional_deconstruction"), dict) else {}
    base_desc = " ".join(
        s for s in (str(caption.get("high_level_description", "") or "").strip(), str(comp.get("background", "") or "").strip()) if s
    )
    layers: list[dict] = [
        {
            "description": base_desc,
            "coordinates": "cx: 0.500, cy: 0.500, w: 1.000, h: 1.000",
            "hierarchy_and_relation": "Base layer: fills the whole canvas, behind every other layer.",
            "color_specs": list(sd.get("color_palette") or []),
        }
    ]
    for el in elements:
        if not isinstance(el, dict):
            continue
        bb = el.get("bbox") or [0, 0, 1000, 1000]
        ymin, xmin, ymax, xmax = (int(v) for v in bb[:4])
        cx, cy = (xmin + xmax) / 2000.0, (ymin + ymax) / 2000.0
        bw, bh = (xmax - xmin) / 1000.0, (ymax - ymin) / 1000.0
        txt = str(el.get("text", "") or "")
        prefix = f'Text layer reading "{txt}". ' if txt else ""
        layers.append({
            "description": f"{prefix}{el.get('desc', '') or ''}",
            "coordinates": f"cx: {cx:.3f}, cy: {cy:.3f}, w: {bw:.3f}, h: {bh:.3f}",
            "hierarchy_and_relation": "Sits above the layers listed before it.",
            "color_specs": list(el.get("color_palette") or []),
        })

    return json.dumps(
        {
            "canvas_settings": {
                "aspect_ratio": aspect,
                "ambient_lighting": lighting,
                "image_style": image_style,
            },
            "layers": layers,
        },
        ensure_ascii=False,
        indent=2,
    )


class IdeogramLayoutStudio:
    CATEGORY = "Ideogram"
    FUNCTION = "execute"
    RETURN_TYPES = ("DICT", "ARRAY", "BOUNDING_BOX", "IMAGE", "STRING")
    RETURN_NAMES = ("prompt", "elements", "bboxes", "preview", "ming_caption")
    OUTPUT_NODE = True

    @classmethod
    def INPUT_TYPES(cls):
        return {
            "required": {
                "width": ("INT", {"default": 896, "min": 64, "max": 16384, "step": 16}),
                "height": ("INT", {"default": 1152, "min": 64, "max": 16384, "step": 16}),
                "state_json": ("STRING", {"default": "{}", "multiline": False}),
            },
            "optional": {
                "background": ("IMAGE",),
                "bboxes": (_ANY,),
            },
        }

    def execute(self, width: int, height: int, state_json: str = "{}", background=None, bboxes=None):
        width = max(64, int(width or 1024))
        height = max(64, int(height or 1024))
        caption, elements, bbox_frame, regions = build_ideogram_prompt(state_json, width, height, bboxes=bboxes)
        ming_caption = build_ming_caption(caption, elements, width, height)
        preview = render_preview(regions, width, height, _bg_from_image(background))

        ui: dict = {"dims": [width, height]}
        if background is not None and len(background) > 0:
            try:
                saved = nodes.PreviewImage().save_images(background[:1], "ideogram_layout.bg")
                ui["bg_images"] = saved["ui"]["images"]
            except Exception:
                pass

        return {"ui": ui, "result": (caption, elements, bbox_frame, preview, ming_caption)}


NODE_CLASS_MAPPINGS = {
    "IdeogramLayoutStudio": IdeogramLayoutStudio,
}

NODE_DISPLAY_NAME_MAPPINGS = {
    "IdeogramLayoutStudio": "Ideogram Layout Studio",
}
