/**
 * Dado um array de números inteiros `nums`,
 * rotacione o array para a direita em `k` posições.
 *
 * A rotação deve ser feita "in-place" sempre que possível,
 * ou seja, modificando o próprio array.
 *
 * Exemplo 1:
 * nums = [1, 2, 3, 4, 5, 6, 7], k = 3
 * → resultado esperado: [5, 6, 7, 1, 2, 3, 4]
 *
 * Exemplo 2:
 * nums = [-1, -100, 3, 99], k = 2
 * → resultado esperado: [3, 99, -1, -100]
 *
 * Restrições:
 * - 1 ≤ nums.length ≤ 10^5
 * - -2^31 ≤ nums[i] ≤ 2^31 - 1
 * - 0 ≤ k ≤ 10^5
 *
 * Orientações para a entrevista:
 * - Explique como lida com valores de `k` maiores que o tamanho do array.
 * - Discuta pelo menos duas abordagens possíveis.
 * - Fale sobre complexidade de tempo e espaço.
 *
 */

// Se a rotação deve ser realizada dentro do próprio array, significa que
// é melhor usar métodos mutaveis splice

// para lidar com números maiores do que o tamanho do array, basta
// dividir o valor pelo tamanho do array e pegar o resto

// Aqui também será O(n) onde n em realidade é o número k ou elementos se k = tamanho elementos
// Correção esse algoritmo seria O(n * k) devido ao unshift ter complexidade O(n) ou seja, algoritmo
// ineficiente

function rotateRight(nums: number[], k: number): number[] {
  if (nums.length === 0) return nums;

  const realK = k % nums.length;

  if (realK === 0) return nums;

  for (let i = nums.length; i > nums.length - realK; i--) {
    const value = nums.pop()!;
    nums.unshift(value); // Complexidade O(n)
  }

  return nums;
}

// Correção do algoritmo para complexidade O(n)
function rotateRightMoreEff(nums: number[], k: number): number[] {
  const n = nums.length;
  if (n === 0) return nums;

  const realK = k % n;
  if (realK === 0) return nums;

  const end = nums.splice(n - realK, realK);
  nums.unshift(...end);

  return nums;
}

function rotateRightInPlace(nums: number[], k: number): number[] {
  const n = nums.length;
  if (n === 0) return nums;

  const realK = k % n;
  if (realK === 0) return nums;

  const reverse = (start: number, end: number) => {
    while (start < end) {
      [nums[start], nums[end]] = [nums[end], nums[start]];
      start++;
      end--;
    }
  };

  reverse(0, n - 1);
  reverse(0, realK - 1);
  reverse(realK, n - 1);

  return nums;
}
