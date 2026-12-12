export default function TaskStats({ stats }) {
  return <p>Всего {stats.total} · В работе {stats.active} · Завершено {stats.completed}</p>;
}
