export type ApiResponse = {
  message: string;
  success: true;
}

export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}

export type TodosResponse = {
  todos: Todo[];
  success: boolean;
}

export type TodoResponse = {
  todo: Todo;
  success: boolean;
}

export type CreateTodoRequest = {
  title: string;
}

export type UpdateTodoRequest = {
  title?: string;
  completed?: boolean;
}
