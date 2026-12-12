import { useState } from 'react';
import { tasks as initialTasks, categories } from './data.js';
import { createInitialFilters } from './variant.js';
import TaskForm from './components/TaskForm.jsx';
import TaskFilters from './components/TaskFilters.jsx';
import TaskList from './components/TaskList.jsx';
import TaskStats from './components/TaskStats.jsx';

import { selectTasks, getTaskStats, addTask, updateTask, removeTask, toggleTask } from './domain/task-service.js';

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [filters, setFilters] = useState(createInitialFilters);
  const visibleTasks = selectTasks(tasks, filters);
  const [editingId, setEditingId] = useState(null);
  const close = () => setEditingId(null);
  function save(value) {
    setTasks(prev => editingId === 'new'
      ? addTask(prev, value, Math.max(0, ...prev.map(t => t.id)) + 1)
      : updateTask(prev, editingId, value));
    close();
  }
  function remove(id) {
    if (!confirm('Удалить задачу?')) return;
    if (id === editingId) close();
    setTasks(prev => removeTask(prev, id));
  }
  return <main>
    <header><h1>Мои задачи</h1><button onClick={() => setEditingId('new')}>+ Новая задача</button></header>
    <TaskStats stats={getTaskStats(tasks)} />
    {editingId !== null && <TaskForm key={editingId} categories={categories}
      initialTask={tasks.find(t => t.id === editingId)} onSave={save} onCancel={close} />}
    <TaskFilters filters={filters} categories={categories} onChange={setFilters} />
    <TaskList tasks={visibleTasks} categories={categories} onEdit={setEditingId}
      onDelete={remove} onToggle={id => setTasks(prev => toggleTask(prev, id))} />
  </main>;
}
