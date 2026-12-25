// Intro com a mesma cadência de progresso da tela original da ASTRO.
  document.body.classList.add('intro-active');
  const introScreen = document.getElementById('introScreen');
  const introStatus = document.getElementById('introStatus');
  const introPercent = document.getElementById('introPercent');
  const introFill = document.getElementById('introFill');
  const introProgress = document.getElementById('introProgress');

  const introStages = [
    { pct: 20, msg: 'Preparando sua experiência...' },
    { pct: 48, msg: 'Carregando projetos e experiências...' },
    { pct: 76, msg: 'Organizando conteúdo do portfólio...' },
    { pct: 95, msg: 'Conferindo as informações...' },
    { pct: 100, msg: 'Preparando seu portfólio...' }
  ];

  function updateIntroProgress(percent, message) {
    const value = Math.min(100, Math.max(0, percent));
    introFill.style.width = value + '%';
    introPercent.textContent = Math.round(value) + '%';
    introProgress.setAttribute('aria-valuenow', String(Math.round(value)));
    if (message) introStatus.textContent = message;
  }

  window.addEventListener('DOMContentLoaded', () => {
    let currentProgress = 0;
    let stageIndex = 0;
    updateIntroProgress(0, 'Iniciando portfólio...');

    const interval = window.setInterval(() => {
      // Mesmo ritmo da ASTRO: pequenos avanços variáveis a cada 130ms.
      currentProgress += Math.floor(Math.random() * 6) + 2;

      if (stageIndex < introStages.length && currentProgress >= introStages[stageIndex].pct) {
        updateIntroProgress(introStages[stageIndex].pct, introStages[stageIndex].msg);
        stageIndex++;
      } else if (currentProgress < 100) {
        updateIntroProgress(currentProgress);
      }

      if (currentProgress >= 100) {
        updateIntroProgress(100, 'Tudo pronto! Bem-vindo ao portfólio.');
        window.clearInterval(interval);

        window.setTimeout(() => {
          introScreen.classList.add('is-leaving');
          document.body.classList.remove('intro-active');
          window.setTimeout(() => introScreen.remove(), 500);
        }, 300);
      }
    }, 130);
  });
