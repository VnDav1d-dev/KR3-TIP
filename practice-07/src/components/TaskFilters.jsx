const tabs = [['', 'Все'], ['false', 'В работе'], ['true', 'Завершенные']];
export default function TaskFilters({ filters, categories, onChange }) {
  const set = (key, value) => onChange({ ...filters, [key]: value });
  return <section aria-label="Фильтры">
    <div className="actions">
      {tabs.map(([value, name]) =>
        <button key={value} aria-pressed={filters.completed === value}
          onClick={() => set('completed', value)}>{name}</button>)}
      <button onClick={() => onChange({ q: '', completed: '', priority: '', categoryId: '' })}>Сбросить</button>
    </div>
    <div className="actions">
      <input aria-label="Поиск" placeholder="Поиск по названию" value={filters.q} onChange={e => set('q', e.target.value)} />
      <select aria-label="Приоритет" value={filters.priority} onChange={e => set('priority', e.target.value)}>
        <option value="">Любой приоритет</option>
        <option value="high">Высокий</option><option value="medium">Средний</option><option value="low">Низкий</option>
      </select>
      <select aria-label="Категория" value={filters.categoryId} onChange={e => set('categoryId', e.target.value)}>
        <option value="">Все категории</option>
        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
    </div>
  </section>;
}
