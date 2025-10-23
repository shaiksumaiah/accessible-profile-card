# 🚀 Accessible Interactive Profile Card with Voice Narration 🔊

A fully accessible, interactive profile card built with **HTML**, **CSS**, and **JavaScript** —  
Now enhanced with **speech synthesis**, allowing your card to **speak profile information aloud!** 🎤💬

Flip the card, tilt it, hear it talk — all while maintaining **keyboard and screen-reader accessibility** ♿✨

---

## ✨ Features

✅ **Interactive Flip** — Click anywhere on the card or press Enter/Space to flip 180°  
✅ **3D Tilt Effect** — Card tilts dynamically with mouse movement  
✅ **Keyboard Accessible** — Full Tab + Enter/Space support  
✅ **Screen Reader Friendly** — ARIA labels, live region announcements, and alt text for images  
✅ **Focus Management** — Focus shifts correctly when card flips  
✅ **Responsive Design** — Works smoothly on mobile & desktop  
✅ **Voice Narration (New!)** — A 🔊 *Speak Button* reads your profile info aloud  
✅ **Smooth Animations** — Subtle transitions and shadows for a modern look  

---

## 🛠️ Technologies

- 🧱 **HTML5** – Semantic, accessible markup  
- 🎨 **CSS3** – Flexbox, 3D transforms, transitions  
- ⚙️ **JavaScript (ES6)** – Flip animation, tilt, ARIA live updates, and speech synthesis  

---

## 🎯 How to Use

### 1️⃣ Clone the project
```bash
git clone https://github.com/shaiksumaiah/accessible-profile-card.git
2️⃣ Open the project
Open index.html directly in your browser
or

Run it with VS Code Live Server 🌐

3️⃣ Try interactions
🔄 Click card → Flips to back side
🔄 Click again → Flips to front
⌨️ Keyboard → Tab + Enter/Space to flip
👀 Hover → Card tilts dynamically
🗣️ Click “Speak” → Card reads your name, role, and bio aloud

📂 Project Structure
bash
Copy code
accessible-profile-card/
│
├── index.html       # Main HTML file
├── style.css        # Styling for the profile card
├── script.js        # Flip, tilt, accessibility & voice logic
└── README.md        # Project documentation
🗣️ Speak Button Logic (New Feature)
Added in script.js:

js
Copy code
// ######################## Speak Button ########################
const speakBtn = document.getElementById('speak-btn');

speakBtn.addEventListener('click', () => {
  const utterance = new SpeechSynthesisUtterance(
    "Hello, I'm Shaik Sumaiah, a Frontend Developer. Passionate about creating accessible and user-friendly web apps."
  );
  utterance.pitch = 1;
  utterance.rate = 1;
  utterance.volume = 1;
  speechSynthesis.speak(utterance);
});
🧩 This uses the Web Speech API to make your profile card talk aloud using the device’s built-in voice engine.
Works in most modern browsers (Chrome, Edge, Safari). 🎙️

📝 Customization
🌄 Change the profile image URL in index.html
✏️ Edit name, role, bio, email, and phone text
🎛 Adjust tilt rotation in script.js
🔉 Change the spoken text inside the SpeechSynthesisUtterance()

🏆 Accessibility Highlights
✅ Alt text for profile image
✅ ARIA labels & live regions for flip status
✅ Focus management for keyboard users
✅ Screen reader instructions with .sr-only
✅ Speech feedback for inclusive design

💡 Optional Enhancements
✨ Add social media icons (GitHub, LinkedIn, etc.)
🎨 Include animated badges or emojis
🪄 Create multiple cards in a grid layout
🎤 Add more speech variations or language support

💻 Live Demo
🌐 GitHub Pages Link:
👉 https://shaiksumaiah.github.io/accessible-profile-card/

Test it in your browser —
🎧 Flip, tilt, and let it speak!

⚡ License
This project is open-source under the MIT License.
You can freely use, modify, and share it with attribution.

👩‍💻 Author
Shaik Sumaiah
Frontend Developer | Accessibility Advocate ♿💫
📧 shaiksumaiahaahil@gmail.com

🌟 Support the Project
If you love this project, please give it a ⭐ on GitHub —
Your support inspires more fun, accessible, and creative projects! 🚀💖

🎉 Fun Ending
🪩 Flip it.
🎧 Hear it.
🌈 Feel it.
🚀 Accessible Design that Speaks! 💬

