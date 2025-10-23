import { Hono } from "hono";
import { createAuth } from "../lib/auth";

type Bindings = {
	DB: D1Database;
};

export const auth = new Hono<{ Bindings: Bindings }>();

// Handle all Better Auth requests
auth.on(["POST", "GET"], "/auth/**", async (c) => {
	const authInstance = createAuth(c.env.DB);
	return authInstance.handler(c.req.raw);
});
