/**
 * calculadora.js
 *
 * Función sencilla para realizar las 4 operaciones básicas:
 *  - Suma      : 'suma' o '+'
 *  - Resta     : 'resta' o '-'
 *  - Multiplicación: 'multiplicacion', 'multiplicación', 'x' o '*'
 *  - División  : 'division', 'división' o '/'
 *
 * La función valida que los operandos sean números y gestiona la
 * división por cero lanzando un Error descriptivo.
 *
 * Ejemplos de uso al final del archivo.
 */

function calculadora(a, b, operacion) {
  // Validamos los tipos de entrada: aceptamos exclusivamente números.
  if (typeof a !== 'number' || typeof b !== 'number') {
    throw new TypeError('Los argumentos `a` y `b` deben ser números.');
  }

  // Normalizamos la operación para aceptar varias formas.
  const op = String(operacion).toLowerCase().trim();

  // Definimos las operaciones en un mapa para mantener el código claro.
  const operaciones = {
    'suma': (x, y) => x + y,
    '+': (x, y) => x + y,

    'resta': (x, y) => x - y,
    '-': (x, y) => x - y,

    'multiplicacion': (x, y) => x * y,
    'multiplicación': (x, y) => x * y,
    'x': (x, y) => x * y,
    '*': (x, y) => x * y,

    'division': (x, y) => {
      if (y === 0) throw new Error('Error: división por cero.');
      return x / y;
    },
    'división': (x, y) => {
      if (y === 0) throw new Error('Error: división por cero.');
      return x / y;
    },
    '/': (x, y) => {
      if (y === 0) throw new Error('Error: división por cero.');
      return x / y;
    }
  };

  const fn = operaciones[op];
  if (!fn) {
    throw new Error('Operación no válida. Usa "suma, resta, multiplicacion, division" o "+ - * /".');
  }

  return fn(a, b);
}

// Exportar para Node.js si se usa como módulo, y dejar la función global en navegador.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = calculadora;
}

/* -------------------
   Ejemplos de uso (solo en Node.js)
   - Usamos comprobaciones con typeof para evitar ReferenceError en navegadores.
   ------------------- */
if (typeof require !== 'undefined' && require && require.main === module) {
  try {
    console.log('4 + 2 =', calculadora(4, 2, 'suma'));        // 6
    console.log('10 - 3 =', calculadora(10, 3, 'resta'));    // 7
    console.log('5 * 4 =', calculadora(5, 4, '*'));         // 20
    console.log('5 / 2 =', calculadora(5, 2, '/'));         // 2.5

    // Ejemplo que lanza error: división por cero
    console.log('5 / 0 =', calculadora(5, 0, '/'));
  } catch (e) {
    console.error('Error en ejemplo:', e.message);
  }
}
