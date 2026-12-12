# v0.12 Asset library (development)
The user uploads prepared ZIPs to private ORPHEUS-ASSETS. No third-party media is committed to this repository. Sync is an explicit local command, not an automatically triggered public CI job:
```sh
# Set ORPHEUS_ASSETS_TOKEN securely in the environment; read-only contents access.
python3 scripts/sync_asset_packs.py
python3 scripts/import_asset_packs.py
```
Or import local archives directly: `python3 scripts/import_asset_packs.py path/to/ORPHEUS-audio-vol1.zip path/to/backgrounds-vol1.zip`.
Supply the entire library on repeat import. Existing IDs may not change media; use a new ID for a changed asset. Same archive names cannot silently be overwritten during sync. Sync fetches the six supported category folders at a pinned commit, checks Git blob hashes, and leaves downloaded files in ignored assets-local/packs/. No token is stored. Public CI uses generated fixtures, not private files.

Outputs: ignored assets-local/library-manifest.json (pass to prepare_stage.mjs as the third command-line argument), asset-catalog.json (searchable tags, descriptions, measured audio levels/durations, image dimensions, provenance), asset-catalog.html (local previews, original audio playback). The catalog references media under ignored public/generated/asset-packs/. Open locally; do not publish automatically. Only imported assets are in this catalog; built-in assets remain in the merged manifest. Media is decoded for validation but not automatically resized or normalized.

## New pack preparation
Arrange prepared assets under files/ and create pack.json using assets/pack-example.json. Then run:
```sh
python3 scripts/build_asset_pack.py path/to/pack.json backgrounds-vol1.zip
```
The builder fills checksums and validates the pack before exporting. Upload the resulting ZIP to the relevant private category folder. The v1 format uses packId, revision, assets with id, kind, file, name, description, tags, source, license, credit and sha256. Supported static image formats PNG/JPG/WebP and audio MP3/WAV/OGG; PSD remains on the existing portrait path. Optional usage, edition, original and placement metadata are preserved. Existing audio-vol1 is supported through its exact digest and original CSV; no repack needed. No automatic background removal, resizing, image generation or usage-history collection in this increment. Private end-to-end download and actual media preview still require testing.
