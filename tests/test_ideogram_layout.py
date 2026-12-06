import importlib.util
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

spec = importlib.util.spec_from_file_location(
    "ideogram_layout_nodes", Path(__file__).resolve().parents[1] / "nodes.py"
)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)


def run_tests():
    state = json.dumps({
        "enabled": True,
        "high_level_description": "A mid-century travel poster.",
        "background": "Sunlit ochre facade.",
        "style": "art_style",
        "art_style": "mid-century screen-print",
        "aesthetics": "vintage, flat",
        "lighting": "late-afternoon sun",
        "medium": "graphic_design",
        "color_palette": ["#e4b23c", "#2f5fa8"],
        "boxes": [
            {"type": "obj", "desc": "poster border", "palette": ["#f5f0e3"], "x": 0.0, "y": 0.0, "w": 1.0, "h": 1.0},
            {"type": "text", "text": "ITALIA", "desc": "footer title", "palette": [], "x": 0.1, "y": 0.8, "w": 0.8, "h": 0.15},
        ],
    })

    caption, elements, bbox_frame, _ = mod.build_ideogram_prompt(state, 896, 1152)
    assert caption["high_level_description"] == "A mid-century travel poster."
    assert caption["style_description"]["art_style"] == "mid-century screen-print"
    assert caption["style_description"]["color_palette"] == ["#E4B23C", "#2F5FA8"]
    assert caption["compositional_deconstruction"]["background"] == "Sunlit ochre facade."
    assert len(elements) == 2
    assert elements[0] == {"type": "obj", "bbox": [0, 0, 1000, 1000], "desc": "poster border", "color_palette": ["#F5F0E3"]}
    assert elements[1] == {"type": "text", "bbox": [800, 100, 950, 900], "text": "ITALIA", "desc": "footer title"}
    assert len(bbox_frame) == 1 and len(bbox_frame[0]) == 2
    assert bbox_frame[0][0] == {"x": 0, "y": 0, "width": 896, "height": 1152}

    # Bypass when enabled=False
    disabled_state = json.dumps({"enabled": False, "high_level_description": "Only text", "background": "sky", "style": "none", "boxes": [{"type": "obj", "x": 0, "y": 0, "w": 1, "h": 1}]})
    cap2, elems2, bbs2, _ = mod.build_ideogram_prompt(disabled_state, 896, 1152)
    assert elems2 == [] and bbs2 == []
    assert "style_description" not in cap2

    # Preserve original background mode
    preserve_state = json.dumps({
        "enabled": True,
        "preserve_bg": True,
        "high_level_description": "Add title.",
        "background": "",
        "style": "art_style",
        "art_style": "flat",
        "boxes": [
            {"type": "obj", "desc": "full", "x": 0.0, "y": 0.0, "w": 1.0, "h": 1.0},
            {"type": "text", "text": "HELLO", "desc": "title", "x": 0.1, "y": 0.8, "w": 0.8, "h": 0.15},
        ],
    })
    cap_p, elems_p, _, _ = mod.build_ideogram_prompt(preserve_state, 896, 1152)
    assert "style_description" not in cap_p
    assert "completely unchanged" in cap_p["high_level_description"]
    assert "completely unchanged" in cap_p["compositional_deconstruction"]["background"]
    assert len(elems_p) == 1 and elems_p[0]["type"] == "text"

    # Per-box disabled toggle + Ming caption output + quote escaping
    box_toggle_state = json.dumps({
        "enabled": True,
        "high_level_description": 'Poster with "quotes" and {braces}',
        "background": "Blue sky",
        "style": "art_style",
        "art_style": "flat",
        "aesthetics": "clean",
        "lighting": "daylight",
        "medium": "graphic_design",
        "boxes": [
            {"enabled": False, "type": "obj", "desc": "hidden", "x": 0.0, "y": 0.0, "w": 0.5, "h": 0.5},
            {"enabled": True, "type": "text", "text": 'Hi "World"', "desc": "title", "x": 0.1, "y": 0.8, "w": 0.8, "h": 0.15},
        ],
    })
    node = mod.IdeogramLayoutStudio()
    res = node.execute(896, 1152, state)
    out_cap, out_elems, out_bbs, preview, ming_str = res["result"]
    assert out_cap == caption and out_elems == elements and out_bbs == bbox_frame
    assert preview.ndim == 4 and preview.shape[0] == 1 and preview.shape[3] == 3
    assert 0.0 <= float(preview.min()) <= float(preview.max()) <= 1.0
    ming = json.loads(ming_str)
    assert ming["canvas_settings"]["aspect_ratio"] == "7:9, 896 × 1152 px"
    assert len(ming["layers"]) == 3  # base + 2 elements

    res2 = node.execute(896, 1152, box_toggle_state)
    _, elems2, _, _, ming_str2 = res2["result"]
    assert len(elems2) == 1
    ming2 = json.loads(ming_str2)
    assert len(ming2["layers"]) == 2
    assert 'Text layer reading "Hi "World"". title' in ming2["layers"][1]["description"]
    print("ALL TESTS PASSED")


if __name__ == "__main__":
    run_tests()
