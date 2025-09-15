// Calculadora simples de bomba d'água

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-bomba");
  const resultado = document.getElementById("resultado");

  form.addEventListener("submit", e => {
    e.preventDefault();

    const altura = parseFloat(document.getElementById("altura").value);
    const vazao  = parseFloat(document.getElementById("vazao").value);

    // Cálculo da potência hidráulica aproximada (kW)
    const potencia = (altura * vazao * 0.098) / 60;
    const pressao  = altura; // m.c.a

    resultado.innerHTML = `
      <h2>Resultados</h2>
      <p>Potência mínima recomendada: <strong>${potencia.toFixed(2)} kW</strong></p>
      <p>Pressão mínima (altura manométrica): <strong>${pressao.toFixed(1)} m.c.a</strong></p>
      <p>Use estes dados para escolher uma bomba que atenda ou supere esses valores.</p>
    `;
    resultado.style.display = "block";
  });
});