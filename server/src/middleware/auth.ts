import { createMiddleware } from "hono/factory";
import { createAuth } from "../lib/auth";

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

export const authMiddleware = createMiddleware<{
	Bindings: Bindings;
	Variables: Variables;
}>(async (c, next) => {
	const authInstance = createAuth(c.env.DB);
	const session = await authInstance.api.getSession({ headers: c.req.raw.headers });

	if (!session) {
		return c.json({ error: "Unauthorized", success: false }, 401);
	}

	c.set("user", session.user);
	c.set("session", session.session);

	await next();
});
