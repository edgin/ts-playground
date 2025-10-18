// 07-iterable-object-entries.ts — Make a plain object entries-iterable
type PlainObject = Record<string, unknown>;

function entriesIterable<T extends PlainObject>(obj: T): Iterable<[keyof T, T[keyof T]]> {
  const keys = Object.keys(obj) as (keyof T)[];
  let i = 0;
  return {
    [Symbol.iterator](): Iterator<[keyof T, T[keyof T]]> {
      return {
        next(): IteratorResult<[keyof T, T[keyof T]]> {
          if (i < keys.length) {
            const k = keys[i++];
            return { value: [k, obj[k]], done: false };
          }
          return { value: undefined as any, done: true };
        }
      };
    }
  };
}

const user = { name: 'Luka', role: 'Frontend Engineer', age: 31 };
for (const [k, v] of entriesIterable(user)) {
  console.log(k, '=>', v);
}
