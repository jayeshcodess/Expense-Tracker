# Expense Tracker

A full-stack expense tracking application with React frontend and Express backend, using TypeScript, PostgreSQL, and Prisma.

## Project Architecture

This is a monorepo structure:
- **Backend** (Express API): `/src` - REST API server
- **Frontend** (React): `/client` - Will be created separately with Vite/CRA

## Backend Setup

### 1. Initialize the Project

```bash
# Create project directory
mkdir expense-tracker
cd expense-tracker

# Initialize npm project
npm init -y
```

### 2. Install Backend Dependencies

#### Production Dependencies
```bash
npm install express @prisma/client cors
```

#### Development Dependencies
```bash
npm install -D typescript @types/node @types/express @types/pg @types/cors prisma
```

### 3. Configure TypeScript

```bash
# Initialize TypeScript configuration
npx tsc --init
```

Update `tsconfig.json` with the following configuration:
- **module**: `nodenext` - for modern Node.js ES modules
- **target**: `esnext` - latest JavaScript features
- **strict**: `true` - enable all strict type-checking options
- **sourceMap**: `true` - generate source maps for debugging
- **declaration**: `true` - generate `.d.ts` files

Add `"type": "module"` to `package.json` to enable ES modules.

### 4. Setup Prisma

```bash
# Initialize Prisma
npx prisma init
```

This creates:
- `prisma/schema.prisma` - Prisma schema file
- `.env` - Environment variables file with DATABASE_URL

### 5. Configure Database Connection

Update `.env` file with your PostgreSQL connection string:
```
DATABASE_URL="postgresql://username:password@localhost:5432/expense_tracker?schema=public"
```

### 6. Setup CORS

Install and configure CORS to allow frontend communication:
```bash
npm install cors
npm install -D @types/cors
```

## Tech Stack

### Backend
- **Framework**: Express.js 5.x
- **Language**: TypeScript 5.x
- **Database**: PostgreSQL
- **ORM**: Prisma 7.x
- **Middleware**: CORS for cross-origin requests
- **Runtime**: Node.js

### Frontend (To be setup)
- **Framework**: React with TypeScript
- **Build Tool**: Vite (recommended) or Create React App
- **Routing**: React Router
- **State Management**: Context API / Redux (TBD)
- **HTTP Client**: Axios / Fetch API

## Backend Structure

```
expense-tracker/
├── src/
│   ├── app.ts              # Express app configuration
│   ├── routes/             # API route handlers
│   │   └── index.ts        # Main router
│   ├── controllers/        # Business logic
│   ├── services/           # Data access layer
│   ├── types/              # TypeScript type definitions
│   └── config/             # Configuration files
├── prisma/
│   └── schema.prisma       # Database schema
├── server.ts               # Entry point
├── package.json
├── tsconfig.json
└── .env
```

## Dependencies

### Production
- `express` - Fast, unopinionated web framework
- `@prisma/client` - Auto-generated database client
- `cors` - Enable CORS for frontend communication

### Development
- `typescript` - TypeScript compiler
- `@types/node` - Node.js type definitions
- `@types/express` - Express type definitions
- `@types/pg` - PostgreSQL type definitions
- `@types/cors` - CORS type definitions
- `prisma` - Prisma CLI and development tools

## Next Steps

### Backend
1. Define your database schema in `prisma/schema.prisma`
2. Run `npx prisma migrate dev` to create and apply migrations
3. Generate Prisma Client with `npx prisma generate`
4. Create API endpoints for expenses (CRUD operations)
5. Add authentication middleware (optional)

### Frontend
1. Create React app: `npm create vite@latest client -- --template react-ts`
2. Setup React Router for navigation
3. Create components for Dashboard, Expenses list, Add/Edit forms
4. Connect to backend API
5. Implement state management
