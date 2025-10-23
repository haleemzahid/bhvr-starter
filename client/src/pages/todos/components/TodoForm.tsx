import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { CreateTodoRequest } from "shared";

interface TodoFormProps {
	onSubmit: (todo: CreateTodoRequest) => void;
	isLoading?: boolean;
}

export function TodoForm({ onSubmit, isLoading = false }: TodoFormProps) {
	const [newTodo, setNewTodo] = useState("");

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (newTodo.trim()) {
			onSubmit({ title: newTodo.trim() });
			setNewTodo("");
		}
	};

	return (
		<form onSubmit={handleSubmit} className="mb-4 flex gap-2">
			<input
				type="text"
				value={newTodo}
				onChange={(e) => setNewTodo(e.target.value)}
				placeholder="Add a new todo..."
				className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
				disabled={isLoading}
			/>
			<Button type="submit" disabled={isLoading || !newTodo.trim()}>
				{isLoading ? "Adding..." : "Add"}
			</Button>
		</form>
	);
}