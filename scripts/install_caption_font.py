"""Install pinned public font for reproducible Linux renders; no private credentials."""
import hashlib
from pathlib import Path
import subprocess
from urllib.request import urlopen

REV = "bc0a790ea62a542b47a4ba2478249c0625057ae4"
BLOB = "d40929b9cef49c4e5c650cb9f1dfc5544ff28bb0"
SIZE = 3635260
NAME = "MPLUSRounded1c-Black.ttf"
URL = f"https://raw.githubusercontent.com/google/fonts/{REV}/ofl/mplusrounded1c/{NAME}"
dest = Path.home() / ".local/share/fonts/orpheus" / NAME
with urlopen(URL, timeout=60) as response:
    data = response.read(SIZE + 1)
digest = hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()
if len(data) != SIZE or digest != BLOB:
    raise ValueError("Caption font size or git blob hash mismatch")
dest.parent.mkdir(parents=True, exist_ok=True)
dest.write_bytes(data)
subprocess.run(["fc-cache", "-f", str(dest.parent)], check=True)
match = subprocess.check_output(["fc-match", "-f", "%{file}", "M PLUS Rounded 1c:weight=black"], text=True)
if Path(match).resolve() != dest.resolve():
    raise RuntimeError("Pinned caption font not selected: " + match)
print("Caption font verified:", NAME)
