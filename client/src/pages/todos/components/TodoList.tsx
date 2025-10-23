import { TodoItem } from "./TodoItem";
import type { Todo } from "shared";

interface TodoListProps {
	todos: Todo[];
	onToggle: (todo: Todo) => void;
	onDelete: (id: number) => void;
	isLoading?: boolean;
	updatingId?: number;
	deletingId?: number;
}

export function TodoList({
	todos,
	onToggle,
	onDelete,
	isLoading = false,
	updatingId,
	deletingId
}: TodoListProps) {
	if (isLoading) {
		return <p>Loading todos...</p>;
	}

	if (todos.length === 0) {
		return <p className="text-gray-500">No todos yet. Add one above!</p>;
	}

	return (
		<div className="space-y-2">
			{todos.map((todo) => (
				<TodoItem
					key={todo.id}
					todo={todo}
					onToggle={onToggle}
					onDelete={onDelete}
					isUpdating={updatingId === todo.id}
					isDeleting={deletingId === todo.id}
				/>
			))}
		</div>
	);
}