// 02-async-evolution.js

const fs = require("fs");
const fsPromises = require("fs").promises;
const path = require("path");

// File locations
const file1 = path.join(__dirname, "file1.txt");
const file2 = path.join(__dirname, "file2.txt");
const file3 = path.join(__dirname, "file3.txt");



// 1. CALLBACK VERSION


console.log("\n===== CALLBACK VERSION =====");

fs.readFile(file1, "utf8", (error, data1) => {

  if (error) {
    console.log("Error:", error);
    return;
  }

  console.log("File 1:", data1);

  fs.readFile(file2, "utf8", (error, data2) => {

    if (error) {
      console.log("Error:", error);
      return;
    }

    console.log("File 2:", data2);

    fs.readFile(file3, "utf8", (error, data3) => {

      if (error) {
        console.log("Error:", error);
        return;
      }

      console.log("File 3:", data3);

      const summary =
        data1 + "\n" +
        data2 + "\n" +
        data3;

      fs.writeFile(
        path.join(__dirname, "summary-callback.txt"),
        summary,
        (error) => {

          if (error) {
            console.log("Error:", error);
            return;
          }

          console.log("Callback summary created!");

          // Start Promise version
          promiseVersion();
        }
      );
    });
  });
});



// 2. PROMISE VERSION


const readFile = (file) => {
  return fsPromises.readFile(file, "utf8");
};

const promiseVersion = () => {

  console.log("\n===== PROMISE VERSION =====");

  readFile(file1)
    .then((data1) => {

      console.log("File 1:", data1);

      return readFile(file2);
    })

    .then((data2) => {

      console.log("File 2:", data2);

      return readFile(file3);
    })

    .then((data3) => {

      console.log("File 3:", data3);

      console.log("Promise version finished!");

      // Start Async/Await version
      asyncVersion();
    })

    .catch((error) => {
      console.log("Error:", error);
    });
};



// 3. ASYNC / AWAIT VERSION


const asyncVersion = async () => {

  console.log("\n===== ASYNC / AWAIT VERSION =====");

  try {

    const data1 = await readFile(file1);
    console.log("File 1:", data1);

    const data2 = await readFile(file2);
    console.log("File 2:", data2);

    const data3 = await readFile(file3);
    console.log("File 3:", data3);

    const summary =
      data1 + "\n" +
      data2 + "\n" +
      data3;

    await fsPromises.writeFile(
      path.join(__dirname, "summary-async.txt"),
      summary
    );

    console.log("Async summary created!");

    // Start Promise.all version
    promiseAllVersion();

  } catch (error) {

    console.log("Error:", error);

  }
};



// 4. PROMISE.ALL VERSION


const promiseAllVersion = async () => {

  console.log("\n===== PROMISE.ALL VERSION =====");

  try {

    const start = Date.now();

    const [data1, data2, data3] = await Promise.all([
      readFile(file1),
      readFile(file2),
      readFile(file3)
    ]);

    const end = Date.now();

    console.log("File 1:", data1);
    console.log("File 2:", data2);
    console.log("File 3:", data3);

    console.log("All files read!");
    console.log("Time:", end - start, "ms");

    // Start Promise.allSettled
    promiseAllSettledVersion();

  } catch (error) {

    console.log("Error:", error);

  }
};



// 5. PROMISE.ALLSETTLED VERSION

const promiseAllSettledVersion = async () => {

  console.log("\n===== PROMISE.ALLSETTLED VERSION =====");

  const results = await Promise.allSettled([
    readFile(file1),
    readFile(file2),
    readFile(file3)
  ]);

  results.forEach((result) => {

    if (result.status === "fulfilled") {

      console.log("Success:", result.value);

    } else {

      console.log("Failed:", result.reason.message);

    }

  });

  console.log("\n===== ALL DONE =====");
};