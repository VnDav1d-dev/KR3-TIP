import { useState, useRef, useEffect } from 'react';

export function useTaskData({ api, filters }) {
  const [snapshot, setSnapshot] = useState({ tasks: [], categories: [], meta: { total: 0 } });
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [version, setVersion] = useState(0);
  const isLoading = status === 'loading';
  const { tasks } = snapshot;
  useEffect(() => {
    if (import.meta.env?.DEV) console.log(isLoading, tasks.length);
  }, [isLoading, tasks]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    setStatus('loading');
    setError(null);
    api.loadInitialData(filters, { signal }).then(data => {
      if (signal.aborted) return;
      setSnapshot(data);
      setStatus('ready');
    }).catch(err => {
      if (signal.aborted) return;
      setError(err);
      setStatus('error');
    });
    return () => controller.abort();
  }, [api, filters, version]);

  const [mutationError, setMutationError] = useState(null);
  const [pending, setPending] = useState(false);
  const writing = useRef(null);
  useEffect(() => () => writing.current?.abort(), []);
  const refresh = () => setVersion(v => v + 1);

  async function mutate(operation) {
    if (writing.current) return false;
    const controller = new AbortController();
    writing.current = controller;
    const { signal } = controller;
    setPending(true);
    setMutationError(null);
    try {
      await operation({ signal });
      if (signal.aborted) return false;
      refresh();
      return true;
    } catch (err) {
      if (!signal.aborted) setMutationError(err);
      return false;
    } finally {
      writing.current = null;
      if (!signal.aborted) setPending(false);
    }
  }

  return {
    snapshot, status, isLoading, error, mutationError, pending, refresh,
    saveTask: (id, value) => mutate(opts => id == null
      ? api.createTask(value, opts) : api.updateTask(id, value, opts)),
    toggleTask: task => mutate(opts => api.setTaskCompleted(task.id, !task.completed, opts)),
    deleteTask: id => mutate(opts => api.deleteTask(id, opts)),
    resetData: () => mutate(opts => api.resetDemoData(opts)),
  };
}
