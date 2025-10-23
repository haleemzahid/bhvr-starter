import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TodoForm } from "./components/TodoForm";
import { TodoList } from "./components/TodoList";
import type { Todo, TodosResponse, CreateTodoRequest, UpdateTodoRequest } from "shared";

const SERVER_URL = import.meta.env.DEV ? "http://localhost:3000/api" : "/api";

export function TodosPage() {
	const [updatingId, setUpdatingId] = useState<number | undefined>();
	const [deletingId, setDeletingId] = useState<number | undefined>();
	const queryClient = useQueryClient();

	// Fetch todos
	const { data: todosData, isLoading } = useQuery({
		queryKey: ["todos"],
		queryFn: async (): Promise<TodosResponse> => {
			const res = await fetch(`${SERVER_URL}/todos`);
			if (!res.ok) throw new Error("Failed to fetch todos");
			return res.json();
		},
	});

	// Create todo mutation
	const createTodo = useMutation({
		mutationFn: async (todoData: CreateTodoRequest) => {
			const res = await fetch(`${SERVER_URL}/todos`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(todoData),
			});
			if (!res.ok) throw new Error("Failed to create todo");
			return res.json();
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["todos"] });
		},
	});

	// Update todo mutation
	const updateTodo = useMutation({
		mutationFn: async ({ id, ...updates }: UpdateTodoRequest & { id: number }) => {
			setUpdatingId(id);
			const res = await fetch(`${SERVER_URL}/todos/${id}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(updates),
			});
			if (!res.ok) throw new Error("Failed to update todo");
			return res.json();
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["todos"] });
			setUpdatingId(undefined);
		},
		onError: () => {
			setUpdatingId(undefined);
		},
	});

	// Delete todo mutation
	const deleteTodo = useMutation({
		mutationFn: async (id: number) => {
			setDeletingId(id);
			const res = await fetch(`${SERVER_URL}/todos/${id}`, {
				method: "DELETE",
			});
			if (!res.ok) throw new Error("Failed to delete todo");
			return res.json();
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["todos"] });
			setDeletingId(undefined);
		},
		onError: () => {
			setDeletingId(undefined);
		},
	});

	const handleCreateTodo = (todoData: CreateTodoRequest) => {
		createTodo.mutate(todoData);
	};

	const handleToggleTodo = (todo: Todo) => {
		updateTodo.mutate({ id: todo.id, completed: !todo.completed });
	};

	const handleDeleteTodo = (id: number) => {
		deleteTodo.mutate(id);
	};

	return (
		<div className="w-full max-w-md">
			<h3 className="text-xl font-bold mb-4">Todo List</h3>

			<TodoForm
				onSubmit={handleCreateTodo}
				isLoading={createTodo.isPending}
			/>

			<TodoList
				todos={todosData?.todos || []}
				onToggle={handleToggleTodo}
				onDelete={handleDeleteTodo}
				isLoading={isLoading}
				updatingId={updatingId}
				deletingId={deletingId}
			/>
		</div>
	);
}