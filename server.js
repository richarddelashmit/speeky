const express = require('express');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const app = express();
const PORT = 5000;
const API_PORT = 8000;

let apiProcess = null;

function startApiServer() {
  apiProcess = spawn('python', ['api_server.py'], {
    stdio: 'inherit',
    env: { ...process.env }
  });

  apiProcess.on('error', (err) => {
    console.error('Failed to start API server:', err.message);
  });

  apiProcess.on('exit', (code) => {
    console.log(`API server exited with code ${code}`);
    if (code !== 0) {
      setTimeout(startApiServer, 3000);
    }
  });
}

if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate');
    res.set('Pragma', 'no-cache');
    next();
  });
}

app.use('/api', (req, res) => {
  const options = {
    hostname: '127.0.0.1',
    port: API_PORT,
    path: '/api' + req.url,
    method: req.method,
    headers: {
      ...req.headers,
      host: `127.0.0.1:${API_PORT}`
    }
  };

  const proxyReq = http.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers);
    proxyRes.pipe(res, { end: true });
  });

  proxyReq.on('error', () => {
    res.status(503).json({ error: 'API server unavailable' });
  });

  req.pipe(proxyReq, { end: true });
});

app.use(express.static(path.join(__dirname, 'public')));

app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`MoodBurst server running on port ${PORT}`);
  startApiServer();
});

process.on('exit', () => {
  if (apiProcess) apiProcess.kill();
});

process.on('SIGTERM', () => {
  if (apiProcess) apiProcess.kill();
  process.exit(0);
});
