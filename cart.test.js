const { calculateTotal, applyDiscount } = require('./cart.js');

describe('calculateTotal', () => {

  test('calculateTotal con [10, 20, 30] debe devolver 60 sumando los tres precios', () => {
    expect(calculateTotal([10, 20, 30])).toBe(60);
  });

  test('calculateTotal con [5, 5] debe devolver 10 sumando los dos precios', () => {
    expect(calculateTotal([5, 5])).toBe(10);
  });

  // Caso limite: array vacio. Un carrito sin productos no deberia tener nada que sumar.
  test('calculateTotal con un array vacio debe devolver 0 porque no hay precios que sumar', () => {
    expect(calculateTotal([])).toBe(0);
  });

  // Caso limite: array de un solo elemento.
  test('calculateTotal con [42] debe devolver 42 porque es el unico precio en el array', () => {
    expect(calculateTotal([42])).toBe(42);
  });

});

describe('applyDiscount', () => {

  test('applyDiscount(100, 10) debe devolver 90 al aplicar un 10 por ciento de descuento sobre 100', () => {
    expect(applyDiscount(100, 10)).toBe(90);
  });

  test('applyDiscount(200, 50) debe devolver 100 al aplicar un 50 por ciento de descuento sobre 200', () => {
    expect(applyDiscount(200, 50)).toBe(100);
  });

});
