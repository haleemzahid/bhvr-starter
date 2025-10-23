import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useSession, signOut } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { LogOut, User } from "lucide-react";

function RootLayout() {
	const { data: session } = useSession();

	return (
		<>
			{session && (
				<nav className="border-b bg-background">
					<div className="container mx-auto flex h-16 items-center justify-between px-4">
						<div className="flex items-center gap-6">
							<Link to="/" className="text-lg font-bold">
								BHVR Todos
							</Link>
						</div>

						<div className="flex items-center gap-4">
							<div className="flex items-center gap-2 text-sm">
								<User className="h-4 w-4" />
								<span>{session.user.name}</span>
							</div>
							<Button
								variant="outline"
								size="sm"
								onClick={() => signOut()}
							>
								<LogOut className="h-4 w-4" />
								Sign Out
							</Button>
						</div>
					</div>
				</nav>
			)}
			<Outlet />
			<TanStackRouterDevtools />
		</>
	);
}

export const Route = createRootRoute({
	component: RootLayout,
});
