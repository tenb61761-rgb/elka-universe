const music = document.getElementById('music');
const enterButton = document.getElementById('enterButton');
const musicNote = document.getElementById('musicNote');
const screens = [...document.querySelectorAll('.screen')];
let started = false;

function showScreen(id) {
  screens.forEach(screen => {
    const active = screen.id === id;
    screen.classList.toggle('active', active);
    screen.setAttribute('aria-hidden', String(!active));
  });
}

enterButton.addEventListener('click', async () => {
  showScreen('story');
  if (!started) {
    try {
      await music.play();
      started = true;
      musicNote.classList.add('visible');
    } catch (error) {
      // Некоторые браузеры могут заблокировать звук; повторное нажатие не требуется,
      // так как воспроизведение уже инициировано жестом пользователя.
      musicNote.classList.add('visible');
      musicNote.querySelector('span').textContent = 'звук не удалось запустить';
    }
  }
});

document.querySelectorAll('[data-next]').forEach(button => {
  button.addEventListener('click', () => showScreen(button.dataset.next));
});

document.getElementById('restart').addEventListener('click', () => showScreen('intro'));

const glow = document.getElementById('cursorGlow');
window.addEventListener('pointermove', event => {
  glow.style.left = event.clientX + 'px';
  glow.style.top = event.clientY + 'px';
});
