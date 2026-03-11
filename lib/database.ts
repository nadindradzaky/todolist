import * as SQLite from 'expo-sqlite';
import { Todo, TodoInput } from '@/types/todo';

const db = SQLite.openDatabaseSync('todolist.db');

export function initDatabase(): void {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      completed INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now')),
      priority TEXT DEFAULT 'medium'
    );
  `);
}

export function getAllTodos(): Todo[] {
  const rows = db.getAllSync<{
    id: number;
    title: string;
    description: string;
    completed: number;
    created_at: string;
    priority: string;
  }>('SELECT * FROM todos ORDER BY created_at DESC');

  return rows.map((row) => ({
    ...row,
    completed: row.completed === 1,
    priority: row.priority as Todo['priority'],
  }));
}

export function addTodo(input: TodoInput): number {
  const result = db.runSync(
    'INSERT INTO todos (title, description, completed, priority) VALUES (?, ?, ?, ?)',
    input.title,
    input.description,
    input.completed ? 1 : 0,
    input.priority
  );
  return result.lastInsertRowId;
}

export function updateTodo(id: number, input: Partial<TodoInput>): void {
  const fields: string[] = [];
  const values: (string | number)[] = [];

  if (input.title !== undefined) {
    fields.push('title = ?');
    values.push(input.title);
  }
  if (input.description !== undefined) {
    fields.push('description = ?');
    values.push(input.description);
  }
  if (input.completed !== undefined) {
    fields.push('completed = ?');
    values.push(input.completed ? 1 : 0);
  }
  if (input.priority !== undefined) {
    fields.push('priority = ?');
    values.push(input.priority);
  }

  if (fields.length === 0) return;

  values.push(id);
  db.runSync(`UPDATE todos SET ${fields.join(', ')} WHERE id = ?`, ...values);
}

export function deleteTodo(id: number): void {
  db.runSync('DELETE FROM todos WHERE id = ?', id);
}

export function toggleTodo(id: number, completed: boolean): void {
  db.runSync('UPDATE todos SET completed = ? WHERE id = ?', completed ? 1 : 0, id);
}
