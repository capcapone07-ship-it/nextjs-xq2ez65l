'use client';

import { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import StatusMenu from '../../components/ui/StatusMenu';
import FactsSection from '../../components/layout/FactsSection';
import { Task, TaskStatus } from '../../types/task';

export default function DashboardPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [filter, setFilter] = useState<'all' | TaskStatus>('all');

  function handleAddTask(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      status: 'todo',
      createdAt: new Date().toISOString(),
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle('');
    setDescription('');
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  function handleStatusChange(id: string, status: TaskStatus) {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    );
  }

  function startEditing(task: Task) {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  }

  function cancelEditing() {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
  }

  function saveEditing(id: string) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, title: editTitle, description: editDescription }
          : task
      )
    );
    cancelEditing();
  }

  const filteredTasks = tasks.filter((task) =>
    filter === 'all' ? true : task.status === filter
  );

  const filters: { key: 'all' | TaskStatus; label: string }[] = [
    { key: 'all', label: 'Toate' },
    { key: 'todo', label: 'De făcut' },
    { key: 'in-progress', label: 'În lucru' },
    { key: 'done', label: 'Finalizat' },
  ];

  return (
    <>
      <main className="min-h-[calc(100vh-56px)] px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <header className="mb-8">
            <h1 className="text-2xl font-semibold">Taskurile mele</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Gestionează-ți taskurile de zi cu zi
            </p>
          </header>

          <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 mb-6">
            <h2 className="text-sm font-medium mb-3">Adaugă task nou</h2>
            <form onSubmit={handleAddTask} className="space-y-3">
              <Input
                id="title"
                label="Titlu"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Cumpără lapte"
              />
              <Input
                id="description"
                label="Descriere"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Detalii (opțional)"
              />
              <Button type="submit">Adaugă task</Button>
            </form>
          </section>

          <div className="flex flex-wrap gap-2 mb-4">
            {filters.map((f) => (
              <Button
                key={f.key}
                variant={filter === f.key ? 'primary' : 'secondary'}
                onClick={() => setFilter(f.key)}
                className="text-xs"
              >
                {f.label}
              </Button>
            ))}
          </div>

          <section className="space-y-3">
            {filteredTasks.length === 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 text-center">
                <p className="text-gray-500 dark:text-gray-400">
                  {tasks.length === 0
                    ? 'Nu ai încă niciun task. Adaugă primul task pentru a începe.'
                    : 'Niciun task nu se potrivește cu acest filtru.'}
                </p>
              </div>
            )}

            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow"
              >
                {editingId === task.id ? (
                  <div className="space-y-3">
                    <Input
                      id={`edit-title-${task.id}`}
                      label="Titlu"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <Input
                      id={`edit-description-${task.id}`}
                      label="Descriere"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <Button onClick={() => saveEditing(task.id)}>
                        Salvează
                      </Button>
                      <Button variant="secondary" onClick={cancelEditing}>
                        Anulează
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="font-medium truncate">{task.title}</h3>
                      {task.description && (
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                          {task.description}
                        </p>
                      )}
                      <div className="mt-2">
                        <StatusMenu
                          status={task.status}
                          onChange={(status) =>
                            handleStatusChange(task.id, status)
                          }
                        />
                      </div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button
                        variant="secondary"
                        onClick={() => startEditing(task)}
                      >
                        Editează
                      </Button>
                      <Button
                        variant="danger"
                        onClick={() => handleDeleteTask(task.id)}
                      >
                        Șterge
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </section>
        </div>
      </main>
      <FactsSection />
    </>
  );
}
