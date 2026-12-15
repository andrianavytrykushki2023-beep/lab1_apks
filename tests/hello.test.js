'use strict';

const { add, mul, greet } = require('../src/hello');

describe('HelloNodeSuite', () => {
  test('BasicAddition', () => {
    expect(add(2, 3)).toBe(5);
    expect(add(-4, 4)).toBe(0);
    expect(add(0.5, 0.25)).toBeCloseTo(0.75);
  });

  test('Greeting', () => {
    expect(greet()).toBe('Hello, World!');
    expect(greet('KI-409')).toBe('Hello, KI-409!');
  });

  test('Multiply', () => {
    expect(mul(3, 9)).toBe(27);
    expect(mul(-2, 4)).toBe(-8);
  });
});
