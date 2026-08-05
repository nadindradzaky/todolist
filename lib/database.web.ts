import { Todo, TodoInput } from '@/types/todo';

// Web implementation using localStorage
let todos: Todo[] = [];

const STORAGE_KEY = 'todolist_todos';

function loadTodos(): void {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    todos = stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.warn('Failed to load todos from localStorage:', error);
    todos = [];
  }
}

function saveTodos(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos to localStorage:', error);
  }
}

export function initDatabase(): void {
  loadTodos();
}

export function getAllTodos(): Todo[] {
  loadTodos();
  return todos.sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export function addTodo(input: TodoInput): number {
  loadTodos();
  const id =
    todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;
  const newTodo: Todo = {
    ...input,
    id,
    created_at: new Date().toISOString(),
    completed: input.completed || false,
  };
  todos.push(newTodo);
  saveTodos();
  return id;
}

export function updateTodo(id: number, input: Partial<TodoInput>): void {
  loadTodos();
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    Object.assign(todo, input);
    saveTodos();
  }
}

export function deleteTodo(id: number): void {
  loadTodos();
  todos = todos.filter((t) => t.id !== id);
  saveTodos();
}

export function getTodo(id: number): Todo | undefined {
  loadTodos();
  return todos.find((t) => t.id === id);
}
