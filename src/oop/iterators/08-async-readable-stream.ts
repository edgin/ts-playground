// 08-async-readable-stream.ts — Web ReadableStream + for await...of
// Node 18+ includes WHATWG streams globally.
// This example creates a text stream that emits 5 chunks, 50ms apart.

async function demoWebReadableStream() {
  // Build a stream of text using encoder/decoder transforms
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      let i = 0;
      const id = setInterval(() => {
        controller.enqueue(encoder.encode(`chunk-${i}\n`));
        i++;
        if (i === 5) {
          clearInterval(id);
          controller.close();
        }
      }, 50);
    }
  });

  // Decode bytes to strings
  const textStream = stream.pipeThrough(new TextDecoderStream());

  console.log("ReadableStream via for await...of:");
  for await (const textChunk of textStream as unknown as AsyncIterable<string>) {
    process.stdout.write(" " + textChunk); // chunks end with \n
  }
  console.log();
}

demoWebReadableStream();
