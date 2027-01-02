// Expande e recolhe os cartões de perguntas frequentes.
document.addEventListener("DOMContentLoaded", () => {
  const cards = [
    { button: "read_button", card: ".card" },
    { button: "read_button-2", card: ".card-2" },
    { button: "read_button-3", card: ".card-3" }
  ];

  cards.forEach(({ button: buttonId, card: cardSelector }) => {
    const button = document.getElementById(buttonId);
    const card = document.querySelector(cardSelector);

    // Algumas páginas não possuem todos os cartões; ignora os que não existem.
    if (!button || !card) return;

    button.addEventListener("click", () => {
      const expanded = card.classList.toggle("active");
      button.setAttribute("aria-expanded", String(expanded));
      button.textContent = expanded ? "−" : "+";
    });
  });
});
