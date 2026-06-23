/* app.js - lógica de la UI que usa la función `calculadora` definida en calculadora.js
   Comentarios didácticos en español.
*/

// Elementos del DOM
const historyEl = document.getElementById('history');
const resultEl = document.getElementById('result');
const keys = document.querySelector('.keys');

// Estado simple de la calculadora:
let current = '0';        // cadena que representa el número actual en pantalla
let previous = null;      // número previo (cuando se selecciona operador)
let operator = null;      // operador seleccionado ('+', '-', '*', '/')
let waitingForNewNumber = false; // indica si el siguiente dígito reemplaza la pantalla

// Actualiza la pantalla (history y result)
function updateDisplay() {
  historyEl.textContent = previous !== null && operator ? `${previous} ${operator}` : '';
  resultEl.textContent = current;
}

// Limpia todo
function clearAll() {
  current = '0';
  previous = null;
  operator = null;
  waitingForNewNumber = false;
  updateDisplay();
}

// Añade dígito a `current` respetando punto decimal
function inputDigit(digit) {
  if (waitingForNewNumber) {
    current = digit;
    waitingForNewNumber = false;
  } else {
    current = current === '0' ? digit : current + digit;
  }
  updateDisplay();
}

// Añadir punto decimal
function inputDecimal() {
  if (waitingForNewNumber) {
    current = '0.';
    waitingForNewNumber = false;
  } else if (!current.includes('.')) {
    current += '.';
  }
  updateDisplay();
}

// Negar el número actual
function negate() {
  if (current === '0') return;
  if (current.startsWith('-')) current = current.slice(1);
  else current = '-' + current;
  updateDisplay();
}

// Porcentaje: convertimos el número actual a su fracción (p.ej. 50 -> 0.5)
function percent() {
  const num = parseFloat(current);
  current = String(num / 100);
  updateDisplay();
}

// Borrar un dígito
function backspace() {
  if (waitingForNewNumber) return;
  if (current.length === 1 || (current.length === 2 && current.startsWith('-'))) {
    current = '0';
  } else {
    current = current.slice(0, -1);
  }
  updateDisplay();
}

// Aplicar operador o calcular el resultado si corresponde
function handleOperator(nextOperator) {
  const inputValue = parseFloat(current);

  if (operator && !waitingForNewNumber) {
    // Si ya había operador, calculamos primero
    try {
      const result = window.calculadora(previous, inputValue, operatorToName(operator));
      previous = result;
      current = String(result);
    } catch (e) {
      current = 'Error';
    }
  } else {
    previous = inputValue;
  }

  waitingForNewNumber = true;
  operator = nextOperator;
  updateDisplay();
}

// Igual: finalizar operación
function computeResult() {
  if (!operator || previous === null) return;
  const inputValue = parseFloat(current);

  try {
    const result = window.calculadora(previous, inputValue, operatorToName(operator));
    current = String(result);
    previous = null;
    operator = null;
    waitingForNewNumber = true;
  } catch (e) {
    current = 'Error';
  }
  updateDisplay();
}

// Mapear símbolos a nombres que acepta calculadora.js
function operatorToName(op) {
  switch (op) {
    case '+': return 'suma';
    case '-': return 'resta';
    case '*': return 'multiplicacion';
    case '/': return 'division';
    default: return op;
  }
}

// Manejo de eventos de los botones
keys.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const action = btn.dataset.action;
  const value = btn.dataset.value;

  switch (action) {
    case 'digit':
      inputDigit(value);
      break;
    case 'decimal':
      inputDecimal();
      break;
    case 'negate':
      negate();
      break;
    case 'percent':
      percent();
      break;
    case 'clear':
      clearAll();
      break;
    case 'delete':
      backspace();
      break;
    case 'operator':
      handleOperator(value);
      break;
    case 'equals':
      computeResult();
      break;
  }
});

// Inicializar
clearAll();

/* Notas didácticas:
 - `window.calculadora` proviene de `calculadora.js` incluido antes de este script.
 - `calculadora(a,b,operacion)` espera números; convertimos `current` y `previous` con parseFloat.
 - La UI mantiene el estado como cadenas para facilitar la edición carácter a carácter.
*/

// --- Lógica de pestañas simple ---
const tabs = document.querySelectorAll('.tab');
const tabpanels = document.querySelectorAll('.tabpanel');

function switchTab(targetSelector) {
  tabs.forEach(t => {
    const active = t.dataset.target === targetSelector;
    t.classList.toggle('tab-active', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  tabpanels.forEach(p => {
    const show = '#' + p.id === targetSelector;
    p.setAttribute('aria-hidden', show ? 'false' : 'true');
  });
}

tabs.forEach(t => {
  t.addEventListener('click', () => switchTab(t.dataset.target));
});

// Asegurar que la pestaña activa por defecto está visible
if (tabs.length) {
  const active = document.querySelector('.tab-active');
  const first = active || tabs[0];
  switchTab(first.dataset.target);
}
