// The local date as YYYY-MM-DD, which sorts and compares as a string.
export function toDayString(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join("-");
}

export function shuffle<T>(arr: T[]): T[] {
  const newArr = arr.slice();
  for (let i = newArr.length - 1; i > 0; i--) {
    const rand = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[rand]] = [newArr[rand], newArr[i]];
  }
  return newArr;
}

// Get random element from a list
export function getRandomElement<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function getRandomNumberBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}
