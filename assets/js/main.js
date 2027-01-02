document.getElementById('year').textContent = new Date().getFullYear();
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    menuToggle.textContent = isOpen ? '✕' : '☰';
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    menuToggle.textContent = '☰';
  }));
  const progressBar = document.getElementById('progressBar');
  window.addEventListener('scroll', () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = (scrollable > 0 ? window.scrollY / scrollable * 100 : 0) + '%';
  }, { passive: true });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));


// Contact form: prepares an email in the visitor's configured mail application.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    // Add Lucas's destination email here to activate direct email composition.
    const recipient = 'SEU_EMAIL_AQUI';
    const feedback = document.getElementById('contactFeedback');
    if (recipient === 'SEU_EMAIL_AQUI') {
      feedback.textContent = 'O formulário está pronto. Para ativar o envio, falta configurar o endereço de e-mail que receberá as mensagens.';
      return;
    }

    const data = new FormData(contactForm);
    const subject = encodeURIComponent(data.get('subject'));
    const body = encodeURIComponent(
      'Nome: ' + data.get('name') + '\\n' +
      'E-mail para resposta: ' + data.get('email') + '\\n\\n' +
      data.get('message')
    );
    window.location.href = 'mailto:' + recipient + '?subject=' + subject + '&body=' + body;
    feedback.textContent = 'Seu aplicativo de e-mail foi aberto com a mensagem preenchida. Revise e envie.';
  });
}


// Floating section navigation: highlight the section currently in view.
const sectionDock = document.getElementById('sectionDock');
if (sectionDock) {
  const dockLinks = [...sectionDock.querySelectorAll('.section-dock-link')];
  const dockSections = dockLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const activateDockLink = (id) => {
    dockLinks.forEach(link => {
      const active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };

  let dockScrollFrame = null;
  dockLinks.forEach(link => link.addEventListener('click', (event) => {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    activateDockLink(id);

    // Animate the page position directly, independent of browser reduced-motion settings.
    if (dockScrollFrame !== null) cancelAnimationFrame(dockScrollFrame);
    const startY = window.scrollY;
    const targetY = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 90);
    const distance = targetY - startY;
    const duration = Math.min(1500, Math.max(650, Math.abs(distance) * 0.55));
    const startTime = performance.now();
    const easeInOutCubic = progress => progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;

    const animateScroll = now => {
      const progress = Math.min(1, (now - startTime) / duration);
      window.scrollTo(0, startY + distance * easeInOutCubic(progress));
      if (progress < 1) {
        dockScrollFrame = requestAnimationFrame(animateScroll);
      } else {
        dockScrollFrame = null;
        window.scrollTo(0, targetY);
      }
    };
    dockScrollFrame = requestAnimationFrame(animateScroll);

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, '', '#' + id);
    }
  }));

  if ('IntersectionObserver' in window) {
    const dockObserver = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) activateDockLink(visible.target.id);
    }, {rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6]});
    dockSections.forEach(section => dockObserver.observe(section));
  }
}


// Share menu interactions (desktop hover and mobile tap).
const socialDock = document.getElementById('socialDock');
const socialDockToggle = document.getElementById('socialDockToggle');
if (socialDock && socialDockToggle) {
  socialDockToggle.addEventListener('click', () => {
    const isOpen = socialDock.classList.toggle('is-open');
    socialDockToggle.setAttribute('aria-expanded', String(isOpen));
    socialDockToggle.setAttribute('aria-label', isOpen ? 'Fechar menu de redes sociais' : 'Abrir menu de redes sociais');
  });
  document.addEventListener('click', event => {
    if (!socialDock.contains(event.target)) {
      socialDock.classList.remove('is-open');
      socialDockToggle.setAttribute('aria-expanded', 'false');
      socialDockToggle.setAttribute('aria-label', 'Abrir menu de redes sociais');
    }
  });
  socialDock.querySelectorAll('.social-tile').forEach(link => link.addEventListener('click', () => {
    socialDock.classList.remove('is-open');
    socialDockToggle.setAttribute('aria-expanded', 'false');
    socialDockToggle.setAttribute('aria-label', 'Abrir menu de redes sociais');
  }));
}


// Theme switcher: keeps the visitor's choice between page visits.
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('lucas-portfolio-theme');
const applyTheme = (theme) => {
  document.body.dataset.theme = theme;
  if (themeToggle) {
    const isLight = theme === 'light';
    themeToggle.innerHTML = isLight
      ? '<span aria-hidden="true">◐</span><span class="theme-label">Dark</span>'
      : '<span aria-hidden="true">☼</span><span class="theme-label">Claro</span>';
    themeToggle.setAttribute('aria-label', isLight ? 'Ativar tema escuro' : 'Ativar tema claro');
    themeToggle.setAttribute('title', isLight ? 'Mudar para tema escuro' : 'Mudar para tema claro');
  }
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute('content', theme === 'light' ? '#d5d7da' : '#101114');
};
applyTheme(savedTheme === 'light' ? 'light' : 'dark');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.dataset.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('lucas-portfolio-theme', nextTheme);
    applyTheme(nextTheme);
  });
}
