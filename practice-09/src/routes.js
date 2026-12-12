import { Router } from 'express';
import { ApiError } from './errors.js';
import { parseFilters, validateDraft } from './validation.js';
import { requireTask } from './task-resource.js';
import { jsonBody } from './json-body.js';

export function createRouter(store, allowCreate) {
  const router = Router({ caseSensitive: true });
  router.get('/health', (req, res) => res.json({ data: { status: 'ok' } }));
  router.get('/categories', (req, res) => {
    const data = store.listCategories();
    res.json({ data, meta: { total: data.length } });
  });
  router.get('/tasks', (req, res) => {
    const url = new URL(req.originalUrl, 'http://localhost');
    const filters = parseFilters(url.searchParams);
    const data = store.listTasks(filters);
    res.json({ data, meta: { total: data.length, filters } });
  });
  router.get('/tasks/:id', requireTask(store), (req, res) => res.json({ data: req.task }));

  // Контракт ПР9 — только чтение. В режиме КР3 добавляется создание.
  if (allowCreate) {
    router.post('/tasks', ...jsonBody, (req, res) => {
      const { errors, value } = validateDraft(req.body, store.listCategories());
      if (Object.keys(errors).length) {
        return res.status(400).json({
          error: { code: 'VALIDATION_ERROR', details: errors }
        });
      }
      const data = store.createTask(value);
      res.location('/api/tasks/' + data.id).status(201).json({ data });
    });
  }
  for (const path of ['/health', '/categories', '/tasks', '/tasks/:id']) {
    router.all(path, (req, res) => {
      res.set('Allow', allowCreate && path === '/tasks' ? 'GET, HEAD, POST, OPTIONS' : 'GET, HEAD, OPTIONS');
      throw new ApiError(405, 'METHOD_NOT_ALLOWED', 'Метод не поддерживается.');
    });
  }
  return router;
}
