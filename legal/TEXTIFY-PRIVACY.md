# Privacy Policy — TEXTIFY from VellaWorks (Open-Source Edition)

**Effective Date:** December 19, 2026  
**Publisher / Maintainer:** VellaWorks  
**License:** Apache License 2.0 (`LICENSE`) + separate GPL-3.0 FFmpeg binary (`COPYING.FFMPEG-GPLv3.txt`)  
**Scope:** TEXTIFY Desktop Application (Windows 10/11), Local Studio Server, and Optional Cloud Community Sync

> **Summary:** Core video editing, transcription (local Whisper), face-locked auto-zoom (local MediaPipe), color grading, and rendering happen **locally on your computer**. TEXTIFY does **not** include ad trackers, hidden analytics, or real payment processing in the open-source edition.

---

## 1. Data Processed Locally on Your Device
All files below stay inside `%LOCALAPPDATA%\VellaWorks\TEXTIFY\` (packaged app) or the project folder (source mode):
- **Media, Exports & `.txp` Projects:** Imported videos, audio, images, custom fonts, subtitles, and exported MP4 files.
- **Local Database (`texify.db`):** Project metadata, timeline state, taste profile, and **optional user-entered AI API keys** (stored unencrypted in local SQLite — protect your Windows user account and disk with BitLocker / strong OS password).
- **Optional OAuth Session (`auth_session.json`):** Only if you sign in with Google via the browser PKCE flow, Supabase access/refresh tokens are saved locally on your device so you stay signed in. Sign out anytime to delete this file.
- **Face Tracking & Segmentation (No Biometric ID Database):** MediaPipe / OpenCV Haar cascade models run strictly in local RAM to track framing coordinates for auto-zoom. TEXTIFY does **not** enroll, store, or transmit biometric identity profiles.
- **Local Web Server:** Desktop and web modes bind strictly to `127.0.0.1` (loopback only, not exposed to your LAN or the internet).

---

## 2. Optional External Network Connections
TEXTIFY contacts external services **only** when you sign in, enter your own API key, or trigger an asset/model feature. Each external service processes data under its own privacy policy:

| Feature | External Service / Endpoint | Data Sent | When Active |
| :--- | :--- | :--- | :--- |
| **Mandatory Email Verification or GitHub Sign-In** | Supabase Auth / Storage (`kkuxxsaexrfqcbgncirl.supabase.co` or your self-hosted URL via `auth_config.json`) | Verified email address (and optional GitHub profile/avatar/username), plus `.txp` / template files you explicitly upload | **Required** to unlock workspace access |
| BYOK AI Creative Brains | NVIDIA NIM (`integrate.api.nvidia.com`), Google Gemini, Groq (`api.groq.com`), OpenRouter (`openrouter.ai`), or custom OpenAI-compatible endpoint | Transcript text, creative prompts, and (only if Vision mode is active) sample frames | Only when you add & activate your own API key |
| Local Speech Model Download | HuggingFace CDN (via `faster-whisper`) | HTTPS model download request (your IP) | First time a Whisper model is downloaded locally |
| Stock Media Connectors (Optional) | Pexels (`api.pexels.com`), Pixabay (`pixabay.com`), Freesound (`freesound.org`) | Search query & your own API key | Only when you search stock media with your own key |
| Auto Visual & Icon Assets (Optional) | Openverse (`api.openverse.org`), Wikipedia/Wikimedia (`en.wikipedia.org`), Iconify (`api.iconify.design`) | Topic keywords / icon slug | Only when using auto motion-graphics asset lookup |
| CC0 SFX Pack Seeder (Optional) | GitHub Raw (`raw.githubusercontent.com`) | HTTPS download request (your IP) | Only when you click to seed/stream the CC0 SFX pack |
| Cloud Asset Vault (Optional) | Cloudflare R2 / S3-compatible bucket or user-pasted Google Drive public links | Your R2 credentials/objects or requested URL | Only if you configure R2 or import a Drive link |
| Media Import (`yt-dlp`, Optional) | User-supplied URLs | Requested URL & HTTP headers | Only if you invoke URL download |
| Demo Voiceover Generation (`edge-tts`) | Microsoft Edge Speech Endpoint (unofficial wrapper) | Demo script text | Only when generating built-in sample voiceover reels (`backend/transcriber.py`) |

### Google API Services User Data Policy (Limited Use)
If you choose **Continue with Google**, TEXTIFY requests only basic identity profile data (name, email, avatar) via system browser OAuth 2.0 + PKCE solely to authenticate your Community Library profile and attribute templates/projects you choose to publish. We do **not** sell Google user data, use it for advertising, or read your Gmail/Drive/Contacts.

### Payments / SaaS Simulation Mode
Any credit/plan/UPI/Razorpay interface inside `PlansModal` in the open-source build is a **local UI simulation mode** only. It does **not** process real payments or collect bank/card/UPI details.

---

## 3. Global & India Legal Compliance

### India — DPDP Act, 2023 & IT Rules, 2021
- For local desktop processing and BYOK AI APIs, **you** act as the Data Fiduciary/Controller on your own workstation.
- For optional Cloud Community Sync (if operated by VellaWorks), you may withdraw consent, access/correct your profile, or request erasure of your account and published uploads via the Grievance Officer contact below.

### EEA / UK (GDPR / UK GDPR) & California (CCPA/CPRA)
- **No Sale / No Ad Sharing:** VellaWorks does not sell or share personal information for behavioral advertising.
- **Cross-Border Transfers:** Optional Google/Supabase sync and your own BYOK AI/stock API calls may transfer data outside your country directly to those providers.
- **Data Subject Rights:** Access, rectification, erasure, restriction, objection, portability, and non-discrimination.

### Children's Privacy (DPDP Sec. 9 / COPPA / GDPR-K)
Cloud sign-in and community uploads are **not intended for children under 13** (or under 18 in India without verifiable parental or legal guardian consent).

---

## 4. Data Retention & How to Delete Your Data
- **Local Data:** Uninstall TEXTIFY and delete `%LOCALAPPDATA%\VellaWorks\TEXTIFY\` (including `texify.db`, `auth_session.json`, and `storage/`).
- **Cloud Community Account:** Click **Sign Out** in Account modal to erase local tokens. To permanently delete your Supabase profile and published community `.txp`/templates, send an erasure request from your signed-in Google email to the contact below.

---

## 5. Grievance Officer & Privacy Contact
- **Publisher:** VellaWorks
- **Grievance Officer / Privacy Contact:** Anmol Tiwari (Founder, VellaWorks)
- **Email:** `anmol7311tiwari@gmail.com`
- **Response Window:** Acknowledgment within 72 hours; resolution within 30 days (or shorter period mandated by applicable law).
