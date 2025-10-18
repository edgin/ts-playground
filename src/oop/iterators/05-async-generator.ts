// 05-async-generator.ts — Typed async generator
async function* fetchValues(): AsyncGenerator<number, void, unknown> {
  const values = [1, 2, 3];
  for (const v of values) {
    await new Promise<void>(r => setTimeout(r, 50));
    yield v * 10;
  }
}

(async () => {
  console.log('Async generator via for await...of:');
  for await (const v of fetchValues()) {
    console.log(' ', v);
  }
})();
