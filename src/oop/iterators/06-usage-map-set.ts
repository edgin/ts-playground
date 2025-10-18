// 06-usage-map-set.ts — Map/Set generics and iteration
const map: Map<string, number> = new Map([['x', 10], ['y', 20]]);
console.log('Map default iteration (entries):');
for (const entry of map) console.log(' ', entry); // [key, value]

const keys: string[] = [...map.keys()];
const values: number[] = [...map.values()];
const entries: [string, number][] = [...map.entries()];

console.log('Map keys:', keys);
console.log('Map values:', values);
console.log('Map entries:', entries);

const set: Set<number> = new Set([1, 2, 2, 3]);
console.log('Set iteration (unique values):', [...set]);
