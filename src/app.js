const express = require('express');
const os = require('node:os');

function createApp() {
  const app = express();

  app.get('/', (_req, res) => {
    res.status(200).type('html').send(`<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hola Mundo</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background-color: #ffffff;
      color: #111111;
    }
    h1 {
      margin: 0;
      font-size: 2.5rem;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <h1>¡Hola, Mundo!</h1>
</body>
</html>`);
  });

  app.get('/health', (_req, res) => {
    res.status(200).json({
      status: 'ok',
      app: 'world',
      node: process.version,
      hostname: os.hostname(),
      timestamp: new Date().toISOString(),
    });
  });

  return app;
}

module.exports = { createApp };
