# Privacy Policy — VAYAN (Open-Source Edition)

**Effective Date:** December 19, 2026  
**Project / Publisher:** Vella Works Studio (Open-Source Maintainers)  
**License:** GNU GPL v3.0 or later (`GPL-3.0-or-later`)  
**Scope:** VAYAN Desktop Application (Windows 10/11) and Source Repository

> **Important Note on Open-Source Operation:** Vella Works Studio does **not** operate any central telemetry, analytics, ad-tracking, or cloud storage servers for VAYAN. When you run VAYAN locally, **you** control your own machine, data, API keys, and optional third-party integrations.

---

## 1. Information Processed Locally on Your Device
Depending on the features you choose to enable, VAYAN stores or processes the following **only on your local disk**:
- **Configuration & Secrets (`.env` / `config.py`):** User-supplied AI API keys, optional Twilio/Telegram credentials, and optional Android LAN IP/PIN. Note: `.env` files are plaintext on your local drive — protect your Windows account with BitLocker / strong login credentials.
- **Conversation Memory (`Memory_Logs/`):** Chat history, session summaries, and optional scheduled call reminders.
- **Audio Cache (`cache/tts_cache/`):** Temporary generated TTS voice clips.
- **Biometric Face Profile (Optional):** Only if you explicitly run `SETUP_FACE.bat` / face registration, VAYAN stores facial landmarks / recognition model files locally in `Memory_Logs/boss_face_profile.json` and `Memory_Logs/boss_face_model.xml`. No biometric template is sent to Vella Works Studio.
- **Security / Snooper Snapshots (Optional):** Disabled by default (`ALLOW_SNAPSHOT_SAVE=false`). If you explicitly enable it and turn on Snooper Guard or Security Monitor, webcam snapshots (`vayan_snooper_alert_*.jpg` / `vayan_security_alert_*.jpg`) are saved to your Desktop.

---

## 2. External Third-Party Services (Direct from Your PC)
VAYAN connects directly to external services **only when you trigger or enable the corresponding feature**. Those providers process data under their own privacy policies:

| Feature | External Endpoint / Service | Data Sent | When Active |
| :--- | :--- | :--- | :--- |
| AI Assistant (BYOK) | Groq (`api.groq.com`), Google Gemini (`generativelanguage.googleapis.com`), OpenAI (`api.openai.com`), Anthropic (`api.anthropic.com`), xAI (`api.x.ai`), DeepSeek (`api.deepseek.com`) | Your prompts, context, and optional images/audio | Only when you configure a key & send a query |
| Voice Output (`edge-tts`) | Microsoft Edge Speech Servers | Text being spoken aloud | When Edge neural voice mode is active (use Windows SAPI5 for offline TTS) |
| Voice Input (`SpeechRecognition`) | Google Web Speech API | Spoken audio snippets for transcription | When you invoke voice input **or** if you explicitly enable `ENABLE_CLOUD_WAKE_WORD=true` (OFF by default) |
| Vision Model Download | Google Cloud Storage (`storage.googleapis.com`) | HTTPS request (IP address) | Only if `face_landmarker.task` / `hand_landmarker.task` is missing locally |
| Public IP / Location Check | `api.ipify.org`, `ipwho.is`, `ipapi.co` (HTTPS only) | Your public IP address | Only when you ask for network info or trigger Security Monitor alert |
| Telegram Remote (Optional) | `api.telegram.org` | Commands, replies, optional screenshots/files/snapshots | Only if you configure `TELEGRAM_BOT_TOKEN` & `TELEGRAM_ALLOWED_USER_ID` |
| Twilio Voice Reminders (Optional) | `api.twilio.com` | Destination phone number & reminder text (spoken by Amazon Polly via Twilio) | Only if you enable `ENABLE_TWILIO_CALLING=true` & add your own Twilio credentials |
| Media Download (`yt-dlp`, Optional) | User-supplied URLs / YouTube | Requested URLs & HTTP headers | Only when you run the downloader |
| Web Search / Generated HTML UI | `api.duckduckgo.com`, Tailwind/jsDelivr/cdnjs CDNs (in generated HTML previews) | Search text / browser IP loading preview CDN | Only when you invoke web search or open generated HTML previews |

---

## 3. Microphone, Camera & Biometric Privacy (Explicit Consent)
- **Standby Wake Listener:** Not installed automatically. During setup you must explicitly opt in. By default, `ENABLE_CLOUD_WAKE_WORD=false`, so only offline acoustic double-clap detection runs in RAM — **zero microphone audio leaves your PC**. Enabling cloud wake word sends speech snippets (>= 0.7s) to Google Web Speech API; you are solely responsible for informing anyone in the room before enabling it.
- **Biometric Notice (India DPDP Act 2023, GDPR Art. 9, Illinois BIPA, Texas CUBI):** Face enrollment is strictly optional, local-only, and never used for training, sale, or advertising. You may revoke consent and permanently delete your biometric template anytime by deleting `Memory_Logs/boss_face_profile.json` and `Memory_Logs/boss_face_model.xml`.
- **Recording Others:** Do not use camera monitoring, Security Monitor, or background microphone features to record bystanders, employees, or household members without required consent under local law.

---

## 4. Legal Compliance Worldwide & India

### India — DPDP Act, 2023 & IT Rules, 2021
- Because Vella Works Studio does not collect, host, or monetize end-user personal data from local desktop installations, **the user running VAYAN** acts as the Data Fiduciary/Controller for personal data processed locally and for third-party APIs configured with their own keys.
- For website inquiries or open-source privacy requests, you may exercise rights to access, correction, erasure, consent withdrawal, and grievance redressal using the contact below.

### EEA / UK (GDPR & UK GDPR) & California (CCPA/CPRA)
- **No Sale or Sharing:** Vella Works Studio does **not** sell or share personal information for cross-context behavioral advertising.
- **International Transfers:** When you supply an API key to a cloud AI/voice provider, requests may be transferred outside your country directly under that provider's terms and safeguards (e.g., SCCs).
- **Your Rights:** Access, rectification, erasure, restriction, objection, portability, and non-discrimination — for local app data, you hold full direct control on your own computer.

### Children's Privacy (DPDP Sec. 9 / COPPA / GDPR-K)
VAYAN is **not intended for children under 13** (or under 18 in India / applicable digital consent age without verifiable parental or legal guardian consent).

---

## 5. Data Retention & How to Delete All Data
All local data remains until you delete it. To completely remove VAYAN data and background hooks:
1. Run `setup\UNINSTALL_VAYAN.bat` (or `Uninstall.exe`) to stop listeners and remove Windows Startup entries, shortcuts, and registry hooks.
2. Delete the VAYAN folder (including `Memory_Logs/`, `cache/`, `.env`, `boss_face_profile.json`, `boss_face_model.xml`).
3. Delete any `vayan_security_alert_*.jpg` / `vayan_snooper_alert_*.jpg` files on your Desktop.
4. Revoke any API keys, Telegram bot tokens, or Twilio tokens directly in those providers' dashboards.

---

## 6. Changes & Contact / Grievance Officer
Material updates to this policy will be noted by updating the Effective Date above.

- **Studio:** Vella Works Studio
- **Grievance Officer / Privacy Contact:** Anmol Tiwari (Founder, VellaWorks)
- **Email:** `anmol7311tiwari@gmail.com`
- **Response Window:** Within 72 hours for acknowledgment and within 30 days for formal grievance resolution (or shorter period mandated by applicable law).
