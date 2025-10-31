// formataNome.test.js

const formataNome = require('./formataNome');

test('deve formatar o nome "mARIA" para "Maria"', () => {
  expect(formataNome('mARIA')).toBe('Maria');
});

test('deve formatar o nome "joÃO" para "João"', () => {
  expect(formataNome('joÃO')).toBe('João');
});

test('deve formatar o nome "ana" para "Ana"', () => {
  expect(formataNome('ana')).toBe('Ana');
});
