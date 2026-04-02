export type TodoStatus = 'started' | 'not_started';

export interface Todo {
  id: string;
  title: string;
  description: string;
  status: TodoStatus;
  createdAt: Date;
}

export type FilterType = 'all' | 'completed' | 'not_completed';