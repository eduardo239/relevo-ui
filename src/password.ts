/** Trechos que atacantes testam primeiro; contam como um caractere só. */
const common = /senha|password|passw0rd|qwerty|asdf|zxcv|admin|brasil|iloveyou|letmein|welcome|mudar|teste|flamengo|corinthians|palmeiras|deus|jesus|amor|abc/gi;

/**
 * Estima a força de uma senha, de 0 (vazia) a 4 (forte), pela quantidade de tentativas
 * que ela exigiria. Repetições, sequências e palavras óbvias valem pouco. Roda no
 * navegador e não consulta vazamentos: a checagem final continua sendo do servidor.
 */
export function passwordScore(password: string): 0 | 1 | 2 | 3 | 4 {
  if (!password) return 0;
  const text = password.replace(common, "~");
  let size = 0;
  for (let i = 0; i < text.length; i++) {
    const step = i ? text.charCodeAt(i) - text.charCodeAt(i - 1) : 9;
    size += Math.abs(step) <= 1 ? 0.35 : 1;
  }
  const pool = (/[a-z]/.test(password) ? 26 : 0) + (/[A-Z]/.test(password) ? 26 : 0) + (/\d/.test(password) ? 10 : 0) + (/[^A-Za-z0-9]/.test(password) ? 33 : 0);
  const bits = size * Math.log2(pool);
  return bits < 30 ? 1 : bits < 47 ? 2 : bits < 65 ? 3 : 4;
}
