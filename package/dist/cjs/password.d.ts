/**
 * Estima a força de uma senha, de 0 (vazia) a 4 (forte), pela quantidade de tentativas
 * que ela exigiria. Repetições, sequências e palavras óbvias valem pouco. Roda no
 * navegador e não consulta vazamentos: a checagem final continua sendo do servidor.
 */
export declare function passwordScore(password: string): 0 | 1 | 2 | 3 | 4;
