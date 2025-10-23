import { Hono } from "hono";

type Bindings = {
	DB: D1Database;
};

const todos = new Hono<{ Bindings: Bindings }>();

// Get all todos
todos.get("/", async (c) => {
	try {
		const { results } = await c.env.DB.prepare(
			"SELECT * FROM todos ORDER BY created_at DESC"
		).all();

		return c.json({ todos: results, success: true });
	} catch (error) {
		return c.json({ error: "Failed to fetch todos", success: false }, 500);
	}
});

// Create a new todo
todos.post("/", async (c) => {
	try {
		const { title } = await c.req.json();

		if (!title) {
			return c.json({ error: "Title is required", success: false }, 400);
		}

		const { meta } = await c.env.DB.prepare(
			"INSERT INTO todos (title) VALUES (?)"
		).bind(title).run();

		const todo = await c.env.DB.prepare(
			"SELECT * FROM todos WHERE id = ?"
		).bind(meta.last_row_id).first();

		return c.json({ todo, success: true }, 201);
	} catch (error) {
		return c.json({ error: "Failed to create todo", success: false }, 500);
	}
});

// Update a todo
todos.put("/:id", async (c) => {
	try {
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
		values.push(id);

		await c.env.DB.prepare(
			`UPDATE todos SET ${updates.join(", ")} WHERE id = ?`
		).bind(...values).run();

		const todo = await c.env.DB.prepare(
			"SELECT * FROM todos WHERE id = ?"
		).bind(id).first();

		return c.json({ todo, success: true });
	} catch (error) {
		return c.json({ error: "Failed to update todo", success: false }, 500);
	}
});

// Delete a todo
todos.delete("/:id", async (c) => {
	try {
		const id = c.req.param("id");

		await c.env.DB.prepare("DELETE FROM todos WHERE id = ?").bind(id).run();

		return c.json({ success: true });
	} catch (error) {
		return c.json({ error: "Failed to delete todo", success: false }, 500);
	}
});

export { todos };