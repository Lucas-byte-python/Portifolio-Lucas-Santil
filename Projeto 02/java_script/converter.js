window.addEventListener("DOMContentLoaded", () => {
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  const input = document.getElementById("value1");
  const output = document.getElementById("value2");
  const button = document.getElementById("convert");

  if (!from || !to || !input || !output || !button) return;

  function convertTemperature() {
    const value = Number(input.value);
    if (input.value.trim() === "" || !Number.isFinite(value)) {
      alert("Digite uma temperatura válida.");
      input.focus();
      return;
    }
    if (!from.value || !to.value) {
      alert("Escolha as duas escalas.");
      return;
    }

    const toCelsius = {
      celsius: value,
      kelvin: value - 273.15,
      fahrenheit: (value - 32) * 5 / 9
    };
    const celsius = toCelsius[from.value];
    const result = {
      "°c": celsius,
      k: celsius + 273.15,
      "°F": celsius * 9 / 5 + 32
    }[to.value];

    output.value = Number.isFinite(result) ? result.toFixed(2) + " " + to.value : "";
  }

  button.addEventListener("click", convertTemperature);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter") convertTemperature();
  });
});