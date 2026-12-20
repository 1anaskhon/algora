# ALGORA — Python'ni o'zbek tilida o'rganing

Duolingo uslubidagi PWA: 5 bo'lim, 20 ta mashq, XP, streak, jonlar, qorong'i rejim. Barcha progress LocalStorage'da saqlanadi.

## Mahalliy ishga tushirish
```
python -m http.server 8080
```
Brauzerda `http://localhost:8080` oching (service worker uchun http/https kerak).

## GitHub'ga yuklash
```
git init && git add . && git commit -m "ALGORA"
git branch -M main
git remote add origin https://github.com/<login>/algora.git
git push -u origin main
```
Repo → Settings → Pages → `main` / root: ilova `https://<login>.github.io/algora/` manzilida ishlaydi (telefonda "Ekranga qo'shish" orqali o'rnatiladi).

## APK yasash (Capacitor)
Kerak: Node.js 18+, Android Studio.
```
npm init -y
npm i @capacitor/core @capacitor/cli @capacitor/android
mkdir www && cp index.html style.css app.js lessons.js manifest.json service-worker.js icon.svg www/
npx cap init ALGORA uz.algora.app --web-dir=www
npx cap add android
npx cap sync
npx cap open android
```
Android Studio'da: **Build → Build Bundle(s) / APK(s) → Build APK(s)**. Fayl: `android/app/build/outputs/apk/debug/app-debug.apk`.

Ilova belgisi uchun `icon.svg` dan 1024×1024 PNG oling va `npx @capacitor/assets generate --android` ishlating.

## Darslar qo'shish
`lessons.js` da yangi obyekt qo'shing. Savol turlari: `mc` (variantlar), `fill` (bloklar), `fix` (kodni tuzatish).
