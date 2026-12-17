'use strict';

/**
 * Формує привітання для вказаного адресата.
 * @param {string} [name='World'] кому адресоване привітання
 * @returns {string} рядок виду "Hello, <name>!"
 */
function greet(name = 'World') {
  return `Hello, ${name}!`;
}

/**
 * Сума двох чисел (перевіряється тестом BasicAddition).
 * @param {number} a перший доданок
 * @param {number} b другий доданок
 * @returns {number}
 */
function add(a, b) {
  return a + b;
}

/**
 * Добуток двох чисел (додатковий тест Multiply).
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function mul(a, b) {
  return a * b;
}

module.exports = { greet, add, mul };
