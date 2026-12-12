export function validateTaskDraft(draft, categories) {
  const title = typeof draft.title === 'string' ? draft.title.trim() : '';
  const priority = draft.priority;
  const raw = draft.categoryId;
  const categoryId = typeof raw === 'string' && /^[1-9]\d*$/.test(raw) ? Number(raw) : raw;
  const errors = {};
  if (!title || title.length > 100) errors.title = 'Введите от 1 до 100 символов.';
  if (!['low', 'medium', 'high'].includes(priority)) errors.priority = 'Выберите приоритет.';
  if (!categories.some(c => c.id === categoryId)) errors.categoryId = 'Выберите категорию.';
  return { valid: !Object.keys(errors).length, value: { title, priority, categoryId }, errors };
}

export function selectTasks(tasks, filters) {
  const { completed, priority, categoryId, q } = filters;
  const term = q.trim().toLowerCase();
  return tasks.filter(t =>
    (!completed || String(t.completed) === completed) &&
    (!priority || t.priority === priority) &&
    (!categoryId || String(t.categoryId) === categoryId) &&
    t.title.toLowerCase().includes(term));
}

export function getTaskStats(tasks) {
  const completed = tasks.filter(t => t.completed).length;
  return { total: tasks.length, completed, active: tasks.length - completed };
}

export function addTask(tasks, { title, priority, categoryId }, id) {
  if (!Number.isSafeInteger(id) || id < 1 || tasks.some(t => t.id === id)) {
    throw new RangeError('Требуется новый положительный целый id.');
  }
  return [...tasks, { id, title, priority, categoryId, completed: false }];
}

export function updateTask(tasks, id, { title, priority, categoryId }) {
  return tasks.map(t => t.id === id ? { ...t, title, priority, categoryId } : t);
}

export function toggleTask(tasks, id) {
  return tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
}

export function removeTask(tasks, id) {
  return tasks.filter(t => t.id !== id);
}
