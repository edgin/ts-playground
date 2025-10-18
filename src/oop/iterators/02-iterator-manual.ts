// 02-iterator-manual.ts — Manual next() with typing
const arr: number[] = [10, 20, 30];
const it: Iterator<number> = arr[Symbol.iterator]();

console.log('Manual iteration with next():');
let step: IteratorResult<number> = it.next();
while (!step.done) {
  console.log(' ', step.value);
  step = it.next();
}
