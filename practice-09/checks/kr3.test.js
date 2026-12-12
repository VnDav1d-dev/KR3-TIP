import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createApp } from '../src/app.js';

test('КР3 — пустое название даёт 400, чтение и создание продолжают работать', async t => {
  const server = createApp({ allowCreate: true }).listen(0, '127.0.0.1');
  t.after(() => server.close());
  await once(server, 'listening');
  const url = 'http://127.0.0.1:' + server.address().port + '/api/tasks';
  const post = title => fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, priority: 'high', categoryId: 2 })
  });
  for (const title of [undefined, '   ', 42]) {
    const response = await post(title);
    assert.equal(response.status, 400);
    assert.ok((await response.json()).error.details.title);
  }
  const response = await fetch(url + '?completed=true');
  assert.equal(response.status, 200);
  const { data } = await response.json();
  assert.equal(data.length, 5);
  assert.ok(data.every(task => task.completed));
  assert.equal((await post('Проверить API')).status, 201);
});
