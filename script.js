let textContent = document.getElementById('text-content');

let charCounter = document.getElementById('char-counter');

const updateCounter = () => {
  let count = textContent.value.length;

  if (count > 150) {
    textContent.value = textContent.value.slice(0, 150);
    count = 150;
  }

  charCounter.textContent = `Characters: ${count} / 150 (max) `;

  charCounter.classList.remove('normal', 'warning', 'limit');

  if (count >= 0 && count <= 50) {
    charCounter.classList.add('normal');
  } else if (count > 50 && count <= 100) {
    charCounter.classList.add('warning');
  } else {
    charCounter.classList.add('limit');
  }
};

textContent.addEventListener('input', updateCounter);

updateCounter();
