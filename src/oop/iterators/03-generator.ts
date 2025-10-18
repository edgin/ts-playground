// 03-generator.ts — Typed generator
function* countUpTo(n: number): Generator<number, void, unknown> {
  for (let i = 1; i <= n; i++) {
    yield i;
  }
}

console.log('Generator via for...of:');
for (const x of countUpTo(3)) {
  console.log(' ', x);
}

console.log('Generator manual next():');
const g: Generator<number, void, unknown> = countUpTo(2);
console.log(' ', g.next()); // { value: 1, done: false }
console.log(' ', g.next()); // { value: 2, done: false }
console.log(' ', g.next()); // { value: undefined, done: true }
