// 04-async-iterable.ts — Custom async iterable
type StrAsyncIterator = AsyncIterator<string>;
type StrAsyncIterable = AsyncIterable<string>;

const api: StrAsyncIterable = {
  async *[Symbol.asyncIterator](): AsyncGenerator<string, void, unknown> {
    const a = await Promise.resolve('A');
    const b = await Promise.resolve('B');
    yield a;
    yield b;
  }
};

(async () => {
  console.log('Async iterable via for await...of:');
  for await (const val of api) {
    console.log(' ', val);
  }
})();
