/**
 * Dado um array de números inteiros `nums`,
 * determine se existe algum valor duplicado no array.
 *
 * Retorne `true` se algum número aparecer pelo menos duas vezes,
 * ou `false` se todos os elementos forem distintos.
 *
 * Exemplo 1:
 * nums = [1, 2, 3, 1]
 * → retorno esperado: true
 *
 * Exemplo 2:
 * nums = [1, 2, 3, 4]
 * → retorno esperado: false
 *
 * Exemplo 3:
 * nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]
 * → retorno esperado: true
 *
 * Restrições:
 * - 1 ≤ nums.length ≤ 10^5
 * - -10^9 ≤ nums[i] ≤ 10^9
 *
 * Orientações para a entrevista:
 * - Explique primeiro uma solução simples.
 * - Discuta a complexidade de tempo e espaço.
 * - Em seguida, proponha uma solução mais eficiente.
 * - Narre o raciocínio enquanto implementa.
 *
 */

// Acredito que a solução mais rápida na cabeça seja verificar a posição de indice, para
// saber se houve recorrência, porém a complexidade temporal é O(n2), porque é um looping dentro
// do outro

function isDuplicate(nums: number[]): boolean {
  return nums.some((num, i, arr) => arr.indexOf(num) !== i);
}

// propor uma solução O(n) através da implementação de um mapa

function isDuplicateOn(nums: number[]): boolean {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const value = nums[i];

    if (seen.has(value)) return true;
    seen.set(value, value);
  }

  return false;
}
