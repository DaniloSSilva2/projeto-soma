// validaEmail.js

function validaEmail(email) {
  if (typeof email !== 'string') return false;

  // Remove espaços em branco
  const emailLimpo = email.trim();

  // Expressão regular simples para validar formato de e-mail
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Verifica se:
  // 1. O e-mail corresponde ao formato válido
  // 2. Não começa nem termina com caracteres inválidos (., -, _ ou @)
  const valido =
    regex.test(emailLimpo) &&
    !/^[\.\-\_@]/.test(emailLimpo) &&
    !/[\.\-\_@]$/.test(emailLimpo);

  return valido;
}

module.exports = validaEmail;
