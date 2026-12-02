/* ============================================================
   PERSONALISASI CEPAT
   Ubah nilai di bawah ini bila ingin mengganti nama/ucapan.
   Isi surat dapat diedit langsung pada bagian #letterContent di index.html.
   ============================================================ */
const PERSONALIZATION = {
  recipient: 'Rani',
  greeting: 'Barakallah Fii Umrik'
};

const introScreen = document.getElementById('introScreen');
const openPageButton = document.getElementById('openPageButton');
const musicButton = document.getElementById('musicButton');
const musicLabel = document.getElementById('musicLabel');
const backgroundMusic = document.getElementById('backgroundMusic');
const letterButton = document.getElementById('letterButton');
const letterContent = document.getElementById('letterContent');
const surpriseButton = document.getElementById('surpriseButton');
const surpriseMessage = document.getElementById('surpriseMessage');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const confettiCanvas = document.getElementById('confettiCanvas');

// Buka halaman utama.
openPageButton.addEventListener('click', () => {
  introScreen.classList.add('is-hidden');
  document.body.classList.remove('locked');
  document.getElementById('home').setAttribute('tabindex', '-1');
  document.getElementById('home').focus({ preventScroll: true });
});

// Musik hanya akan berfungsi setelah file assets/musik.mp3 ditambahkan.
musicButton.addEventListener('click', async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
      musicButton.classList.add('is-playing');
      musicButton.setAttribute('aria-pressed', 'true');
      musicButton.setAttribute('aria-label', 'Jeda musik latar');
      musicLabel.textContent = 'Jeda musik';
    } catch (error) {
      musicLabel.textContent = 'Tambahkan musik.mp3';
      musicButton.setAttribute('aria-label', 'Tambahkan file musik terlebih dahulu');
      window.setTimeout(() => {
        if (backgroundMusic.paused) musicLabel.textContent = 'Putar musik';
      }, 2800);
    }
  } else {
    backgroundMusic.pause();
    musicButton.classList.remove('is-playing');
    musicButton.setAttribute('aria-pressed', 'false');
    musicButton.setAttribute('aria-label', 'Putar musik latar');
    musicLabel.textContent = 'Putar musik';
  }
});

// Buka/tutup surat digital.
letterButton.addEventListener('click', () => {
  const isOpening = letterContent.hidden;
  letterContent.hidden = !isOpening;
  letterButton.setAttribute('aria-expanded', String(isOpening));
  letterButton.innerHTML = isOpening
    ? 'Tutup suratnya <span aria-hidden="true">↗</span>'
    : 'Buka suratnya <span aria-hidden="true">↗</span>';
  if (isOpening) {
    window.setTimeout(() => letterContent.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
  }
});

// Lightbox untuk memperbesar foto kenangan.
document.querySelectorAll('.memory-card').forEach((card) => {
  card.addEventListener('click', () => {
    const image = card.dataset.image;
    const caption = card.dataset.caption || 'Sebuah kenangan.';
    lightboxImage.src = image;
    lightboxCaption.textContent = caption;
    lightbox.hidden = false;
    document.body.classList.add('locked');
    lightboxClose.focus();
  });
});

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = '';
  document.body.classList.remove('locked');
}
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
});

// Efek konfeti ringan dengan Canvas, tanpa library tambahan.
const context = confettiCanvas.getContext('2d');
let confettiPieces = [];
let animationFrame = null;

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  confettiCanvas.width = window.innerWidth * pixelRatio;
  confettiCanvas.height = window.innerHeight * pixelRatio;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function drawConfetti() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  confettiPieces.forEach((piece) => {
    piece.x += piece.vx;
    piece.y += piece.vy;
    piece.rotation += piece.spin;
    piece.vy += 0.035;
    context.save();
    context.translate(piece.x, piece.y);
    context.rotate(piece.rotation);
    context.fillStyle = piece.color;
    context.globalAlpha = piece.opacity;
    context.fillRect(-piece.size / 2, -piece.size / 3, piece.size, piece.size * 0.66);
    context.restore();
  });
  confettiPieces = confettiPieces.filter((piece) => piece.y < window.innerHeight + 25 && piece.opacity > 0.08);
  confettiPieces.forEach((piece) => { piece.opacity *= 0.996; });
  if (confettiPieces.length) {
    animationFrame = window.requestAnimationFrame(drawConfetti);
  } else {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    animationFrame = null;
  }
}

function launchConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (animationFrame) window.cancelAnimationFrame(animationFrame);
  const colors = ['#c49d64', '#d8aaa0', '#aeb99f', '#f2e6cb', '#6f8674'];
  confettiPieces = Array.from({ length: 145 }, () => ({
    x: window.innerWidth * (0.15 + Math.random() * 0.7),
    y: -20 - Math.random() * window.innerHeight * 0.25,
    vx: (Math.random() - 0.5) * 4.4,
    vy: 1.4 + Math.random() * 3.4,
    size: 4 + Math.random() * 7,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.12,
    color: colors[Math.floor(Math.random() * colors.length)],
    opacity: 0.75 + Math.random() * 0.25
  }));
  drawConfetti();
}

surpriseButton.addEventListener('click', () => {
  surpriseMessage.hidden = false;
  surpriseButton.textContent = 'Doa terbaik untukmu ✦';
  surpriseButton.disabled = true;
  surpriseButton.style.opacity = '0.72';
  launchConfetti();
  window.setTimeout(() => surpriseMessage.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
});

// Terapkan nama dari konfigurasi ke elemen yang memang ditandai.
document.querySelectorAll('[data-recipient]').forEach((element) => {
  element.textContent = PERSONALIZATION.recipient;
});
