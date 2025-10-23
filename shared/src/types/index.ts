export type ApiResponse = {
  message: string;
  success: true;
}

// Auth Types
export type User = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export type Session = {
  id: string;
  userId: string;
  expiresAt: string;
  token: string;
}

export type AuthResponse = {
  user: User;
  session: Session;
  success: boolean;
}

export type SignUpRequest = {
  name: string;
  email: string;
  password: string;
}

export type SignInRequest = {
  email: string;
  password: string;
}

// Todo Types
export type Todo = {
  id: number;
  title: string;
  completed: boolean;
  user_id: string;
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
