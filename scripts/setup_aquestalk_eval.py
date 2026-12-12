"""Fetch the official evaluation package only for the explicit evaluation workflow."""
import hashlib
import os
from pathlib import Path, PurePosixPath
import subprocess
import tempfile
import zipfile

URL = "https://www.a-quest.com/archive/protected-files/aqtk1_lnx_201.zip"
VOICES = ("f1", "f2", "m1")

def main():
    root = Path(os.environ["AQUESTALK_LIB64"])
    with tempfile.TemporaryDirectory() as td:
        archive = Path(td) / "sdk.zip"
        supplied = os.environ.get("AQUESTALK_EVAL_ZIP")
        if supplied:
            archive = Path(supplied).expanduser().resolve()
            if not archive.is_file():
                raise FileNotFoundError(f"Local evaluation ZIP not found: {archive}")
        else:
            result = subprocess.run(["curl", "--referer", "https://www.a-quest.com/download.html", "--fail", "--location", "--silent", "--show-error",
                        "--retry", "2", "--connect-timeout", "15", "--max-time", "90",
                        "--output", str(archive), URL], check=False)
            if result.returncode:
                raise RuntimeError("Official SDK download failed. Obtain the evaluation ZIP via the official download page and set AQUESTALK_EVAL_ZIP locally; do not commit or redistribute the SDK.")
        print("Evaluation ZIP SHA256", hashlib.sha256(archive.read_bytes()).hexdigest(), flush=True)
        with zipfile.ZipFile(archive) as z:
            for voice in VOICES:
                found = [i for i in z.infolist()
                         if PurePosixPath(i.filename).parts[-3:] == ("lib64", voice, "libAquesTalk.so") and not i.is_dir()]
                if len(found) != 1 or not 0 < found[0].file_size < 5_000_000:
                    raise RuntimeError(f"Missing or ambiguous x86-64 library for {voice}")
                data = z.read(found[0])
                if data[:5] != b"\x7fELF\x02" or data[18:20] != b"\x3e\x00":
                    raise RuntimeError("Not an x86-64 ELF library")
                dest = root / voice / "libAquesTalk.so"
                dest.parent.mkdir(parents=True, exist_ok=True)
                dest.write_bytes(data)
                print("Prepared evaluation voice", voice, flush=True)

if __name__ == "__main__":
    main()
