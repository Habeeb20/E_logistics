import morgan from 'morgan';
import fs from 'fs';
import path from 'path';


const logFormat = ':method :url :status :response-time ms - :res[content-length]';

// Create a write stream for logging to a file (optional)
const logStream = fs.createWriteStream(path.join(__dirname, '../../../logs/access.log'), { flags: 'a' });

export const logger = morgan(logFormat, {
  stream: logStream, // Log to file
  immediate: true, // Log on request start
});

// Middleware to log to console only (for development)
export const consoleLogger = morgan('dev');