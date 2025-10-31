// verificaCampo.test.js

const verificaCampo = require('./verificaCampo');

test('deve retornar true para campo preenchido corretamente', () => {
  expect(verificaCampo('ChatGPT')).toBe(true);
});

test('deve retornar false para campo vazio', () => {
  expect(verificaCampo('')).toBe(false);
});

test('deve retornar false para campo com apenas espaços em branco', () => {
  expect(verificaCampo('    ')).toBe(false);
});
