import { useState } from 'react';
import { validateTaskDraft } from '../domain/task-service.js';

export default function TaskForm({ categories, initialTask, onSave, onCancel }) {
  const [draft, setDraft] = useState(initialTask ?? { title: '', priority: 'medium', categoryId: 1 });
  const [errors, setErrors] = useState({});
  const change = e => setDraft({ ...draft, [e.target.name]: e.target.value });
  function submit(e) {
    e.preventDefault();
    const result = validateTaskDraft(draft, categories);
    setErrors(result.errors);
    if (result.valid) onSave(result.value);
  }
  return <section><form onSubmit={submit}>
    <label>Название <input autoFocus name="title" value={draft.title} onChange={change} /></label>
    <label>Приоритет <select name="priority" value={draft.priority} onChange={change}>
      <option value="high">Высокий</option><option value="medium">Средний</option><option value="low">Низкий</option>
    </select></label>
    <label>Категория <select name="categoryId" value={draft.categoryId} onChange={change}>
      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
    </select></label>
    {Object.values(errors).map(msg => <p role="alert" key={msg}>{msg}</p>)}
    <button>Сохранить</button><button type="button" onClick={onCancel}>Отмена</button>
  </form></section>;
}
