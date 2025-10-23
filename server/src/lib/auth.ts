import { betterAuth } from "better-auth";
import { d1Adapter } from "better-auth/adapters/d1";

type Bindings = {
	DB: D1Database;
};

export function createAuth(db: D1Database) {
	return betterAuth({
		database: d1Adapter(db),
		emailAndPassword: {
			enabled: true,
			requireEmailVerification: false,
		},
		trustedOrigins: [
			"http://localhost:5173",
			"http://localhost:3000",
			"http://127.0.0.1:5173",
			"http://127.0.0.1:3000",
		],
	});
}

export type Auth = ReturnType<typeof createAuth>;
