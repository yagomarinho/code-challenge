/**
 * Dado um array de números inteiros `nums` e um número inteiro `k`,
 * determine se existem dois índices diferentes `i` e `j` no array
 * tais que:
 *
 * - nums[i] === nums[j]
 * - |i - j| ≤ k
 *
 * Retorne `true` se essa condição for satisfeita,
 * caso contrário, retorne `false`.
 *
 * Exemplo 1:
 * nums = [1, 2, 3, 1], k = 3
 * → retorno esperado: true
 *
 * Exemplo 2:
 * nums = [1, 0, 1, 1], k = 1
 * → retorno esperado: true
 *
 * Exemplo 3:
 * nums = [1, 2, 3, 1, 2, 3], k = 2
 * → retorno esperado: false
 *
 * Restrições:
 * - 1 ≤ nums.length ≤ 10^5
 * - -10^9 ≤ nums[i] ≤ 10^9
 * - 0 ≤ k ≤ 10^5
 *
 * Orientações para a entrevista:
 * - Explique como você controla a distância entre os índices.
 * - Justifique a estrutura de dados utilizada.
 * - Discuta a complexidade de tempo e espaço.
 *
 */

// Acredito que entendi como resolver, vou adicionar os valores num
// mapa para identificar os que são duplicados, armazenando seus indices
// porque? porque consigo fazer o módulo da soma e retornar o

// Aqui tem uma pegadinha, se o primeiro duplicado não tiver o módulo da
// soma dos indices menor que k, significa que não há mais nenhum? Não posso
// afirmar! Porque não, caso os elementos de índice 5 e 6 sejam duplicados e o
// os elementos 1 e 7, mas k = 9, 5 e 6 são os primeiros a apontar duplicação
// porém k será menor que o módulo da soma dos indices

// complexidade temporal e espacial O(n)

function containsNearbyDuplicate(nums: number[], target: number): boolean {
  // value, index[]
  const seen = new Map<number, number[]>();

  for (let i = 0; i < nums.length; i++) {
    const value = nums[i];
    const indexes = seen.get(value) ?? [];

    if (!indexes.length) {
      seen.set(value, [i]);
      continue;
    }

    indexes.push(i);
    seen.set(value, indexes);
    const mod = i - indexes[0];

    if (mod <= target) return true;
  }

  return false;
}

// Aplicando correção para diminuir a quantidade de informação guardada

function containsNearbyDuplicateV2(nums: number[], k: number): boolean {
  const lastSeen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const value = nums[i];

    if (lastSeen.has(value)) {
      const prevIndex = lastSeen.get(value)!;

      if (i - prevIndex <= k) return true;
    }

    lastSeen.set(value, i);
  }

  return false;
}
