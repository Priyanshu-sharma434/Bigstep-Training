import fs from "fs";
import crypto from "crypto";
import EventEmitter from "events";

// PART 1: BLOCKING vs NON-BLOCKING


console.log("\n===== PART 1 =====");

const start1 = Date.now();

console.log("Starting sync read...");

const data1 = fs.readFileSync("file1.txt", "utf8");

console.log("Sync read finished");
console.log("Time:", Date.now() - start1, "ms");


const start2 = Date.now();

console.log("Starting async read...");

fs.readFile("file1.txt", "utf8", (error, data2) => {

  if (error) {
    console.log("Error:", error);
    return;
  }

  console.log("Async read finished");
  console.log("Time:", Date.now() - start2, "ms");

});

console.log("This prints before async read finishes");



// PART 2: CPU WORK BLOCKS THE EVENT LOOP


console.log("\n===== PART 2 =====");

const emitter = new EventEmitter();

let heartbeatCount = 0;

emitter.on("heartbeat", () => {
  heartbeatCount++;
  console.log("Heartbeat:", heartbeatCount);
});

const heartbeat = setInterval(() => {
  emitter.emit("heartbeat");
}, 500);


setTimeout(() => {

  console.log("Starting CPU work...");

  const start = Date.now();

  let total = 0;

  for (let i = 0; i < 500; i++) {
    total += i;
  }

  console.log("CPU work finished");
  console.log("CPU time:", Date.now() - start, "ms");

  clearInterval(heartbeat);

}, 2000);



// PART 3: THREAD POOL


console.log("\n===== PART 3 =====");

const start3 = Date.now();

for (let i = 1; i <= 5; i++) {

  crypto.pbkdf2(
    "password",
    "salt",
    100000,
    64,
    "sha512",
    () => {

      console.log(
        "Hash finished:",
        i,
        "Time:",
        Date.now() - start3,
        "ms"
      );

    }
  );

}