const { createApp } = require('./app');

const port = Number(process.env.PORT) || 3000;
const host = '0.0.0.0';
const app = createApp();
const server = app.listen(port, host, () => {
  console.log(`World is listening on http://${host}:${port}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}; closing server`);
  server.close((error) => {
    if (error) {
      console.error('Failed to close server cleanly:', error);
      process.exitCode = 1;
    }
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
