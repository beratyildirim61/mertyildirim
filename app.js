const slides = Array.from(document.querySelectorAll('.slide'));
const dotsContainer = document.getElementById('dots');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const fsBtn = document.getElementById('fsBtn');
const slideCounter = document.getElementById('slideCounter');
const progressFill = document.getElementById('progressFill');
const demoVideo = document.getElementById('demoVideo');
const unmuteBtn = document.getElementById('unmuteBtn');

let current = 0;

slides.forEach((_, idx) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'dot' + (idx === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `${idx + 1}. slayta git`);
  dot.addEventListener('click', () => goTo(idx));
  dotsContainer.appendChild(dot);
});

const dots = Array.from(dotsContainer.querySelectorAll('.dot'));

function handleVideoForSlide(index) {
  const isVideoSlide = slides[index].dataset.slide === '4';
  if (isVideoSlide) {
    demoVideo.currentTime = 0;
    demoVideo.muted = false;
    unmuteBtn.classList.add('hidden');
    const playPromise = demoVideo.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Tarayıcı sesli otomatik oynatmayı engellerse sessiz başlatıp ses açma butonu göster
        demoVideo.muted = true;
        unmuteBtn.classList.remove('hidden');
        demoVideo.play().catch(() => {});
      });
    }
  } else {
    demoVideo.pause();
    unmuteBtn.classList.add('hidden');
  }
}

function goTo(index) {
  if (index < 0 || index >= slides.length) return;
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');

  current = index;

  slides[current].classList.add('active');
  dots[current].classList.add('active');

  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === slides.length - 1;
  slideCounter.textContent = `${current + 1} / ${slides.length}`;
  progressFill.style.width = `${((current + 1) / slides.length) * 100}%`;

  handleVideoForSlide(current);
}

prevBtn.addEventListener('click', () => goTo(current - 1));
nextBtn.addEventListener('click', () => goTo(current + 1));
startBtn.addEventListener('click', () => goTo(1));
restartBtn.addEventListener('click', () => goTo(0));

unmuteBtn.addEventListener('click', () => {
  demoVideo.muted = false;
  unmuteBtn.classList.add('hidden');
  demoVideo.play().catch(() => {});
});

fsBtn.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'PageDown') {
    goTo(current + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    goTo(current - 1);
  } else if (e.key.toLowerCase() === 'f') {
    fsBtn.click();
  }
});

goTo(0);
