// 03-event-loop.js



// BLOCK 1: Normal code vs setTimeout

console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

console.log("C");





// BLOCK 2: Promise vs setTimeout

console.log("D");

setTimeout(() => {
  console.log("E");
}, 0);

Promise.resolve().then(() => {
  console.log("F");
});

console.log("G");



// BLOCK 3: process.nextTick vs Promise

console.log("H");

Promise.resolve().then(() => {
  console.log("I");
});

process.nextTick(() => {
  console.log("J");
});

console.log("K");





// BLOCK 4: setImmediate vs setTimeout

console.log("L");

setImmediate(() => {
  console.log("M");
});

setTimeout(() => {
  console.log("N");
}, 0);

console.log("O");




// BLOCK 5: Microtask starvation

console.log("P");

let count = 0;

function createMicrotask() {
  if (count < 5) {
    count++;

    process.nextTick(() => {
      console.log("Microtask", count);
      createMicrotask();
    });
  }
}

createMicrotask();

setTimeout(() => {
  console.log("Q");
}, 0);

console.log("R");

