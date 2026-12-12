"""Small ctypes adapter for AquesTalk1 Linux 2.0.1.
Evaluation only: no bundled SDK, no keys, no restriction circumvention."""
import argparse
import ctypes as C
import io
import os
from pathlib import Path
import wave

VOICES = ("f1", "m1", "f2")

def synthesize(root, voice, reading, speed):
    if voice not in VOICES or not 50 <= speed <= 300:
        raise ValueError("Invalid voice or speed")
    if not reading.strip() or "\x00" in reading or len(reading) > 400:
        raise ValueError("Invalid phonetic reading")
    lib_path = Path(root) / voice / "libAquesTalk.so"
    if not lib_path.is_file():
        raise FileNotFoundError(f"Missing evaluation SDK: {lib_path}")
    lib = C.CDLL(str(lib_path.resolve()))
    synthe = lib.AquesTalk_Synthe_Utf8
    synthe.argtypes = [C.c_char_p, C.c_int, C.POINTER(C.c_int)]
    synthe.restype = C.c_void_p
    release = lib.AquesTalk_FreeWave
    release.argtypes = [C.c_void_p]
    release.restype = None
    size = C.c_int()
    ptr = synthe(reading.encode("utf-8"), speed, C.byref(size))
    if not ptr:
        raise RuntimeError(f"AquesTalk synthesis error {size.value}")
    try:
        if not 44 < size.value <= 4_000_000:
            raise RuntimeError("Unexpected WAV size")
        data = C.string_at(ptr, size.value)
    finally:
        release(ptr)
    with wave.open(io.BytesIO(data), "rb") as wav:
        if (wav.getnchannels(), wav.getsampwidth(), wav.getframerate()) != (1, 2, 8000) or not wav.getnframes():
            raise RuntimeError("Unexpected AquesTalk PCM format")
    return data

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--voice", choices=VOICES, required=True)
    p.add_argument("--speed", type=int, default=100)
    p.add_argument("--reading", required=True)
    p.add_argument("--output", type=Path, required=True)
    args = p.parse_args()
    root = os.environ.get("AQUESTALK_LIB64")
    if not root:
        raise RuntimeError("Set AQUESTALK_LIB64 to the evaluation SDK lib64 folder")
    args.output.write_bytes(synthesize(root, args.voice, args.reading, args.speed))

if __name__ == "__main__":
    main()
