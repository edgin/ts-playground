// 01-iterable.ts — Custom iterable with types
type NumIterator = Iterator<number>;
type NumIterable = Iterable<number>;

const range: NumIterable & { from: number; to: number } = {
  from: 1,
  to: 3,
  [Symbol.iterator](): NumIterator {
    let current = this.from;
    const end = this.to;
    return {
      next(): IteratorResult<number> {
        if (current <= end) {
          return { value: current++, done: false };
        }
        return { value: undefined as unknown as number, done: true };
      }
    };
  }
};

console.log('Custom iterable via for...of:');
for (const n of range) {
  console.log(' ', n);
}

const spreadArr: number[] = [...range];
console.log('Spread into array:', spreadArr);
