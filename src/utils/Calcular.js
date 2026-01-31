export function Calcular(valor1, valor2) {
  const alcool = parseFloat(valor1.replace(',', '.'));
  const gasolina = parseFloat(valor2.replace(',', '.'));

  let msg = "";

  if (isNaN(alcool) || isNaN(gasolina)) {
    msg = "⚠️ Valores inválidos";
  } else if (alcool <= gasolina * 0.7) {
    msg = "⛽ Melhor utilizar o álcool";
  } else {
    msg = "🚗 Melhor utilizar a gasolina";
  }

  return msg;
}
