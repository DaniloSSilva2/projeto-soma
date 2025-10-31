// validaEmail.test.js

const validaEmail = require('./validaEmail');

test('deve retornar true para e-mail válido', () => {
  expect(validaEmail('usuario@dominio.com')).toBe(true);
});

test('deve retornar false para e-mail sem "@"', () => {
  expect(validaEmail('usuariodominio.com')).toBe(false);
});

test('deve retornar false para e-mail com domínio incorreto', () => {
  expect(validaEmail('usuario@dominio')).toBe(false);
});
