import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import beaver from "@/assets/beaver.svg";
import { Button } from "@/components/ui/button";
import { useMutation } from "@tanstack/react-query";
import { TodosPage } from "@/pages/todos";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import type { ApiResponse } from "shared";

export const Route = createFileRoute("/")({
	component: Index,
});

const SERVER_URL = import.meta.env.DEV ? "http://localhost:3000/api" : "/api";

function Index() {
	const [data, setData] = useState<ApiResponse | undefined>();

	const { mutate: sendRequest } = useMutation({
		mutationFn: async () => {
			try {
				const res = await fetch(`${SERVER_URL}/hello`);
				if (!res.ok) {
					console.log("Error fetching data");
					return;
				}
				const data: ApiResponse = await res.json();
				setData(data);
			} catch (error) {
				console.log(error);
			}
		},
	});

	return (
		<ProtectedRoute>
			<div className="max-w-2xl mx-auto flex flex-col gap-6 items-center justify-center min-h-screen p-4">
				<a
					href="https://github.com/stevedylandev/bhvr"
					target="_blank"
					rel="noopener"
				>
					<img
						src={beaver}
						className="w-16 h-16 cursor-pointer"
						alt="beaver logo"
					/>
				</a>
				<h1 className="text-5xl font-black">bhvr</h1>
				<h2 className="text-2xl font-bold">Bun + Hono + Vite + React + D1</h2>
				<p>A typesafe fullstack monorepo with database</p>

				<div className="flex items-center gap-4">
					<Button onClick={() => sendRequest()}>Call API</Button>
					<Button variant="secondary" asChild>
						<a target="_blank" href="https://bhvr.dev" rel="noopener">
							Docs
						</a>
					</Button>
				</div>

				{data && (
					<pre className="bg-gray-100 p-4 rounded-md">
						<code>
							Message: {data.message} <br />
							Success: {data.success.toString()}
						</code>
					</pre>
				)}

				{/* Todo Section */}
				<TodosPage />
			</div>
		</ProtectedRoute>
	);
}

export default Index;
