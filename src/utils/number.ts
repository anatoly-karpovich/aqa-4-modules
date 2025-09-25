export function getPosNegNumbers(nums: number[]): [number[], number[]] {
  return nums.reduce<[number[], number[]]>(
    (result, num) => {
      if (num > 0) result[0].push(num);
      if (num < 0) result[1].push(num);
      return result;
    },
    [[], []]
  );
}
