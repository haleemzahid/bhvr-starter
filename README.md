# BHVR - Full-Stack TypeScript Template 🦫

![cover](https://cdn.stevedylan.dev/ipfs/bafybeievx27ar5qfqyqyud7kemnb5n2p4rzt2matogi6qttwkpxonqhra4)

A modern, type-safe full-stack application template built with **Bun**, **Hono**, **Vite**, **React**, and **Cloudflare D1**.

![BHVR Stack](https://img.shields.io/badge/Stack-Bun%20%2B%20Hono%20%2B%20Vite%20%2B%20React%20%2B%20D1-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue)
![Cloudflare](https://img.shields.io/badge/Deployed%20on-Cloudflare%20Workers-orange)

## ✨ Features

- 🚀 **Full-Stack TypeScript** - End-to-end type safety from database to UI
- ⚡ **Blazing Fast** - Built with Bun for lightning-fast package management and runtime
- 🌐 **Edge Deployment** - Deploy to Cloudflare Workers for global edge performance
- 🗄️ **Database Included** - Cloudflare D1 SQLite database with migrations
- 🎨 **Modern UI** - React with TailwindCSS and shadcn/ui components
- 🔄 **Real-time Updates** - Optimistic UI updates with TanStack Query
- 📦 **Monorepo Structure** - Organized workspace with shared types
- 🛠️ **Developer Experience** - Hot reload, type checking, and excellent DX

## 🚀 Quick Start Guide

### Prerequisites

- [Bun](https://bun.sh) installed on your machine
- A [Cloudflare account](https://dash.cloudflare.com/sign-up) (free tier works perfectly)

### 1. 🔧 Cloudflare Account Setup

#### Create Your Cloudflare Account
1. Go to [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up)
2. Sign up with your email or GitHub account
3. Verify your email address

#### ⚠️ Enable the New Sidebar (Critical Step!)
1. After logging in, look for the **"Try the new sidebar"** toggle at the bottom left of your dashboard
2. **Turn it ON** - this gives you access to the new Workers dashboard interface
3. If you don't see the toggle, navigate directly to [dash.cloudflare.com/workers](https://dash.cloudflare.com/workers)

#### 🌐 Set Up Your Workers Domain
1. Navigate to **Workers & Pages** in the left sidebar
2. Click on the **"Workers"** tab
3. You'll see a prompt to create your `workers.dev` subdomain
4. Choose a unique subdomain name (e.g., `your-name-123.workers.dev`)
5. Click **"Set up"** to create your worker domain

> ⚠️ **Important**: You must complete this subdomain setup before deploying. This is a one-time setup per Cloudflare account and is required for deployments.

### 2. 📥 Clone and Install

```bash
# Clone this repository
git clone <your-repo-url>
cd bhvr-template

# Install dependencies
bun install
```

### 3. 🗄️ Set Up Your Database

```bash
# Login to Cloudflare (opens browser for authentication)
bunx wrangler login

# Create your D1 database (replace 'my-app-db' with your preferred name)
bunx wrangler d1 create my-app-db
```

After running the create command, you'll see output like this:
```
Created your new D1 database.

To access your new D1 Database in your Worker, add the following snippet to your configuration file:
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "my-app-db",
      "database_id": "12345678-1234-1234-1234-123456789abc"
    }
  ]
}
```

**Copy the `database_id`** from this output and update `wrangler.jsonc`:

```json
{
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "my-app-db",
      "database_id": "YOUR_DATABASE_ID_HERE"  // 👈 Replace with your actual ID
    }
  ]
}
```

```bash
# Create database schema (creates the todos table)
bunx wrangler d1 execute my-app-db --file=server/schema.sql --remote
```

### 4. 🚀 Deploy Your App

```bash
# Build and deploy to Cloudflare Workers
bun run deploy
```

🎉 **Your app will be live at**: `https://your-app-name.your-subdomain.workers.dev`

The deployed app includes:
- ✅ React frontend with todo functionality
- ✅ Hono API backend with full CRUD operations
- ✅ D1 SQLite database for data persistence
- ✅ Type-safe communication between frontend and backend

## 🛠️ Local Development

### Development Commands

```bash
# Start all development servers
bun run dev

# Or start individually:
bun run dev:client    # Frontend only (http://localhost:5173)
bun run dev:server    # Backend only (http://localhost:3000)
```

### Database Management

```bash
# Query your local database
bunx wrangler d1 execute my-app-db --command="SELECT * FROM todos"

# Query your remote database
bunx wrangler d1 execute my-app-db --command="SELECT * FROM todos" --remote

# Apply schema changes to remote database
bunx wrangler d1 execute my-app-db --file=server/schema.sql --remote
```

### Building

```bash
# Build everything
bun run build

# Build specific packages
bun run build:client
bun run build:server
```

## 📁 Project Architecture

```
bhvr-template/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── components/ui/     # shadcn/ui components
│   │   ├── routes/           # React Router pages
│   │   ├── lib/              # Utilities
│   │   └── assets/           # Static assets
│   ├── package.json
│   └── vite.config.ts
├── server/                    # Hono Backend
│   ├── src/
│   │   ├── index.ts          # Main API routes
│   │   └── client.ts         # Type-safe client generator
│   ├── schema.sql            # Database schema
│   ├── package.json
│   └── tsconfig.json
├── shared/                    # Shared Types
│   └── src/types/index.ts    # TypeScript definitions
├── wrangler.jsonc            # Cloudflare configuration
├── turbo.json               # Turborepo configuration
└── package.json             # Root workspace
```

## 🎨 Customizing Your App

### Adding New API Endpoints

1. **Add to server** (`server/src/index.ts`):
```typescript
app.get("/api/users", async (c) => {
  const { results } = await c.env.DB.prepare("SELECT * FROM users").all();
  return c.json({ users: results });
});
```

2. **Add shared types** (`shared/src/types/index.ts`):
```typescript
export type User = {
  id: number;
  name: string;
  email: string;
};
```

3. **Use in frontend**:
```typescript
import type { User } from "shared";

const { data: users } = useQuery({
  queryKey: ["users"],
  queryFn: async (): Promise<User[]> => {
    const res = await fetch("/api/users");
    return res.json();
  },
});
```

### Database Schema Changes

1. **Update schema** (`server/schema.sql`):
```sql
-- Add new table
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

2. **Apply to database**:
```bash
bunx wrangler d1 execute my-app-db --file=server/schema.sql --remote
```

### Adding UI Components

The template uses [shadcn/ui](https://ui.shadcn.com/) components:

```bash
# Navigate to client directory
cd client

# Add new shadcn/ui components
bunx shadcn-ui@latest add button
bunx shadcn-ui@latest add input
bunx shadcn-ui@latest add card
```

## 🚨 Troubleshooting

### Common Issues

#### 1. "Workers.dev subdomain not registered"
- Go to [dash.cloudflare.com/workers](https://dash.cloudflare.com/workers)
- Set up your workers.dev subdomain
- Make sure you've enabled the new sidebar

#### 2. "Database not found"
- Ensure you've created the D1 database: `bunx wrangler d1 create my-app-db`
- Check the database ID in `wrangler.jsonc` matches your created database
- Run the schema: `bunx wrangler d1 execute my-app-db --file=server/schema.sql --remote`

#### 3. "Build errors"
- Run `bun install` to ensure all dependencies are installed
- Check TypeScript errors: `bun run type-check`
- Clear build cache: `rm -rf node_modules/.cache`

#### 4. "Cannot find module 'shared'"
- The shared package needs to be built first
- Run `bun run build` from the root directory
- Or run `bun run postinstall` to build shared dependencies

### Getting Help

- Check [Cloudflare Workers docs](https://developers.cloudflare.com/workers/)
- Review [Hono documentation](https://hono.dev/)
- Visit [BHVR documentation](https://bhvr.dev)

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `bun run dev` | Start all development servers |
| `bun run build` | Build all packages |
| `bun run deploy` | Deploy to Cloudflare Workers |
| `bun run lint` | Run linting across all packages |
| `bun run type-check` | Run TypeScript type checking |

## 📊 Tech Stack Details

### Frontend (Client)
- **React 19** - Latest React with concurrent features
- **Vite** - Lightning fast build tool
- **TanStack Router** - Type-safe routing
- **TanStack Query** - Server state management
- **TailwindCSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible components

### Backend (Server)
- **Hono** - Ultrafast web framework
- **TypeScript** - Full type safety
- **Cloudflare Workers** - Edge runtime
- **Cloudflare D1** - SQLite at the edge

### Developer Experience
- **Bun** - Fast package manager and runtime
- **Turborepo** - Monorepo build system
- **TypeScript** - End-to-end type safety
- **ESLint** - Code linting

## 🌐 Environment Variables

### Development
Create `.env.local` in the client directory for development variables:
```env
VITE_API_URL=http://localhost:3000/api
```

### Production
Set environment variables in Cloudflare:
```bash
# Set secrets for production
bunx wrangler secret put DATABASE_URL
bunx wrangler secret put JWT_SECRET

# Set regular environment variables
bunx wrangler env put ENVIRONMENT production
```

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## ⭐ Show Your Support

If this template helped you build something awesome, give it a star! ⭐

## 📚 Learn More

- [Bun Documentation](https://bun.sh/docs)
- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://react.dev/learn)
- [Hono Documentation](https://hono.dev/docs)
- [Cloudflare Workers Documentation](https://developers.cloudflare.com/workers/)
- [Cloudflare D1 Documentation](https://developers.cloudflare.com/d1/)
- [TanStack Query Documentation](https://tanstack.com/query/latest)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

---

**Built with ❤️ using the BHVR stack**