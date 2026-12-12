"""Original deterministic synthetic tones; not production music."""
import math
import struct
import wave
from pathlib import Path

RATE = 48000
ROOT = Path("public/generated/audio-fixtures")
ROOT.mkdir(parents=True, exist_ok=True)

def write(name, seconds, sample):
    n = round(RATE * seconds)
    with wave.open(str(ROOT / (name + ".wav")), "wb") as f:
        f.setnchannels(1)
        f.setsampwidth(2)
        f.setframerate(RATE)
        f.writeframes(b"".join(struct.pack("<h", round(max(-1, min(1, sample(i / RATE))) * 32767)) for i in range(n)))

def bed(t):
    notes = [261.6256, 329.6276, 391.9954, 523.2511, 391.9954, 329.6276, 293.6648, 329.6276]
    phase = t % .5
    env = min(1, phase / .025, (.5 - phase) / .08) * math.exp(-3 * phase)
    f = notes[min(7, int(t / .5))]
    return .20 * env * (math.sin(2 * math.pi * f * phase) + .22 * math.sin(4 * math.pi * f * phase))

def cut(t):
    return .4 * math.sin(2 * math.pi * (850*t - 480*t*t)) * min(1,t/.012) * math.exp(-10*t)

def surprise(t):
    return .38 * math.sin(2 * math.pi * (260*t + 700*t*t)) * min(1,t/.01) * math.exp(-7*t)

write("test-music", 4, bed)
write("test-cut", .5, cut)
write("test-surprise", .6, surprise)
