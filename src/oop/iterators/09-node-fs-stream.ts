// 09-node-fs-stream.ts — Node.js fs.createReadStream + for await...of
// Demonstrates async iteration over a Node Readable (buffers).

import { createReadStream, writeFileSync } from "node:fs";

// Create a tiny file for the demo
writeFileSync("demo.txt", "alpha\nbeta\ngamma\n");

async function demoNodeFsStream() {
  const rs = createReadStream("demo.txt", { encoding: null, highWaterMark: 5 });

  console.log("Node Readable via for await...of (Buffer chunks):");
  for await (const chunk of rs as unknown as AsyncIterable<Buffer>) {
    process.stdout.write(" [" + chunk.toString() + "]");
  }
  console.log();
}

demoNodeFsStream();
