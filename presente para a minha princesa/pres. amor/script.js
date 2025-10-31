const textElement = document.getElementById('typingText');
const fullText = textElement.textContent;
textElement.textContent = "";
let i = 0;

function typeEffect() {
  if (i < fullText.length) {
    textElement.textContent += fullText.charAt(i);
    i++;
    setTimeout(typeEffect, 40);
  }
}
typeEffect();

function createRisingHearts() {
  const container = document.getElementById('heartsBg');
  setInterval(() => {
    const heart = document.createElement('div');
    heart.classList.add('heart');

    const size = Math.random() * 20 + 10;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.animationDuration = `${6 + Math.random() * 6}s`;

    const colors = ['#ff4d6d', '#ff8fa3', '#ffb3c1', '#ffe5ec', '#ffccd5'];
    heart.style.background = colors[Math.floor(Math.random() * colors.length)];

    container.appendChild(heart);
    setTimeout(() => heart.remove(), 12000);
  }, 300);
}
createRisingHearts();

const loveBtn = document.getElementById('loveBtn');
const hiddenMessage = document.getElementById('hiddenMessage');

loveBtn.addEventListener('click', () => {
  if (hiddenMessage.style.display === 'block') {
    hiddenMessage.style.display = 'none';
    loveBtn.textContent = 'Clique para uma surpresa 💖';
  } else {
    hiddenMessage.style.display = 'block';
    loveBtn.textContent = 'Fechar mensagem ✨';
  }
});

const musicBtn = document.getElementById('musicBtn');

musicBtn.addEventListener('click', () => {
  window.open('https://www.youtube.com/watch?v=LjhCEhWiKXk&t=65s', '_blank');
});

