"""Exact layer selections for the two pinned Sakamoto Ahiru PSD archives.

Render complete, correctly ordered PSD combinations, not independently cropped
face layers. All combinations share one crop and scale per character.
"""
from collections import defaultdict
from pathlib import Path
import hashlib
import tempfile
from PIL import Image

# Closed / medium / wide talking mouth choices, and expression-specific eyes,
# brows, complexion and symbols. The choices refer to the actual PSD names.
PROFILES = {
    "a": {
        "normal": ("*目セット", "*普通眉", "*ほっぺ", None, "*んー"),
        "happy": ("*目セット", "*上がり眉", "*ほっぺ赤め", None, "*むふ"),
        "confused": ("*ジト目", "*困り眉1", "*ほっぺ", None, "*んー"),
        "surprised": ("*目セット", "*上がり眉", "*ほっぺ", "汗1", "*お"),
        "angry": ("*ジト目", "*怒り眉", "*ほっぺ", None, "*むー"),
        "panic": ("*ぐるぐる", "*困り眉2", "*青ざめ", "汗2", "*△"),
    },
    "b": {
        "normal": ("*目セット", "*ごきげん", "*普通", None, "*ほほえみ"),
        "happy": ("*目セット", "*ごきげん", "*赤面", None, "*にやり"),
        "confused": ("*目セット", "*こまり", "*普通", None, "*んー"),
        "surprised": ("*目セット", "*太眉こまり", "*普通", "汗", "*お"),
        "angry": ("*目セット", "*おこ", "*普通", None, "*む"),
        "panic": ("*ぐるぐる", "*こまり", "*青ざめ", "汗", "*△"),
    },
}
POSES = {
    "a": {
        "neutral": ("*基本", "*基本"), "point": ("*指差し", "*基本"),
        "think": ("*基本", "*考える"), "raise": ("*手を挙げる", "*基本"),
        "whisper": ("*基本", "*ひそひそ"),
    },
    "b": {
        "neutral": ("*普通", "*普通"), "point": ("*指差す", "*普通"),
        "think": ("*普通", "*口元に指"), "raise": ("*手をかざす", "*普通"),
        "whisper": ("*普通", "*ひそひそ"),
    },
}
MOUTHS = {"a": {"mid": "*ほあ", "open": "*ほあー"},
          "b": {"mid": "*▽", "open": "*わあー"}}
BLINK = {"a": "*UU", "b": "*目閉じ"}

def find(group, name):
    matches = [layer for layer in group if layer.name == name]
    if len(matches) != 1:
        raise RuntimeError(f"Expected exactly one layer {name!r}, got {len(matches)}")
    return matches[0]

def select(group, name):
    target = find(group, name) if name is not None else None
    for layer in group:
        layer.visible = layer is target
    return target

def apply_state(psd, speaker, emotion, pose, eyes, mouth):
    eye, brow, complexion, symbol, closed = PROFILES[speaker][emotion]
    right, left = POSES[speaker][pose]
    outfit = find(psd, "*服装1" if speaker == "a" else "*白ロリ服")
    if not outfit.visible:
        raise RuntimeError("Expected visible default outfit")
    select(find(outfit, "!右腕"), right)
    select(find(outfit, "!左腕"), left)
    select(find(psd, "!眉"), brow)
    select(find(psd, "!顔色"), complexion)
    select(find(psd, "記号など"), symbol)
    eye_group = find(psd, "!目")
    selected = select(eye_group, BLINK[speaker] if eyes == "blink" else eye)
    if selected.name == "*目セット":
        white = "*見開き白目" if emotion == "surprised" else "*普通白目"
        for layer in selected:
            layer.visible = layer.name in (white, "!黒目")
        pupil = find(selected, "!黒目")
        select(pupil, "*目逸らし" if speaker == "a" and emotion == "confused" else
               "*目そらし" if speaker == "b" and emotion == "confused" else
               "*普通目" if speaker == "a" else "*カメラ目線")
    select(find(psd, "!口"), closed if mouth == "closed" else MOUTHS[speaker][mouth])

def requested_roles(episode, speaker):
    roles = set()
    for scene in episode["scenes"]:
        stage = scene.get("stage", {}).get(speaker, {})
        emotion, pose = stage.get("emotion", "normal"), stage.get("pose", "neutral")
        if emotion not in PROFILES[speaker] or pose not in POSES[speaker]:
            raise RuntimeError(f"Unknown cast role: {speaker}/{emotion}/{pose}")
        roles.add((emotion, pose))
    return sorted(roles)

def union_bbox(a, b):
    return b if a is None else (min(a[0], b[0]), min(a[1], b[1]),
                               max(a[2], b[2]), max(a[3], b[3]))

def export_variants(psd, speaker, episode, output, compose):
    # Every render has the original document viewport. Crop only once after
    # calculating the union of all used poses, so changing a mouth/arm can't
    # recenter or rescale the character.
    entries = {}
    bounds = None
    roles = requested_roles(episode, speaker)
    with tempfile.TemporaryDirectory() as temp:
        temp = Path(temp)
        for emotion, pose in roles:
            for eyes in ("eyes", "blink"):
                for mouth in ("closed", "mid", "open"):
                    key = "-".join((speaker, emotion, pose, eyes, mouth))
                    apply_state(psd, speaker, emotion, pose, eyes, mouth)
                    image = compose(psd)
                    if image.size != psd.size:
                        raise RuntimeError(f"Unexpected viewport {key}: {image.size}")
                    bbox = image.getchannel("A").getbbox()
                    if bbox is None:
                        raise RuntimeError(f"Empty cast variant {key}")
                    bounds = union_bbox(bounds, bbox)
                    image.save(temp / (key + ".png"))
                    entries[key] = {"bbox": list(bbox)}
        if bounds is None or min(bounds[2]-bounds[0], bounds[3]-bounds[1]) < 100:
            raise RuntimeError("Invalid cast bounds")
        for key, entry in entries.items():
            with Image.open(temp / (key + ".png")) as image:
                image = image.crop(bounds)
                image.thumbnail((650, 900), Image.Resampling.LANCZOS)
                path = output / (key + ".png")
                image.save(path)
                entry["size"] = list(image.size)
                entry["sha256"] = hashlib.sha256(path.read_bytes()).hexdigest()
        # These must be real visible changes, not just the same PNG under
        # three filenames. Compare every role's open-eye mouth and blink.
        for emotion, pose in roles:
            prefix = "-".join((speaker, emotion, pose))
            def digest(eyes, mouth):
                return entries[f"{prefix}-{eyes}-{mouth}"]["sha256"]
            if len({digest("eyes", m) for m in ("closed", "mid", "open")}) != 3:
                raise RuntimeError(f"Mouth variants did not change: {prefix}")
            if digest("eyes", "closed") == digest("blink", "closed"):
                raise RuntimeError(f"Blink variant did not change: {prefix}")
    return {"crop": list(bounds), "roles": [list(r) for r in roles], "variants": entries}
