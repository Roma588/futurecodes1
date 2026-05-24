const buttons = document.querySelectorAll('[data-mode]');
const currentModeEl = document.getElementById('current-mode');
const modeColors = {
  forest: 'Ліс',
  rain: 'Дощ',
  snow: 'Сніг',
};

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const mode = button.dataset.mode;
    currentModeEl.textContent = modeColors[mode] || 'Ліс';
    document.body.dataset.mode = mode;
  });
});

if (!currentModeEl.textContent) {
  currentModeEl.textContent = 'Ліс';
}
