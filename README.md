# CRUD project

A small REST API for users, with a simple page. You can create, read, update and delete users.

Built with Node.js, Express, Prisma and PostgreSQL.

## How to run

You need Node.js and a running PostgreSQL server.

1. Install the packages:

   ```
   npm install
   ```

2. Copy `.env.example` to `.env` and write your own database password in it.

3. Create the table and the Prisma client:

   ```
   npx prisma migrate deploy
   npx prisma generate
   ```

4. Start the server:

   ```
   npm run dev
   ```

5. Open http://localhost:3000

## API

| Method | Address | What it does | Success |
|---|---|---|---|
| POST | `/users` | creates a user (`email`, `name`, `password`) | 201 |
| GET | `/users` | returns all users | 200 |
| GET | `/users/:id` | returns one user | 200 |
| PUT | `/users/:id` | changes `email` and `name` | 200 |
| DELETE | `/users/:id` | deletes a user | 200 |

Errors come back as `{ "message": "..." }` with status 400, 404, 409 or 500.

Passwords are stored as bcrypt hashes and are never returned by the API. There is no login, so this project is for learning only.

## Files

| File | Job |
|---|---|
| `src/index.js` | starts the server |
| `src/user.router.js` | connects each address to a function |
| `src/user.controller.js` | reads the request and sends the response |
| `src/user.service.js` | works with the database |
| `prisma/schema.prisma` | describes the database table |
| `public/` | the page |
