# CRUD Project

A simple REST API to create, read, update and delete users, with a small web page.

## Requirements

- [Node.js](https://nodejs.org)
- [PostgreSQL](https://www.postgresql.org/download/)

## Installation

```bash
npm install
```

Copy `.env.example` to `.env` and set your database password:

```
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/mydb"
PORT=3000
```

Create the table and the Prisma client:

```bash
npx prisma migrate deploy
npx prisma generate
```

## Run

```bash
npm run dev
```

Open http://localhost:3000

## API

| Method | URL | Description |
|--------|-----|-------------|
| POST | /users | Create a user |
| GET | /users | Get all users |
| GET | /users/:id | Get one user |
| PUT | /users/:id | Update a user |
| DELETE | /users/:id | Delete a user |

## Built with

Node.js, Express, Prisma, PostgreSQL, bcryptjs
