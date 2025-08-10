const { add, subtract, multiply, divide } = require('./calculator');

describe('Calculator', () => {
  test('adds numbers correctly', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('subtracts numbers correctly', () => {
    expect(subtract(5, 3)).toBe(2);
  });

  test('multiplies numbers correctly', () => {
    expect(multiply(4, 3)).toBe(12);
  });

  test('divides numbers correctly', () => {
    expect(divide(6, 2)).toBe(3);
  });

  test('throws error when dividing by zero', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero');
  });
});
