// ✅ Import the 'fs' module using ES Module syntax (for file operations)
import fs from "fs";  

/* ✅ CommonJS module syntax (not used here, but added for reference)
    const fs = require('fs');
*/

// ✅ Import the 'os' module to access system-related information (like memory usage)
import os from "os";

// ✅ Import the EventEmitter class from the 'events' module (to handle custom events)
import { EventEmitter } from 'events';

/*
-----------------------------------------------
✅ Logger Class Definition
-----------------------------------------------
- Extends EventEmitter to allow custom event handling.
- Has a log method that emits a 'message' event.
*/
class Logger extends EventEmitter {

    // ✅ Custom log method to emit 'message' events with the message payload
    log(message) {
        // ❗ This emits an event named 'message' and passes an object: { message: <your_message> }
        this.emit("message", { message });
    }
}

// ✅ Create an instance of Logger
// ⚙️ Important: Without this, you cannot call logger methods or register event listeners.
const logger = new Logger();

// ✅ Define the log file name
const logFile = "./eventlog.txt";

/*
-----------------------------------------------
✅ Log to File Function
-----------------------------------------------
- Runs when a 'message' event is emitted.
- Appends the log entry to the file with a timestamp.
*/
const logToFile = (event) => {
    // ✅ Create a log entry with current timestamp and the event message
    const logMessage = `${new Date().toISOString()} - ${event.message}`;

    // ✅ Append the log entry to the file (with a newline)
    // ⚠️ If you omit the callback, you will get: TypeError [ERR_INVALID_ARG_TYPE]: The "cb" argument must be of type function.
    fs.appendFile(logFile, logMessage + "\n", (err) => {
        if (err) {
            console.error("Error writing to log file:", err); // ✅ Handle file write errors
        }
    });
};

// ✅ Register the event listener for 'message' events
// 👉 Means: When 'logger' emits a 'message' event, automatically run 'logToFile'
// ⚙️ This connects the event system: Without this, no logs will be written.
logger.on("message", logToFile); // ✅ Start listening for 'message' events

/*
-----------------------------------------------
✅ Periodic Memory Usage Logging
-----------------------------------------------
- Logs system memory usage every 3 seconds.
*/
setInterval(() => {
    // ✅ Calculate free memory percentage
    const memoryUsage = (os.freemem() / os.totalmem()) * 100;

    // ✅ Emit a 'message' event with memory usage info
    logger.log(`Current memory usage: ${memoryUsage.toFixed(2)}%`);
}, 3000);

// ✅ Initial logs emitted immediately when the script runs
logger.log("Application Started");
logger.log("Application event occurred");

/*
================================================================
✅ Questions and Errors You Asked - Explained:
================================================================

1️⃣ What is logger.on('message', logToFile)?
- Registers an event listener.
- Means: "When 'logger' emits 'message', call 'logToFile'."
- If you change the event name, the listener will stop working unless you update both sides.

2️⃣ What if I write logger.log vs Logger.log?
- logger.log ✅ Works → It's an instance method.
- Logger.log ❌ Error → Logger class doesn't have a static log method.

3️⃣ What if I write this.emit('message', { anything })?
- You must access event.anything in the listener.
- Object keys MUST match what you emit and what you access.

4️⃣ What if I remove logger = new Logger()?
- ❌ Error → You need to create an object to call instance methods like log() and on().

5️⃣ What if I don't pass ${message} in log entry?
- The log will only store the timestamp without useful event info.

6️⃣ What if I don't pass the callback to fs.appendFile?
- ❌ You will get:
  TypeError [ERR_INVALID_ARG_TYPE]: The "cb" argument must be of type function.
- Node.js fs.appendFile requires a callback or use fs.promises for async/await.

================================================================
✅ Different Perspectives:
================================================================
- You could modularize this logger into its own file for reuse across projects.
- You could add log levels: INFO, ERROR, DEBUG.
- You could use fs/promises for cleaner async/await syntax.
- You could make logger a singleton to enforce a single logging instance.

================================================================
✅ Final Tip:
================================================================
If you want to listen to multiple events, you can register additional event names and corresponding listeners.
Example:
logger.on('error', logErrorToFile);

================================================================
*/