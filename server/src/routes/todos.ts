import { Hono } from "hono";
import { authMiddleware } from "../middleware/auth";

type Bindings = {
	DB: D1Database;
};

type Variables = {
	user: {
		id: string;
		email: string;
		name: string;
	} | null;
	session: {
		id: string;
		userId: string;
		expiresAt: Date;
	} | null;
};

const todos = new Hono<{ Bindings: Bindings; Variables: Variables }>();

// Apply auth middleware to all routes
todos.use("/*", authMiddleware);

// Get all todos for the authenticated user
todos.get("/", async (c) => {
	try {
		const user = c.get("user");
		if (!user) {
			return c.json({ error: "Unauthorized", success: false }, 401);
		}

		const { results } = await c.env.DB.prepare(
			"SELECT * FROM todos WHERE user_id = ? ORDER BY created_at DESC"
		)
			.bind(user.id)
			.all();

		return c.json({ todos: results, success: true });
	} catch (error) {
		return c.json({ error: "Failed to fetch todos", success: false }, 500);
	}
});

// Create a new todo for the authenticated user
todos.post("/", async (c) => {
	try {
		const user = c.get("user");
		if (!user) {
			return c.json({ error: "Unauthorized", success: false }, 401);
		}

		const { title } = await c.req.json();

		if (!title) {
			return c.json({ error: "Title is required", success: false }, 400);
		}

		const { meta } = await c.env.DB.prepare(
			"INSERT INTO todos (title, user_id) VALUES (?, ?)"
		)
			.bind(title, user.id)
			.run();

		const todo = await c.env.DB.prepare(
			"SELECT * FROM todos WHERE id = ?"
		)
			.bind(meta.last_row_id)
			.first();

		return c.json({ todo, success: true }, 201);
	} catch (error) {
		return c.json({ error: "Failed to create todo", success: false }, 500);
	}
});

// Update a todo (only if it belongs to the authenticated user)
todos.put("/:id", async (c) => {
	try {
		const user = c.get("user");
		if (!user) {
			return c.json({ error: "Unauthorized", success: false }, 401);
		}

		const id = c.req.param("id");
		const { title, completed } = await c.req.json();

		const updates = [];
		const values = [];

		if (title !== undefined) {
			updates.push("title = ?");
			values.push(title);
		}

		if (completed !== undefined) {
			updates.push("completed = ?");
			values.push(completed);
		}

		if (updates.length === 0) {
			return c.json({ error: "No fields to update", success: false }, 400);
		}

		updates.push("updated_at = CURRENT_TIMESTAMP");
		values.push(user.id, id);

		await c.env.DB.prepare(
			`UPDATE todos SET ${updates.join(", ")} WHERE user_id = ? AND id = ?`
		)
			.bind(...values)
			.run();

		const todo = await c.env.DB.prepare(
			"SELECT * FROM todos WHERE id = ? AND user_id = ?"
		)
			.bind(id, user.id)
			.first();

		if (!todo) {
			return c.json({ error: "Todo not found", success: false }, 404);
		}

		return c.json({ todo, success: true });
	} catch (error) {
		return c.json({ error: "Failed to update todo", success: false }, 500);
	}
});

// Delete a todo (only if it belongs to the authenticated user)
todos.delete("/:id", async (c) => {
	try {
		const user = c.get("user");
		if (!user) {
			return c.json({ error: "Unauthorized", success: false }, 401);
		}

		const id = c.req.param("id");

		await c.env.DB.prepare(
			"DELETE FROM todos WHERE id = ? AND user_id = ?"
		)
			.bind(id, user.id)
			.run();

		return c.json({ success: true });
	} catch (error) {
		return c.json({ error: "Failed to delete todo", success: false }, 500);
	}
});

export { todos };