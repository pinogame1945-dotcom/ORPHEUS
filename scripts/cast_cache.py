"""Local-only cache of an exact set of aligned portrait variants."""
import hashlib
import json
import shutil
import tempfile
import time
from pathlib import Path
from importlib.metadata import version
try:
    from .cast_acting import requested_roles
except ImportError:
    from cast_acting import requested_roles

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def cached_prepare(speaker, source, workspace, output, episode, prepare, root):
    begin = time.monotonic()
    scripts = Path(__file__).parent
    identity = [source["sha256"], requested_roles(episode, speaker),
                [digest(scripts / n) for n in ("prepare_cast.py", "cast_acting.py", "cast_cache.py")],
                [version(n) for n in ("psd-tools", "numpy", "Pillow")]]
    key = hashlib.sha256(json.dumps(identity, sort_keys=True).encode()).hexdigest()
    root.mkdir(parents=True, exist_ok=True)
    dest = root / key
    expected = {"-".join((speaker, e, p, eye, mouth))
                for e, p in requested_roles(episode, speaker)
                for eye in ("eyes", "blink") for mouth in ("closed", "mid", "open")}
    try:
        report = json.loads((dest / "report.json").read_text())
        if set(report["variants"]) != expected or report["sha256"] != source["sha256"]:
            raise ValueError("Wrong cache identity")
        for name, data in report["variants"].items():
            if digest(dest / (name + ".png")) != data["sha256"]:
                raise ValueError("Corrupt portrait cache")
        for name in expected:
            shutil.copyfile(dest / (name + ".png"), output / (name + ".png"))
        return {**report, "cacheHit": True, "seconds": round(time.monotonic()-begin,3)}
    except (OSError, ValueError, KeyError, TypeError):
        pass
    with tempfile.TemporaryDirectory(dir=root) as work:
        staged = Path(work)
        report = prepare(speaker, source, workspace, staged, episode)
        (staged / "report.json").write_text(json.dumps(report, ensure_ascii=False))
        if dest.exists():
            shutil.rmtree(dest)
        # Files remain local; never upload raw PSDs or portrait cache to public CI.
        shutil.copytree(staged, dest)
        for name in expected:
            shutil.copyfile(staged / (name + ".png"), output / (name + ".png"))
    return {**report, "cacheHit": False, "seconds": round(time.monotonic()-begin,3)}
