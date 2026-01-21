/**
 * Dado um array de números inteiros `nums` e um número inteiro `target`,
 * retorne os índices dos dois números cuja soma seja igual a `target`.
 *
 * Regras:
 * - Você pode assumir que existe exatamente uma solução válida.
 * - Você não pode usar o mesmo elemento duas vezes.
 * - A ordem dos índices retornados não importa.
 *
 * Exemplo:
 * nums = [2, 7, 11, 15], target = 9
 * → retorno esperado: [0, 1]
 *
 * Restrições:
 * - 2 ≤ nums.length ≤ 10^4 (array pode ser gigante)
 * - -10^9 ≤ nums[i] ≤ 10^9 (numero pode ser negativo muito pequeno ou positivo muito grande, o número 0 está inserido)
 * - -10^9 ≤ target ≤ 10^9 (o target tem a mesma proporção)
 *
 * Orientações para a entrevista:
 * - Comece explicando uma solução simples e correta.
 * - Em seguida, evolua para uma solução otimizada.
 * - Explique seu raciocínio em voz alta enquanto implementa.
 *
 */

// A solução O(n2) é basicamente a solução mais rápida de ser implementada
// Porque ela só vai percorrer o array visualizando os matchs compatíveis

function twoSum(arr: number[], target: number) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      if (i === j) continue;

      if (arr[i] + arr[j] === target) return [i, j];
    }
  }

  throw new Error("No valid solution found");
}

// A solução O(n) requer um pouco mais de entendimento sobre o problema
// Adicionar o valor como chave de um mapa para torná-lo O(1)
// posterior buscá-lo como complemento

function twoSumOn(nums: number[], target: number): [number, number] {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    const complement = target - current;

    if (seen.has(complement)) {
      return [seen.get(complement)!, i];
    }

    seen.set(current, i);
  }

  throw new Error("No valid solution found");
}
