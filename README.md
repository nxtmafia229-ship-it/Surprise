# A Little Surprise For You ✨

Ek cute, interactive 3D animated surprise website — jo aap WhatsApp ya QR code ke through kisi special person ko bhej sakte ho!

---

## 📁 Project Folder Structure

```text
a-little-surprise/
├── index.html          # Main website structure
├── style.css           # Pastel pink, lavender & glassmorphism design
├── script.js           # 3D envelope, butterflies, VFX, GSAP & easy CONFIG
├── audio.js            # Sound effects + Web Audio API built-in fallback
├── assets/
│   ├── images/         # Optional custom images
│   ├── sounds/         # Optional MP3 sound effects
│   └── music/          # Optional background music (bg-music.mp3)
└── README.md           # Beginner-friendly Hinglish guide
```

---

## 1. Website Kaise Run Karein? (How to Run)

1. Zip file ko extract (unzip) karo.
2. Sabse aasan tareeka: `VS Code` mein folder open karo, **Live Server** extension install karo, aur `index.html` par right-click karke **"Open with Live Server"** dabao.
3. Ya terminal mein folder ke andar jaake run karo:
   ```bash
   npx serve .
   ```
   Phir browser mein `http://localhost:3000` khol lo.

---

## 2. Messages & Colors Kaise Customize Karein?

1. `script.js` file ko Notepad ya VS Code mein kholo.
2. Sabse upar `SURPRISE_CONFIG` section milega.
3. Yahan aap bina kisi coding knowledge ke edit kar sakte ho:
   - `recipientName`: Agar naam add karna ho (jaise `'Ananya'`), warna `''` rehne do.
   - `welcome`: Welcome screen ka title, subtitle aur button text.
   - `letter.message`: Apna personal message.
   - `final`: Final quote aur closing message.

---

## 3. Custom Sound Effects & Music Kaise Add Karein?

Good news: Website mein **built-in Web Audio API sounds & gentle music pehle se kaam karte hain** — toh bina kisi MP3 ke bhi saare 10 sound effects bajenge!

Agar aap apne custom royalty-free MP3 files add karna chahte ho:
- Background music ko `assets/music/bg-music.mp3` naam se save karo.
- Sound effects ko `assets/sounds/` folder mein in naamon se rakho:
  - `intro.mp3`, `pop.mp3`, `click.mp3`, `flap.mp3`, `paper.mp3`, `type.mp3`, `sparkle.mp3`, `whoosh.mp3`, `chime.mp3`, `confetti.mp3`
- Website automatic unhe detect karke play karegi (aur agar koi file missing ho toh built-in sound chalega).

---

## 4. Android Phone Par Kaise Test Karein?

1. Apna computer aur Android phone **same Wi-Fi** par connect karo.
2. Computer par Live Server ya `npx serve .` chalao aur apna local IP address dekho (Windows mein `ipconfig`, Mac/Linux mein `ifconfig`).
3. Phone ke Chrome browser mein `http://<Aapka-IP>:3000` kholo.
4. **"Open Karo ✨"** par tap karte hi sound aur 3D animations phone par test ho jayenge.

---

## 5. Netlify ya Vercel Par Free Publish Kaise Karein?

### Option A: Netlify Drop (Sabse Aasan — 1 Minute!)
1. [https://app.netlify.com/drop](https://app.netlify.com/drop) kholo aur free account banao.
2. Apna poora `a-little-surprise` folder drag-and-drop kar do.
3. 10 second mein aapko ek live link mil jayega (jaise `https://cute-surprise-123.netlify.app`).

### Option B: Vercel
1. [https://vercel.com](https://vercel.com) par login karo.
2. GitHub par folder upload karke **Add New Project** -> **Import** -> **Deploy** dabao.

---

## 6. QR Code Kaise Banayein?

1. Apna published Netlify/Vercel link copy karo.
2. [https://www.qr-code-generator.com](https://www.qr-code-generator.com) ya [https://qr.io](https://qr.io) par jao.
3. Link paste karo aur **Download PNG** par click karo.
4. Ab aap is QR code ko print karke ya WhatsApp/Instagram par bhej sakte ho!

---

## 7. WhatsApp Par Kaise Share Karein?

1. WhatsApp chat kholo aur apna live link paste karo.
2. Saath mein ek cute sa message likh do, jaise:
   > "Heyyy! 👀 Tumhare liye ek chhoti si cheez banayi hai... Sound ON karke open karna ✨👇 [Aapka Link]"
3. Send dabao!
