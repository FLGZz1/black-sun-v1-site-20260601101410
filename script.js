const menuBtn = document.querySelector('.menu-btn');
const mainNav = document.getElementById('mainNav');

if (menuBtn && mainNav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const href = anchor.getAttribute('href');
    if (!href) return;
    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    mainNav?.classList.remove('open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  });
});

const revealItems = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const stage = document.getElementById('printerStage');
const printerImage = document.getElementById('printerImage');
const mediaNote = document.getElementById('mediaNote');

if (stage && printerImage) {
  const applyImageFallback = () => {
    if (printerImage.dataset.fallbackApplied === '1') return;
    printerImage.dataset.fallbackApplied = '1';
    printerImage.src = 'logo-black-star.jpeg';
    if (mediaNote) {
      mediaNote.textContent = 'blacksun.png não foi encontrada. Fallback automático para logo-black-star.jpeg.';
      mediaNote.classList.add('warning');
    }
  };

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;
    const rotateX = (0.5 - y) * 10;
    printerImage.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  });

  stage.addEventListener('pointerleave', () => {
    printerImage.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
  });

  printerImage.addEventListener('load', () => {
    if (printerImage.currentSrc.toLowerCase().includes('blacksun.png')) {
      if (mediaNote) {
        mediaNote.textContent = 'Imagem carregada a partir de blacksun.png';
        mediaNote.classList.remove('warning');
      }
    }
  });

  printerImage.addEventListener('error', applyImageFallback);

  if (printerImage.complete && printerImage.naturalWidth === 0) {
    applyImageFallback();
  }
}

const ctaForm = document.getElementById('ctaForm');
const feedback = document.getElementById('formFeedback');

if (ctaForm && feedback) {
  ctaForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(ctaForm);
    const nome = String(formData.get('nome') || '').trim();
    const email = String(formData.get('email') || '').trim();

    if (!nome || !email || !email.includes('@')) {
      feedback.textContent = 'Preencha nome e e-mail válido para continuar.';
      feedback.classList.add('warning');
      return;
    }

    feedback.textContent = `Obrigado, ${nome}! Em breve enviaremos detalhes da Black Sun V1 para ${email}.`;
    feedback.classList.remove('warning');
    ctaForm.reset();
  });
}

const yearNode = document.getElementById('year');
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}
