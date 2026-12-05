# Authentication Basics API

A REST API built with Express, MongoDB, and Mongoose. It provides user registration and login, plus article CRUD endpoints.

## Requirements

- Node.js and npm
- MongoDB (local or hosted)

## Setup

Install dependencies:

```sh
npm install
```

Create a `.env` file in the project root:

```dotenv
PORT=3002
MONGODB_URL=mongodb://127.0.0.1:27017/authentication_basics
JWT_SECRET=replace-with-a-long-random-secret
```

`JWT_SECRET` is required. `PORT` defaults to `3002`. If `MONGODB_URL` is omitted, the local MongoDB URL shown above is used. Keep `.env` private; do not commit real credentials or secrets.

## Run

Start the server:

```sh
npm start
```

Start in development mode with automatic restarts:

```sh
npm run dev
```

The server connects to MongoDB before listening on the configured port.

## API

The default base URL is `http://localhost:3002`.

### Users

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/signup` | Register a user |
| `POST` | `/login` | Log in and receive a JWT |

Signup body:

```json
{
  "Name": "Jane Doe",
  "Email": "jane@example.com",
  "Password": "a-secure-password"
}
```

Login body:

```json
{
  "Email": "jane@example.com",
  "Password": "a-secure-password"
}
```

### Articles

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/articles` | Create an article |
| `GET` | `/articles` | List articles; accepts `page` and `limit` query parameters |
| `GET` | `/articles/:id` | Get an article by its MongoDB ID |
| `PUT` | `/articles/:id` | Update one or more article fields |
| `DELETE` | `/articles/:id` | Delete an article |

Create article body:

```json
{
  "Title": "An article title",
  "Content": "The article content must be at least twenty characters.",
  "Author": "Jane Doe"
}
```

`Author` is optional and defaults to `Guest`. Article titles must be at least five characters and content at least twenty characters.

## Project layout

```text
index.js                 Server startup and database connection
src/
  Config/                Database connection
  Controllers/           Request handlers
  Middlewares/           Logging and error handling
  Models/                Mongoose models
  Routes/                Express routes
  Utils/                 Password hashing helpers
  Validators/             Request validation middleware
```

There is currently no automated test suite configured; `npm test` is a placeholder.
