// Mobile nav toggle
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mainNav = document.getElementById('mainNav');

if (hamburgerBtn && mainNav) {
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Category rail arrow scroll
const rail = document.getElementById('categoryRail');
const railLeft = document.querySelector('.rail-arrow-left');
const railRight = document.querySelector('.rail-arrow-right');
if (rail && railLeft && railRight) {
  railLeft.addEventListener('click', () => rail.scrollBy({ left: -260, behavior: 'smooth' }));
  railRight.addEventListener('click', () => rail.scrollBy({ left: 260, behavior: 'smooth' }));
}

// Hero dots (visual only — single static hero image supplied)
const dots = document.querySelectorAll('.hero-dots .dot');
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    dots.forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
  });
});

// Scroll to top button
const scrollTopBtn = document.getElementById('scrollTopBtn');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Mock chat launcher — inert placeholder until BotBonnie WebChat is approved (Phase 2)
const chatMock = document.getElementById('chatMock');
if (chatMock) {
  chatMock.addEventListener('click', () => {
    console.log('Chat placeholder — BotBonnie WebChat not yet integrated.');
  });
}
