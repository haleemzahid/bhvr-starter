import { Button } from "@/components/ui/button";
import type { Todo } from "shared";

interface TodoItemProps {
	todo: Todo;
	onToggle: (todo: Todo) => void;
	onDelete: (id: number) => void;
	isUpdating?: boolean;
	isDeleting?: boolean;
}

export function TodoItem({
	todo,
	onToggle,
	onDelete,
	isUpdating = false,
	isDeleting = false
}: TodoItemProps) {
	return (
		<div className="flex items-center gap-3 p-3 border rounded-md bg-white">
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => onToggle(todo)}
				disabled={isUpdating}
				className="w-4 h-4"
			/>
			<span
				className={`flex-1 ${
					todo.completed
						? "line-through text-gray-500"
						: "text-gray-900"
				}`}
			>
				{todo.title}
			</span>
			<Button
				variant="secondary"
				size="sm"
				onClick={() => onDelete(todo.id)}
				disabled={isDeleting}
			>
				{isDeleting ? "Deleting..." : "Delete"}
			</Button>
		</div>
	);
}