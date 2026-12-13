# v0.12 Asset library (development)
Prepared ZIPs are registered in private ORPHEUS-ASSETS via the Drive transfer workflow by default (see below). Manual upload is a fallback. No third-party media is committed to this repository. Sync is an explicit local command, not an automatically triggered public CI job:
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
The builder fills checksums and validates the pack before exporting. Register the resulting ZIP in the relevant private category folder using the Drive transfer workflow below. The v1 format uses packId, revision, assets with id, kind, file, name, description, tags, source, license, credit and sha256. Supported static image formats PNG/JPG/WebP and audio MP3/WAV/OGG; PSD remains on the existing portrait path. Optional usage, edition, original and placement metadata are preserved. Existing audio-vol1 is supported through its exact digest and original CSV; no repack needed. No automatic background removal, resizing, image generation or usage-history collection in this increment. Private end-to-end download and actual media preview still require testing.

## Default asset registration workflow — Drive transfer (2026-12-13)

For newly generated assets, prefer this verified route over asking the user to download and upload ZIPs manually. ChatGPT generates and validates the category-specific v1 ZIP packs, including unique IDs, pack.json and content SHA-256; verify real transparency for props when required.

1. Upload the actual binary file reference via Google Drive's file upload connector into ORPHEUS-TRANSFER (folder ID `1asPJMfElCr7zfY_bvZKVBJ6_HhnnPSnW`). Use the generated attachment/file reference, not a sandbox path or a base64 transcription. Retain the returned Drive file ID; verify name, parent, size and checksums using metadata. Use the original local SHA-256 as expected value when available.
2. Read the current `pinogame1945-dotcom/ORPHEUS-ASSETS` main HEAD, catalog and [transfer instructions](https://github.com/pinogame1945-dotcom/ORPHEUS-ASSETS/blob/main/transfer/README.md). Check destination paths, pack IDs and asset IDs against the existing library and built-in manifest.
3. Submit a single batch to `transfer/request.json` on the private repository main branch using a non-force, expected-HEAD update. Example request (illustrative values, not a live job):

```json
{
  "jobId": "unique-production-job",
  "commitMessage": "Register new asset packs",
  "files": [
    {
      "fileId": "DRIVE_FILE_ID",
      "name": "props-unique-pack.zip",
      "destination": "props",
      "extract": false,
      "sha256": "ORIGINAL_SHA256"
    }
  ]
}
```

Use real IDs and digest values. For ORPHEUS packs always preserve the ZIP with extract:false. The destination is the appropriate category root. A push changing the request triggers `.github/workflows/drive-import.yml`. Do not send overlapping requests; check the outcome before the next submission. Workflow dispatch is also supported by that workflow when available.
4. The Action uses the existing read-only service account secret GOOGLE_DRIVE_CREDENTIALS. It downloads directly, checks size/MD5/SHA-256, ZIP integrity, paths and collisions, and validates the entire library using the pinned existing importer. New packs and regenerated asset-catalog.json are committed together. Do not expose credentials, broaden sharing, delete Drive originals or relay binary bytes via ChatGPT.
5. Confirm successful Action completion, resulting commit, ZIP paths, catalog IDs and archive digests before referencing the new assets in a production script. If it fails, inspect the metadata result and logs, correct the cause, and do not assume registration succeeded. A pending Action is not a completed transfer.

Verified first production import: [run 49071029423](https://github.com/pinogame1945-dotcom/ORPHEUS-ASSETS/actions/runs/49071029423), asset repository commit `f8aae5df324c89b15bbe1b7d238e137ca149b628`. Two ZIPs (5,877,887 bytes total), three chapter 03 assets; catalog increased from 59 to 62. Archive SHA-256s matched and category paths were confirmed. No manual transfer, Make or OpenAI API involved. Live 39.8 MB extraction acceptance, repeat-import and negative-case acceptance are still outstanding; do not claim those production acceptance tests passed. Existing sync/import from the private asset library is unchanged. Public repository must not contain binary assets or credentials.
