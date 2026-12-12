"""Test actual episode readings with the evaluation SDK; output numerical results only."""
import argparse
import hashlib
import io
import json
import os
from pathlib import Path
import struct
import wave
from aquestalk import synthesize

VOICE = {"narrator": ("f1", 100), "mob_male": ("m1", 105), "mob_female": ("f2", 105)}

def main():
    p = argparse.ArgumentParser()
    p.add_argument("episode", nargs="?", default="episodes/voice-eval.json")
    args = p.parse_args()
    scenes = json.loads(Path(args.episode).read_text(encoding="utf-8"))["scenes"]
    results = []
    for i, scene in enumerate(scenes):
        if scene["speaker"] not in VOICE:
            continue
        voice, speed = VOICE[scene["speaker"]]
        data = synthesize(os.environ["AQUESTALK_LIB64"], voice, scene["reading"], speed)
        with wave.open(io.BytesIO(data), "rb") as wav:
            duration = wav.getnframes()/wav.getframerate()
            samples = [x[0] for x in struct.iter_unpack("<h", wav.readframes(wav.getnframes()))]
            peak = max(map(abs, samples))
            if not 0 < duration <= 45 or peak < 100:
                raise RuntimeError(f"Invalid or silent audio in scene {i}")
        results.append({"scene": i, "speaker": scene["speaker"], "voice": voice,
                        "seconds": duration, "peak": peak, "sha256": hashlib.sha256(data).hexdigest()})
    if not results:
        raise RuntimeError("No evaluation voices in episode")
    if len({item["voice"] for item in results}) > 1 and len({item["sha256"] for item in results}) == 1:
        raise RuntimeError("All evaluation voices returned identical audio")
    print(json.dumps(results, ensure_ascii=False, indent=2))

if __name__ == "__main__":
    main()
