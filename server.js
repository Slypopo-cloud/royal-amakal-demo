// Zero-dependency local static server for Royal Amakal Travel and Tour Invoice Generator
// Runs entirely offline on Node.js standard library (http, fs, path, child_process)

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DIST_DIR = path.join(__dirname, 'dist');
const DEFAULT_PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// MIME types dictionary for static assets
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pdf': 'application/pdf',
};

// Check if dist folder exists
if (!fs.existsSync(DIST_DIR)) {
  console.error('\n[ERROR] Production build folder "dist" not found!');
  console.error('Please run "npm run build" first to create the production files.\n');
  process.exit(1);
}

function startServer(port) {
  const server = http.createServer((req, res) => {
    // Sanitize requested URL path
    let requestPath = decodeURI(req.url.split('?')[0]);
    if (requestPath === '/') {
      requestPath = '/index.html';
    }

    let filePath = path.join(DIST_DIR, requestPath);

    // Prevent directory traversal attacks
    if (!filePath.startsWith(DIST_DIR)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }

    // Check if the requested file exists
    fs.stat(filePath, (err, stats) => {
      if (err || !stats.isFile()) {
        // Fallback to index.html for Single Page Application client-side routing
        filePath = path.join(DIST_DIR, 'index.html');
      }

      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';

      fs.readFile(filePath, (readErr, content) => {
        if (readErr) {
          res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('500 Internal Server Error');
          return;
        }

        res.writeHead(200, {
          'Content-Type': contentType,
          'Cache-Control': 'no-cache',
        });
        res.end(content);
      });
    });
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.log(`Port ${port} is in use. Trying port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error('Server error:', err);
    }
  });

  server.listen(port, '127.0.0.1', () => {
    const url = `http://localhost:${port}`;
    console.log('\n================================================================');
    console.log('   ROYAL AMAKAL TRAVEL AND TOUR - INVOICE GENERATOR');
    console.log('   OFFLINE LOCAL PRODUCTION SERVER ACTIVE');
    console.log('================================================================');
    console.log(`\n  * Access Application At: ${url}`);
    console.log('  * Running in 100% Offline Mode (No Internet Required)');
    console.log('  * Server Host: 127.0.0.1 (Local Computer Only)');
    console.log('\n  Press Ctrl+C in this command window to stop the server.\n');
    console.log('================================================================\n');

    // Automatically open the user\'s default browser
    const startCmd = process.platform === 'win32'
      ? `start "" "${url}"`
      : process.platform === 'darwin'
      ? `open "${url}"`
      : `xdg-open "${url}"`;

    exec(startCmd, (execErr) => {
      if (execErr) {
        console.log(`Note: Browser could not be opened automatically. Please open ${url} in your browser.`);
      }
    });
  });
}

startServer(DEFAULT_PORT);
