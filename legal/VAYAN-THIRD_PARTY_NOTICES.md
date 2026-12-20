# Third-Party Open-Source Notices — VAYAN

VAYAN is licensed under **GNU GPL v3.0 or later (`GPL-3.0-or-later`)**. It integrates or bundles the following third-party open-source software and components. Each component remains subject to its respective license; full license texts are preserved inside each package's `.dist-info/` directory or linked upstream.

## Copyleft & Weak-Copyleft Components (GPL / LGPL / MPL)

| Component | License | Role & Source Code |
| :--- | :--- | :--- |
| **FFmpeg 7.1** (`ffmpeg-win-x86_64-v7.1.exe` via `imageio-ffmpeg`, `gyan.dev` essentials build) | **GPL-3.0** (`--enable-gpl --enable-version3 --enable-libx264 --enable-libx265`) | External CLI audio/video tool. Corresponding source: https://ffmpeg.org/releases/ffmpeg-7.1.tar.xz and build scripts: https://www.gyan.dev/ffmpeg/builds/ |
| **MouseInfo** (`mouseinfo`) | **GPL-3.0-or-later** | Transitive dependency of `pyautogui`. Source: https://pypi.org/project/MouseInfo/ |
| **PyMsgBox** (`pymsgbox`) | **GPL-3.0-or-later** | Transitive dependency of `pyautogui`. Source: https://pypi.org/project/PyMsgBox/ |
| **edge-tts** | **LGPL-3.0** | Microsoft Edge TTS client. Source: https://github.com/rany2/edge-tts |
| **pygame** | **LGPL-2.1** | Audio playback engine. Source: https://github.com/pygame/pygame |
| **frozendict** | **LGPL-3.0** | Immutable dict utility. Source: https://pypi.org/project/frozendict/ |
| **pyttsx3** | **MPL-2.0** | Offline Windows SAPI5 TTS wrapper. Source: https://github.com/nateshmbhat/pyttsx3 |
| **certifi** | **MPL-2.0** | Mozilla CA certificate bundle. Source: https://github.com/certifi/python-certifi |
| **tqdm** | **MPL-2.0 AND MIT** | Progress indicator library. Source: https://github.com/tqdm/tqdm |

### Written Offer for FFmpeg / GPLv3 Corresponding Source
When distributing pre-built VAYAN binaries containing `ffmpeg-win-x86_64-v7.1.exe` (or other GPLv3 components), you may obtain the complete corresponding source code from the official upstream repositories listed above, or by contacting the distributor at the address in `PRIVACY.md` for at least **3 years** from the date of distribution (at no charge beyond reasonable media/delivery cost if physical media is requested).

> **Removed incompatible / risky packages:** `pyTelegramBotAPI` (GPLv2-only, incompatible with GPLv3) has been replaced with pure `requests` HTTP calls. `undetected-chromedriver` (unused anti-bot bypass package) has been removed from `requirements.txt` and installer packaging.

## Permissive & Public-Domain Dependencies

| Component(s) | License |
| :--- | :--- |
| Python 3.12 Embedded Runtime | PSF License Agreement (`python/LICENSE.txt`) |
| `pywin32` | PSF License |
| `google-genai`, `google-generativeai`, `groq`, `openai`, `mediapipe`, `opencv-python`, `requests`, `selenium`, `cryptography` (dual Apache-2.0/BSD-3), `packaging` (dual Apache-2.0/BSD-2), `retry2`, `deprecation` | Apache-2.0 |
| `anthropic`, `bleak`, `customtkinter` (CC0/MIT), `adbutils`, `uiautomator2`, `openpyxl`, `python-pptx`, `pyaudio`, `rich`, `keyboard`, `mss`, `urllib3`, `sounddevice`, `cffi`, `charset-normalizer` | MIT |
| `SpeechRecognition`, `numpy`, `pandas`, `psutil`, `pywebview`, `lxml`, `python-dotenv`, `colorama`, `decorator`, `pyautogui`, `pyperclip` | BSD-2-Clause / BSD-3-Clause |
| `yt-dlp` | Unlicense (Public Domain) |
| **Google MediaPipe Pre-trained Models** (`face_landmarker.task`, `hand_landmarker.task`) | Apache-2.0 (Google MediaPipe) |

## Hardware / Codec Patent Notice
Video codecs such as H.264/AVC and H.265/HEVC (available inside FFmpeg) may be subject to third-party patent licensing in certain jurisdictions depending on commercial distribution volume or use case. This open-source software does not grant any patent licenses beyond those granted by `GPL-3.0-or-later`.
