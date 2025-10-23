// ######################## Element Selection ########################
const card = document.querySelector('.profile-card');
const cardInner = document.querySelector('.card-inner');
const contactBtn = document.getElementById('contact-btn');
const backBtn = document.getElementById('back-btn');
const speakBtn = document.getElementById('speak-btn');
const flipStatus = document.getElementById('flip-status');

// ######################## Flip by Clicking Card ########################
card.addEventListener('click', (e) => {
  if (e.target === contactBtn || e.target === backBtn || e.target === speakBtn) return;
  toggleFlip();
});

// ######################## Flip Using Buttons ########################
contactBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  cardInner.classList.add("flipped");
  flipStatus.textContent = "Card flipped to back side";
  backBtn.focus();
});

backBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  cardInner.classList.remove("flipped");
  flipStatus.textContent = "Card flipped to front side";
  contactBtn.focus();
});

// ######################## Keyboard Accessibility ########################
card.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleFlip();
  }
});

// ######################## Flip Toggle Function ########################
function toggleFlip() {
  cardInner.classList.toggle('flipped');
  if (cardInner.classList.contains('flipped')) {
    flipStatus.textContent = 'Card flipped to back side';
    backBtn.focus();
  } else {
    flipStatus.textContent = 'Card flipped to front side';
    contactBtn.focus();
  }
}

// ######################## 3D Tilt on Mouse Move ########################
card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = ((y - centerY) / centerY) * 10;
  const rotateY = ((centerX - x) / centerX) * 10;

  const flipped = cardInner.classList.contains('flipped') ? 180 : 0;
  cardInner.style.transform = `rotateY(${flipped + rotateY}deg) rotateX(${rotateX}deg)`;
});

card.addEventListener('mouseleave', () => {
  const flipped = cardInner.classList.contains('flipped') ? 180 : 0;
  cardInner.style.transform = `rotateY(${flipped}deg) rotateX(0deg)`;
});

// ######################## Speak Button Feature ########################
// When clicked, it will read aloud the profile info
speakBtn.addEventListener("click", (e) => {
  e.stopPropagation(); // Prevent flipping when clicking button

  // Get profile details
  const name = document.getElementById("profile-name").textContent;
  const role = document.querySelector(".role").textContent;
  const bio = document.querySelector(".bio").textContent;

  // Combine into readable message
  const message = `Profile of ${name}. Role: ${role}. Bio: ${bio}.`;

  // Use Web Speech API to speak
  const utterance = new SpeechSynthesisUtterance(message);
  utterance.rate = 1;     // speed
  utterance.pitch = 1;    // tone
  utterance.lang = "en-IN"; // accent (Indian English)

  // Speak the message
  window.speechSynthesis.cancel(); // Stop any current speech
  window.speechSynthesis.speak(utterance);

  flipStatus.textContent = "Speaking profile information";
});
