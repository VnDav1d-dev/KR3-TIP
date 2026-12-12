import TaskItem from './TaskItem.jsx';

export default function TaskList({ tasks, categories, ...actions }) {
  if (!tasks.length) return <p role="status">Список задач пуст</p>;
  return <ul aria-label="Задачи">
    {tasks.map(task => (
      <TaskItem key={task.id} task={task} {...actions}
        categoryName={categories.find(c => c.id === task.categoryId)?.name} />
    ))}
  </ul>;
}
