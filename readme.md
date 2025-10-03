# Project Setup Instructions

## Clone Repository

```bash
git clone https://github.com/Prashant-S29/saleschat-round-1.git
cd saleschat-round-1
```

## Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   pnpm i
   ```

3. Compile TypeScript:

   ```bash
   npx tsc
   ```

4. Start the backend server:
   ```bash
   node dist/main.js
   ```

**Backend will run on port 3000**

---

## Frontend Setup

1. Navigate to the frontend directory (from project root):

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   pnpm i
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

---

## Quick Start (Separate Terminals)

### Terminal 1 - Backend

```bash
cd backend
pnpm i
npx tsc
node dist/main.js
```

### Terminal 2 - Frontend

```bash
cd frontend
pnpm i
pnpm dev
```

---