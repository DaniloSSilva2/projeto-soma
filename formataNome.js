// formataNome.js

function formataNome(nome) {
  if (!nome || typeof nome !== 'string') return '';

  const nomeMinusculo = nome.toLowerCase(); // converte tudo para minúsculas
  const primeiraLetraMaiuscula = 
    nomeMinusculo.charAt(0).toUpperCase() + nomeMinusculo.slice(1);

  return primeiraLetraMaiuscula;
}

module.exports = formataNome;
