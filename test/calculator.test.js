const { add, divide } = require('../src/calculator');

test('adds numbers', () => {
  expect(add(2, 3)).toBe(5);
});

test('divides numbers', () => {
  expect(divide(6, 3)).toBe(2);
});

test('divide by zero returns 0', () => {
  expect(divide(1, 0)).toBe(0);
});
