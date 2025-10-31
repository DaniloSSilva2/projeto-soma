// inverteString.test.js

const inverteString = require('./inverteString');

test('deve inverter uma palavra simples', () => {
  expect(inverteString('casa')).toBe('asac');
});

test('deve inverter uma palavra com letras maiúsculas e minúsculas', () => {
  expect(inverteString('ChatGPT')).toBe('TPGtahC');
});

test('deve inverter uma string com espaços', () => {
  expect(inverteString('Olá Mundo')).toBe('odnuM álO');
});
