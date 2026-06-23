/* conversions.js - conversiones de temperatura y distancia
   Encapsulado en IIFE para no contaminar el scope global.
*/
(function(){
  // Utilidades de conversión
  function toCelsius(value, unit) {
    const v = Number(value);
    if (Number.isNaN(v)) return NaN;
    switch(unit) {
      case 'C': return v;
      case 'F': return (v - 32) * 5/9;
      case 'K': return v - 273.15;
      default: return NaN;
    }
  }

  function fromCelsius(value, unit) {
    const v = Number(value);
    if (Number.isNaN(v)) return NaN;
    switch(unit) {
      case 'C': return v;
      case 'F': return (v * 9/5) + 32;
      case 'K': return v + 273.15;
      default: return NaN;
    }
  }

  function convertTemp(value, from, to) {
    const c = toCelsius(value, from);
    return fromCelsius(c, to);
  }

  // Distancia (usar metros como intermedio)
  const TO_METERS = { m:1, km:1000, mi:1609.344, ft:0.3048 };
  function convertDist(value, from, to) {
    const v = Number(value);
    if (Number.isNaN(v)) return NaN;
    const meters = v * (TO_METERS[from] || 1);
    return meters / (TO_METERS[to] || 1);
  }

  // Helpers UI
  function formatNumber(n) {
    if (!isFinite(n)) return '—';
    // Limitar a 6 decimales y eliminar ceros de cola
    return Number(n.toFixed(6)).toString();
  }

  // DOM
  const tempInput = document.getElementById('temp-input');
  const tempFrom = document.getElementById('temp-from');
  const tempTo = document.getElementById('temp-to');
  const tempResult = document.getElementById('temp-result');
  const btnTemp = document.getElementById('convert-temp');

  const distInput = document.getElementById('dist-input');
  const distFrom = document.getElementById('dist-from');
  const distTo = document.getElementById('dist-to');
  const distResult = document.getElementById('dist-result');
  const btnDist = document.getElementById('convert-dist');

  function handleTemp() {
    const v = tempInput.value;
    const from = tempFrom.value;
    const to = tempTo.value;
    const r = convertTemp(v, from, to);
    tempResult.textContent = `${v} ${from} → ${formatNumber(r)} ${to}`;
  }

  function handleDist() {
    const v = distInput.value;
    const from = distFrom.value;
    const to = distTo.value;
    const r = convertDist(v, from, to);
    distResult.textContent = `${v} ${from} → ${formatNumber(r)} ${to}`;
  }

  if (btnTemp) {
    btnTemp.addEventListener('click', handleTemp);
    tempInput && tempInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleTemp(); });
  }

  if (btnDist) {
    btnDist.addEventListener('click', handleDist);
    distInput && distInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleDist(); });
  }

})();
