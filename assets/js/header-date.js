(function () {
  function renderHeaderDate() {
    const output = document.getElementById('headerDate');
    if (!output) return;

    try {
      const now = new Date();
      const date = new Intl.DateTimeFormat('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        timeZone: 'America/Fortaleza'
      }).format(now);

      output.textContent = date;
      output.setAttribute('datetime', now.toISOString());
    } catch (error) {
      output.textContent = new Date().toLocaleDateString('pt-BR');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderHeaderDate, { once: true });
  } else {
    renderHeaderDate();
  }

  window.setInterval(renderHeaderDate, 60000);
})();