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


// Floating social menu: hover on desktop and tap/click on touch devices.
const socialDock = document.getElementById('socialDock');
const socialDockToggle = document.getElementById('socialDockToggle');
if (socialDock && socialDockToggle) {
  socialDockToggle.addEventListener('click', () => {
    const isOpen = socialDock.classList.toggle('is-open');
    socialDockToggle.setAttribute('aria-expanded', String(isOpen));
    socialDockToggle.setAttribute('aria-label', isOpen ? 'Fechar menu de redes sociais' : 'Abrir menu de redes sociais');
  });

  document.addEventListener('click', (event) => {
    if (!socialDock.contains(event.target)) {
      socialDock.classList.remove('is-open');
      socialDockToggle.setAttribute('aria-expanded', 'false');
      socialDockToggle.setAttribute('aria-label', 'Abrir menu de redes sociais');
    }
  });

  socialDock.querySelectorAll('.social-tile').forEach(link => {
    link.addEventListener('click', () => {
      socialDock.classList.remove('is-open');
      socialDockToggle.setAttribute('aria-expanded', 'false');
      socialDockToggle.setAttribute('aria-label', 'Abrir menu de redes sociais');
    });
  });
}
