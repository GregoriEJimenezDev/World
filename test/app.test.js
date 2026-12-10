const { after, before, describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../src/app');

describe('World web app', () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createApp().listen(0, '127.0.0.1');
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    await new Promise((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  });

  it('serves the World landing page as HTML', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(response.headers.get('content-type'), /text\/html/);
    assert.match(html, /One world\./);
    assert.match(html, /Endless/);
  });

  it('reports the app health as JSON', async () => {
    const response = await fetch(`${baseUrl}/health`);
    const health = await response.json();

    assert.equal(response.status, 200);
    assert.equal(health.status, 'ok');
    assert.equal(health.app, 'world');
    assert.match(health.node, /^v\d+/);
    assert.ok(Number.isFinite(Date.parse(health.timestamp)));
  });
});
