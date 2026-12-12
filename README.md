# KOMPLEK RIBUT

Game fighting komedi 1 vs 1 (2.5D) berbasis **HTML5 + WebGL**, dibungkus **Kotlin Android (WebView)** siap build lewat **GitHub Actions**.

- **Arena**: `AR_GangKomplek.glb` (satu arena: Gang Komplek) dirender three.js, dengan properti interaktif (pot, jemuran, gerbang, motor, kursi) & kucing lewat.
- **Karakter**: 13 petarung dari studio **UCS** (vektor kartun prosedural) — 10 asli + keluarga **Bocil, Emak, Bapak**. Animasi tarung: `src/ucs_fight_clips.js` (40 klip) dan `src/ucs_family_clips.js` (idle/intro/menang per karakter + animasi tiap skill keluarga), tersinkron frame-data.
- **Aset FX skill keluarga** (`web/assets/fx/*.png` + `fx_manifest.json`, dibuat oleh `tools/make_fx_assets.cjs`): kelereng, telur + splat, sandal bumerang, ayam (lari/jatuh), bulu, motor, uang arisan, 5 balon gibah, PLAK!, sapu, sarung, pakan, shock perut, jejak slide, HAHAHA.
- **Mode**: Versus (CPU / 2 pemain satu layar), Story, Survival, Latihan (dummy, hitbox, frame data), Turnamen.
- **Kontrol sentuh**: joystick + A, B, C1/C2/C3 (jurus khusus, ada cooldown), D (banting), G (jaga), U (ulti). Keyboard & gamepad juga didukung.
- **Audio**: seluruhnya hasil sintesis (`tools/synth_audio.py`): 66 SFX, 8 suara karakter (di-pitch per karakter), 2 musik loop; opsional TTS perangkat.

## Struktur
```
web/        game siap pakai (index.html, game.js, lib/ucs.js, assets/)
src/        sumber ES module (combat.js, data.js, ai.js, arena3d.js, gfx.js, input.js, audio.js, app.js) + UCS
android/    proyek Android (Kotlin, WebView + WebViewAssetLoader, offline)
tools/      build.sh, synth_audio.py, make_ui_assets.cjs, simtest.mjs (uji simulasi 90 duel AI)
.github/workflows/android.yml
```

## Main di browser
```bash
cd web && python3 -m http.server 8000   # buka http://localhost:8000
```
(Harus lewat HTTP, bukan file://, karena memuat GLB & audio.)

## Build ulang dari sumber
```bash
./tools/build.sh      # bundel src → web/game.js (butuh esbuild)
./sync_web.sh         # salin web/ → android/app/src/main/assets/web
node tools/simtest.mjs 3   # uji stabilitas: semua pasangan karakter, AI vs AI
```

## Build APK di GitHub
1. Push repo ini ke GitHub (branch `main`).
2. Tab **Actions → Build Android APK** berjalan otomatis. APK ada di **Artifacts** (`debug` dan `release`).
3. Tag `v1.0.0` → APK terlampir di GitHub Release.
4. APK rilis bertanda tangan (opsional): tambahkan Secrets `KR_KEYSTORE_B64` (base64 keystore), `KR_KEYSTORE_PASSWORD`, `KR_KEY_ALIAS`, `KR_KEY_PASSWORD`.

Workflow memakai `gradle/actions/setup-gradle` (Gradle 8.7), tanpa `gradlew`. Untuk Android Studio: `cd android && gradle wrapper`.

## Kontrol keyboard
P1: WASD · F=A · G=B · H=C · R=D · T=Guard · Y=Ulti — P2: Panah · J=A · K=B · L=C · U=D · I=Guard · O=Ulti.
C+→ = jurus 2, C+↓ = jurus 3 (atau pakai tombol C2/C3 di layar).

## Efek unik tiap jurus (v1.2)
Sistem status: **Bisu** (jurus/ulti terkunci), **Guard Rusak**, **Silau** (jangkauan -30%), **Ditandai** (+25% damage diterima), **Bingung** (kiri-kanan terbalik), **Basah** (meter terkunci & lambat), **Kaki Berat** (tak bisa lompat), **Ciut** (damage -35%).
Setiap jurus punya efek berbeda (lihat Daftar Jurus di game). `node tools/effecttest.mjs` menguji bahwa 52 jurus/ulti semuanya berdampak.
AI kini punya jeda setelah menyerang (Mudah ~2,9 dtk, Normal ~1,5 dtk, Sulit ~1,2 dtk) dan batas rantai kombo.
