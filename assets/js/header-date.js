(function () {
  const output = document.getElementById('headerDate');
  if (!output) return;

  const formatter = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Fortaleza'
  });

  function updateDate() {
    const now = new Date();
    output.textContent = formatter.format(now);
    output.dateTime = new Intl.DateTimeFormat('en-CA', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'America/Fortaleza'
    }).format(now);
  }

  updateDate();
  window.setInterval(updateDate, 60 * 1000);
})();
