import { create } from 'zustand';
import {
  addTodo as persistTodo,
  deleteTodo as removePersistedTodo,
  getAllTodos,
  initDatabase,
  toggleTodo as togglePersistedTodo,
  updateTodo as updatePersistedTodo,
} from '@/lib/database';
import { Todo, TodoInput } from '@/types/todo';

type TodoFilter = 'all' | 'active' | 'completed';

interface TodoStore {
  todos: Todo[];
  filter: TodoFilter;
  initialize: () => void;
  setFilter: (filter: TodoFilter) => void;
  add: (input: TodoInput) => void;
  update: (id: number, input: Partial<TodoInput>) => void;
  toggle: (id: number, completed: boolean) => void;
  remove: (id: number) => void;
}

function refreshTodos(): Todo[] {
  try {
    return getAllTodos();
  } catch (error) {
    console.error('Failed to load todos:', error);
    return [];
  }
}

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [],
  filter: 'all',
  initialize: () => {
    try {
      initDatabase();
    } catch (error) {
      console.error('Failed to initialize todo database:', error);
    }
    set({ todos: refreshTodos() });
  },
  setFilter: (filter) => set({ filter }),
  add: (input) => {
    persistTodo(input);
    set({ todos: refreshTodos() });
  },
  update: (id, input) => {
    updatePersistedTodo(id, input);
    set({ todos: refreshTodos() });
  },
  toggle: (id, completed) => {
    togglePersistedTodo(id, completed);
    set({ todos: refreshTodos() });
  },
  remove: (id) => {
    removePersistedTodo(id);
    set({ todos: refreshTodos() });
  },
}));