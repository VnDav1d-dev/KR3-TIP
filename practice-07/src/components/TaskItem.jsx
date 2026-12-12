const labels = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };
export default function TaskItem({ task, categoryName, onToggle, onEdit, onDelete }) {
  return <li>
    <input type="checkbox" checked={task.completed} onChange={() => onToggle(task.id)}
      aria-label={'Изменить статус — ' + task.title} />
    <div><strong>{task.title}</strong>
      <small>{categoryName} · {labels[task.priority]} приоритет</small>
    </div>
    <button onClick={() => onEdit(task.id)}>Изменить</button>
    <button onClick={() => onDelete(task.id)}>Удалить</button>
  </li>;
}
