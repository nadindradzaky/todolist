export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: string;
  priority: 'low' | 'medium' | 'high';
}

export type TodoInput = Omit<Todo, 'id' | 'created_at'>;
