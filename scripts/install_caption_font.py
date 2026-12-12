"""Fetch fonts from their official sources into local generated assets."""
import hashlib
import io
from pathlib import Path, PurePosixPath
import re
import sys
import zipfile
from urllib.request import Request, urlopen

DEST = Path("public/generated/fonts")
LIMIT = 32 * 1024 * 1024
KEI = "https://font.sumomo.ne.jp/fontdata-c2157415/k-font.zip"
ROUNDED = "https://raw.githubusercontent.com/google/fonts/bc0a790ea62a542b47a4ba2478249c0625057ae4/ofl/mplusrounded1c/MPLUSRounded1c-Black.ttf"

def fetch(url):
    req = Request(url, headers={"User-Agent":"Mozilla/5.0 ORPHEUS font installer"})
    with urlopen(req, timeout=60) as response:
        if not response.geturl().startswith("https://"):
            raise ValueError("Font download must remain HTTPS")
        data = response.read(LIMIT + 1)
    if len(data) > LIMIT:
        raise ValueError("Font download too large")
    return data

def save(name, data):
    if len(data) < 1024 or len(data) > LIMIT or data[:4] not in (b"\x00\x01\x00\x00", b"OTTO"):
        raise ValueError("Invalid font binary")
    DEST.mkdir(parents=True, exist_ok=True)
    (DEST / name).write_bytes(data)
    print(name, "sha256", hashlib.sha256(data).hexdigest())

def kei():
    with zipfile.ZipFile(io.BytesIO(fetch(KEI))) as z:
        entries = [i for i in z.infolist() if PurePosixPath(i.filename.replace("\\","/")).name.lower() == "keifont.ttf" and not i.is_dir()]
        if len(entries) != 1 or not 1024 <= entries[0].file_size <= LIMIT:
            raise ValueError("Expected a single keifont.ttf in the official archive")
        # Do not extract paths or execute archive contents.
        with z.open(entries[0]) as member:
            data = member.read(LIMIT + 1)
        if hashlib.sha256(data).hexdigest() != "d5795bdff960c2b2ec5727ffeb79d836f8f11dac3015f6e16089a912e9cced6f":
            raise ValueError("Keifont digest changed; inspect official release")
        save("keifont.ttf",data)

def rounded():
    data = fetch(ROUNDED)
    digest = hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()
    if len(data) != 3635260 or digest != "d40929b9cef49c4e5c650cb9f1dfc5544ff28bb0":
        raise ValueError("Rounded font blob mismatch")
    save("rounded-black.ttf",data)

if __name__ == "__main__":
    choices = sys.argv[1:] or ["keifont","roundedBlack"]
    for choice in choices:
        if choice == "keifont": kei()
        elif choice == "roundedBlack": rounded()
        else: raise ValueError("Unknown font preset")
