const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const form = document.getElementById('interestForm');
const message = document.getElementById('formMessage');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const interest = document.getElementById('interest');
  const consent = document.getElementById('consent');

  message.classList.remove('error');
  if (name.value.trim().length < 2) {
    message.textContent = 'Digite seu nome (pelo menos 2 caracteres).';
    message.classList.add('error'); name.focus(); return;
  }
  if (!email.validity.valid || !email.value.trim()) {
    message.textContent = 'Informe um e-mail válido para continuar.';
    message.classList.add('error'); email.focus(); return;
  }
  if (!interest.value) {
    message.textContent = 'Selecione como prefere seu café.';
    message.classList.add('error'); interest.focus(); return;
  }
  if (!consent.checked) {
    message.textContent = 'Marque a autorização para receber novidades.';
    message.classList.add('error'); consent.focus(); return;
  }

  message.textContent = `Tudo certo, ${name.value.trim()}! Seu interesse foi registrado nesta demonstração.`;
  form.reset();
});

const toast = document.getElementById('toast');
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', () => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target && anchor.classList.contains('nav-cta')) {
      toast.textContent = 'Vamos conhecer o café Aurora!';
      toast.classList.add('show');
      window.setTimeout(() => toast.classList.remove('show'), 2400);
    }
  });
});

// Animação de entrada suave conforme as seções entram na tela.
const revealItems = document.querySelectorAll('.intro-grid, .origin-photo, .sensory-grid, .features-grid article, .offer-card, .signup-copy, .interest-form');
if ('IntersectionObserver' in window) {
  revealItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(18px)';
    item.style.transition = 'opacity .7s ease, transform .7s ease';
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
}
