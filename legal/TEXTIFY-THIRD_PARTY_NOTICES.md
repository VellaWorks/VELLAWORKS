# Third-Party Open-Source Notices — TEXTIFY from VellaWorks

TEXTIFY's own code is licensed under **Apache License 2.0** (`LICENSE`). Below are the licenses of third-party software, binaries, fonts, skills, and audio assets included with or required by TEXTIFY.

## Separate External Executable (GPL-3.0 — Mere Aggregation)

| Component | License | Role & Source Offer |
| :--- | :--- | :--- |
| **FFmpeg 7.1** (`ffmpeg-win-x86_64-v7.1.exe` bundled via `imageio-ffmpeg`, `gyan.dev` essentials build) | **GNU GPL v3.0** (`--enable-gpl --enable-version3 --enable-libx264 --enable-libx265`) | Invoked strictly as a **separate external CLI process** (NOT linked into TEXTIFY's Apache-2.0 code). Full license text: [`COPYING.FFMPEG-GPLv3.txt`](./COPYING.FFMPEG-GPLv3.txt). Corresponding source: https://ffmpeg.org/releases/ffmpeg-7.1.tar.xz and build scripts: https://www.gyan.dev/ffmpeg/builds/ |

> **3-Year Written Source Offer:** For pre-built binaries containing `ffmpeg-win-x86_64-v7.1.exe`, anyone who received the binary may request the corresponding source code for at least **3 years** from distribution via the contact in `PRIVACY.md` (or download it directly from the upstream URLs above).

> **Removed AGPL Dependency:** `PyMuPDF` (`fitz`, AGPL-3.0 / commercial dual license) has been **completely removed** from `backend/generate_docs_pdfs.py` and `packaging/textify.spec` and replaced with a zero-dependency pure-Python PDF generator.

## Python Dependencies (Permissive / MPL-2.0 / Unlicense)

| Package(s) | License |
| :--- | :--- |
| `fastapi`, `pydantic`, `faster-whisper`, `ctranslate2`, `pydub`, `fonttools` | MIT |
| `uvicorn`, `httpx`, `pywebview` | BSD-3-Clause |
| `imageio-ffmpeg` (Python wrapper only; see FFmpeg notice above for binary) | BSD-2-Clause |
| `python-multipart`, `mediapipe` (incl. `blaze_face_short_range.tflite`, `selfie_segmenter.tflite`), `opencv-python` (incl. `haarcascade_frontalface_default.xml`), `google-genai`, `cryptography` (dual Apache-2.0/BSD-3) | Apache-2.0 |
| `numpy` | BSD-3-Clause / 0BSD / MIT / Zlib / CC0-1.0 |
| `pillow` | MIT-CMU |
| `auto-editor`, `yt-dlp` | Unlicense (Public Domain) |
| `edge-tts` (optional demo voiceover in `backend/transcriber.py`) | **LGPL-3.0** (Note: unofficial wrapper around Microsoft Edge Read Aloud endpoint — consider replacing with official TTS API or Windows SAPI5 for commercial builds) |
| `certifi` | MPL-2.0 (unmodified CA bundle; file-level copyleft compatible with Apache-2.0) |

## Node / Frontend Packages

| Package(s) | License |
| :--- | :--- |
| `hyperframes`, `typescript` | Apache-2.0 |
| `react`, `react-dom`, `gl-transitions`, `tailwindcss`, `vite` | MIT |
| `lucide`, `lucide-react` | ISC |
| `@img/sharp-win32-x64` (optional transitive CLI build dep of `hyperframes`, **not** bundled inside desktop `.exe`) | Apache-2.0 AND LGPL-3.0-or-later |

## Bundled Agent Skills & Reference Documents
- `brain/skills/` (`explainer-video`, `motion-design` skills): **MIT License**, Copyright (c) 2026 `iart.ai` — see `brain/skills/LICENSE-explainer-video-skills-MIT` and `brain/skills/LICENSE-motion-design-skills-MIT`.

## Bundled Fonts (`assets/fonts/`)
All 13 bundled Google Fonts families are open-licensed for desktop & video embedding (verify upstream license files when redistributing fonts standalone):
- `Inter`, `Montserrat`, `Plus Jakarta Sans`, `Playfair Display`, `Instrument Serif`, `Space Grotesk`, `Bebas Neue`, `Oswald`, `DM Sans`, `Syne`, `JetBrains Mono`, `Poppins`, `Noto Sans Devanagari` — **SIL Open Font License 1.1 (OFL-1.1)** (or Apache-2.0 for legacy weights). Note: OFL-1.1 allows free use and embedding in videos, and redistribution with software provided fonts are not sold by themselves.

## Sound Effects (`sfx_vault/` & Optional CC0 Pack)
- Built-in `sfx_vault/` clips: verify ownership/original creation before redistribution (do not include third-party copyrighted sound effects).
- Optional online CC0 SFX seeder (`backend/open_assets.py`):
  - `romainsimon/uisfx` audio files: **CC0 1.0 Universal (Public Domain)**
  - `code4fukui/sound-cc0`: **CC0 1.0 Universal (Public Domain)**

## Codec Patent Notice
Video codecs such as H.264/AVC and H.265/HEVC (inside FFmpeg) may be subject to third-party patent licensing in certain jurisdictions depending on commercial distribution. Apache-2.0 and GPL-3.0 notices here do not grant patent rights owned by third-party codec pools.
