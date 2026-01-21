/**
 * Dado um array de números inteiros `nums`,
 * retorne um novo array contendo apenas os valores que aparecem
 * exatamente uma vez no array original.
 *
 * A ordem dos elementos no array de retorno deve ser a mesma
 * da primeira aparição no array original.
 *
 * Exemplo 1:
 * nums = [1, 2, 2, 3, 4, 4, 5]
 * → retorno esperado: [1, 3, 5]
 *
 * Exemplo 2:
 * nums = [7, 7, 7, 7]
 * → retorno esperado: []
 *
 * Exemplo 3:
 * nums = [10, 20, 30]
 * → retorno esperado: [10, 20, 30]
 *
 * Restrições:
 * - 1 ≤ nums.length ≤ 10^5
 * - -10^9 ≤ nums[i] ≤ 10^9
 *
 * Orientações para a entrevista:
 * - Explique como você identifica recorrência de valores.
 * - Justifique a estrutura de dados escolhida.
 * - Fale sobre a complexidade de tempo e espaço.
 *
 */

// Aqui posso usar uma mapa pra identificar se já existe e depois usar um object entries
// filtrando por values não duplicados
// essa função é O(n)
function findUniques(nums: number[]): number[] {
  const duplicatedMap = new Map<number, boolean>();

  for (const value of nums) {
    if (duplicatedMap.has(value)) duplicatedMap.set(value, true);
    else duplicatedMap.set(value, false);
  }

  return [...duplicatedMap.entries()].reduce((acc, [value, duplicated]) => {
    if (!duplicated) acc.push(value);
    return acc;
  }, [] as number[]);
}
