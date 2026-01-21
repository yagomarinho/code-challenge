/**
 * Dada uma string `s`,
 * determine se ela é um palíndromo.
 *
 * Uma string é considerada um palíndromo se ela
 * puder ser lida da mesma forma de trás para frente,
 * ignorando caracteres que não sejam letras ou números
 * e ignorando diferenças entre maiúsculas e minúsculas.
 *
 * Exemplo 1:
 * s = "A man, a plan, a canal: Panama"
 * → retorno esperado: true
 *
 * Exemplo 2:
 * s = "race a car"
 * → retorno esperado: false
 *
 * Exemplo 3:
 * s = " "
 * → retorno esperado: true
 *
 * Restrições:
 * - 1 ≤ s.length ≤ 10^5
 * - s contém apenas caracteres ASCII
 *
 * Orientações para a entrevista:
 * - Explique como você normaliza a string.
 * - Justifique a abordagem escolhida.
 * - Discuta a complexidade de tempo e espaço.
 *
 */

// Acredito que a melhor forma de resolver esse problema é
// retirando os carecteres e normalizando a string em minúsculo
// criando um reverse dessa string e percorrendo ambos ao mesmo tempo
// isso fará ser uma função de complexidade O(n)

function isPalindromo(str: string): boolean {
  const normalizedString = str
    .toLowerCase()
    .replace(/[^a-zA-Z]/g, "")
    .split("");
  const reversed = [...normalizedString].reverse();

  for (let i = 0; i < normalizedString.length; i++) {
    const value1 = normalizedString[i];
    const value2 = reversed[i];

    if (value1 !== value2) return false;
  }

  return true;
}

// Para melhorar complexidade espacial O(1)

function isPalindromoSpaceO1(str: string): boolean {
  const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, "");

  let left = 0;
  let right = normalized.length - 1;

  while (left < right) {
    if (normalized[left] !== normalized[right]) return false;
    left++;
    right--;
  }

  return true;
}
