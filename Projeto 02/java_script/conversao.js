function converter() {
  const input = document.getElementById("input");
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  const output = document.getElementById("result");

  if (!input || !from || !to || !output) return;
  const value = Number(input.value);
  if (input.value.trim() === "" || !Number.isFinite(value)) {
    alert("Digite um valor válido para converter.");
    input.focus();
    return;
  }

  // Fatores de conversão para metros.
  const factors = {
    mm: 0.001,
    cm: 0.01,
    dm: 0.1,
    m: 1,
    dam: 10,
    hm: 100,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    mi: 1609.344
  };

  if (!(from.value in factors) || !(to.value in factors)) {
    alert("Selecione as unidades de origem e destino.");
    return;
  }

  const result = value * factors[from.value] / factors[to.value];
  output.value = Number(result.toPrecision(10)).toString();
}