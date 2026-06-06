document.getElementById('btn-calcular').addEventListener('click', procesarSimulacion);
document.getElementById('credit-form').addEventListener('reset', limpiarSimulacion);

function procesarSimulacion() {
  const montoInput = parseFloat(document.getElementById('monto').value);
  const tasaAnualInput = parseFloat(document.getElementById('tasa').value) / 100;
  const plazoMeses = parseInt(document.getElementById('plazo').value, 10);
  const ivaInput = parseFloat(document.getElementById('iva').value) / 100;

  if (
    isNaN(montoInput) ||
    isNaN(tasaAnualInput) ||
    isNaN(plazoMeses) ||
    isNaN(ivaInput) ||
    montoInput <= 0 ||
    tasaAnualInput < 0 ||
    plazoMeses <= 0 ||
    ivaInput < 0
  ) {
    alert('Ingrese parámetros numéricos válidos e intente nuevamente.');
    return;
  }

  const amortizacionCapital = montoInput / plazoMeses;
  const tasaMensualEquivalente = tasaAnualInput / 12;
  let saldoInsoluto = montoInput;
  let acumuladoPagos = 0;
  let acumuladoIntereses = 0;
  let acumuladoIVA = 0;

  const tablaBody = document.querySelector('#tabla-amortizacion tbody');
  tablaBody.innerHTML = '';

  for (let periodo = 1; periodo <= plazoMeses; periodo++) {
    const saldoInicial = saldoInsoluto;
    const interesDelPeriodo = saldoInsoluto * tasaMensualEquivalente;
    const ivaSobreInteres = interesDelPeriodo * ivaInput;
    const pagoMensualTotal = amortizacionCapital + interesDelPeriodo + ivaSobreInteres;

    saldoInsoluto = Math.max(0, saldoInsoluto - amortizacionCapital);
    acumuladoPagos += pagoMensualTotal;
    acumuladoIntereses += interesDelPeriodo;
    acumuladoIVA += ivaSobreInteres;

    const fila = document.createElement('tr');
    fila.innerHTML = `
      <td>${periodo}</td>
      <td>${formatoMoneda(saldoInicial)}</td>
      <td>${formatoMoneda(amortizacionCapital)}</td>
      <td>${formatoMoneda(interesDelPeriodo)}</td>
      <td>${formatoMoneda(ivaSobreInteres)}</td>
      <td>${formatoMoneda(pagoMensualTotal)}</td>
      <td>${formatoMoneda(saldoInsoluto)}</td>
    `;
    tablaBody.appendChild(fila);
  }

  actualizarResumen({
    monto: montoInput,
    capital: amortizacionCapital,
    intereses: acumuladoIntereses,
    iva: acumuladoIVA,
    total: acumuladoPagos,
  });
}

function actualizarResumen(datos) {
  document.getElementById('resumen').classList.remove('hidden');
  document.getElementById('res-monto').textContent = formatoMoneda(datos.monto);
  document.getElementById('res-capital').textContent = formatoMoneda(datos.capital);
  document.getElementById('res-intereses').textContent = formatoMoneda(datos.intereses);
  document.getElementById('res-iva').textContent = formatoMoneda(datos.iva);
  document.getElementById('res-total').textContent = formatoMoneda(datos.total);
}

function limpiarSimulacion() {
  const tablaBody = document.querySelector('#tabla-amortizacion tbody');
  document.getElementById('resumen').classList.add('hidden');
  tablaBody.innerHTML = '<tr><td colspan="7" class="empty">Presiona “Calcular Simulación” para generar la tabla.</td></tr>';
}

function formatoMoneda(valor) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    minimumFractionDigits: 2,
  }).format(valor);
}
