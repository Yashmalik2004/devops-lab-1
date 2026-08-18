import test from 'node:test';
import assert from 'node:assert/strict';
import app from '../src/index.js';

test('application module loads successfully', () => {
  assert.equal(typeof app, 'function');
});

test('health endpoint is configured', () => {
  const routes = app.router?.stack
    ?.filter(layer => layer.route)
    ?.map(layer => layer.route.path);

  assert.ok(routes?.includes('/health'));
});
