# VellaWorks Website — GitHub Pages Ready

Official website for **VellaWorks Studio** (`https://vellaworks.github.io/VELLAWORKS/`).

## Live Launch Checklist (3 Simple Steps)
1. **Upload Installers to GitHub Releases (required — EXEs are >100 MB):**
   - Open https://github.com/VellaWorks/VELLAWORKS/releases/new
   - Create tag `v1.0.0` (title: `VellaWorks Releases v1.0.0`)
   - Drag & drop `downloads/VAYAN_Setup.exe` (322.1 MB) and `downloads/TEXTIFY_Setup.exe` (186.4 MB)
   - Click **Publish release** — both download buttons on `vayan.html` and `textify.html` go live immediately via `/releases/latest/download/...`!
2. **Push Website & Enable GitHub Pages:**
   - Commit & push via **GitHub Desktop** (`.gitignore` safely skips `downloads/*.exe` so push never fails).
   - Open repo **Settings -> Pages -> Build and deployment -> Deploy from a branch -> `main` / `/ (root)` -> Save**.
3. **Before Public Announcement:**
   - Upload both `.exe` files once to https://www.virustotal.com/gui/home/upload so the SHA-256 links show live clean reports.

## TEXTIFY Sign-In Status
- **Email Verification Login:** LIVE on Supabase (`kkuxxsaexrfqcbgncirl.supabase.co`).
- **GitHub OAuth Login:** LIVE on Supabase (`github_enabled: True`).
