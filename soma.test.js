// soma.test.js
const soma = require('./soma');

test('deve somar dois números corretamente', () => {
  const resultado = soma(2, 3);
  expect(resultado).toBe(5);
});
