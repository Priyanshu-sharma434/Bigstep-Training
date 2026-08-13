// logger.js

import EventEmitter from "events";

export const logger = new EventEmitter();


// Listen for messages
logger.on("message", (message) => {

  console.log("[LOG]", message);

});