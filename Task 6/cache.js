// cache.js

import fs from "fs/promises";

const cacheFile = "github-cache.json";


// Read cache
export async function readCache() {

  try {

    const data = await fs.readFile(
      cacheFile,
      "utf8"
    );

    return JSON.parse(data);

  } catch {

    // No cache yet
    return {};
  }
}


// Save cache
export async function saveCache(cache) {

  await fs.writeFile(
    cacheFile,
    JSON.stringify(cache, null, 2)
  );

}