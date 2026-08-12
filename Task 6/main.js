// main.js

import { getGithubUser } from "./github.js";

import {
  readCache,
  saveCache
} from "./cache.js";

import { logger } from "./logger.js";



// 1. Get usernames from command line

const usernames = process.argv.slice(2);


if (usernames.length === 0) {

  console.log(
    "Please enter GitHub usernames."
  );

  console.log(
    "Example: node main.js octocat torvalds"
  );

  process.exit(1);
}



// 2. Read existing cache


const cache = await readCache();



// 3. Create requests


const promises = usernames.map(
  async (username) => {

    // Check cache first
    if (cache[username]) {

      logger.emit(
        "message",
        username + " found in cache"
      );

      return cache[username];
    }


    // User isn't cached
    logger.emit(
      "message",
      username + " not found in cache"
    );


    // Get user from GitHub
    const user = await getGithubUser(username);


    // Put user into cache
    cache[username] = user;


    return user;
  }
);



// 4. Wait for all requests


const users = await Promise.all(promises);



// 5. Save cache

await saveCache(cache);



// 6. Print report

console.log("\n===== GITHUB REPORT =====");


users.forEach((user) => {

  console.log(
    "Username:",
    user.username
  );

  console.log(
    "Name:",
    user.name
  );

  console.log(
    "Followers:",
    user.followers
  );

  console.log(
    "Repositories:",
    user.repositories
  );

  console.log("--------------------");

});