// ######################## Elements ########################
const card = document.querySelector('.profile-card');
const cardInner = document.querySelector('.card-inner');
const contactBtn = document.getElementById('contact-btn');
const backBtn = document.getElementById('back-btn');
const flipStatus = document.getElementById('flip-status');

// ######################## Flip by Clicking Anywhere on Card ########################
card.addEventListener('click', (e) => {
  // Ignore clicks on buttons to prevent double flip
  if (e.target === contactBtn || e.target === backBtn) return;

  cardInner.classList.toggle('flipped');

  // Update ARIA live region
  if (cardInner.classList.contains('flipped')) {
    flipStatus.textContent = 'Card flipped to back side';
    backBtn.focus(); // optional focus on back
  } else {
    flipStatus.textContent = 'Card flipped to front side';
    contactBtn.focus(); // optional focus on front
  }
});

// ######################## Flip Using Buttons (optional) ########################
contactBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  cardInner.classList.add("flipped");
  backBtn.focus();
  flipStatus.textContent = "Card flipped to back side";
});

backBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  cardInner.classList.remove("flipped");
  contactBtn.focus();
  flipStatus.textContent = "Card flipped to front side";
});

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

// ######################## Reset Tilt on Mouse Leave ########################
card.addEventListener('mouseleave', () => {
  const flipped = cardInner.classList.contains('flipped') ? 180 : 0;
  cardInner.style.transform = `rotateY(${flipped}deg) rotateX(0deg)`;
});

// ######################## Keyboard Accessibility ########################
card.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    cardInner.classList.toggle('flipped');

    // Update ARIA live region
    if (cardInner.classList.contains('flipped')) {
      flipStatus.textContent = 'Card flipped to back side';
      backBtn.focus();
    } else {
      flipStatus.textContent = 'Card flipped to front side';
      contactBtn.focus();
    }
  }
});
