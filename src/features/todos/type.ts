export type TPriority = 'LOW' | 'HIGH' | 'MEDIUM';

export interface ITodo {
  title: string;
  priority: TPriority;
  date: Date;
  complete: boolean;
  id: string;
}

export interface ITodosResponse {
  data: {
    hasNextPage: boolean;
    nextPage: number;
    todos: ITodo[];
    totalTodos: number;
  };
  message: string;
  success: boolean;
}

export interface ITodoBody {
  title: string;
  completed: boolean;
  date: Date;
  priority: TPriority;
}
