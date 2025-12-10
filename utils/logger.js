import fs from "fs";
import path from "path";

const logFilePath = path.resolve("logs/error.log");

if (!fs.existsSync("logs")) {
  fs.mkdirSync("logs");
}

export function logError(error) {
  const time = new Date().toISOString();
  const message = `[${time}] ${error.stack || error.message}\n`;

  fs.appendFile(logFilePath, message, (err) => {
    if (err) console.error("Failed to write log:", err);
  });
}
