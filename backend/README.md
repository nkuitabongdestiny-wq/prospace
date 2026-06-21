# PropSpace — Backend

Node.js + Express + MongoDB REST API for the PropSpace property listing platform.

## Architecture

The backend follows a strict three-layer separation as required by the project spec:

```
routes/        -> Routes Layer: path matching, middleware wiring, delegation only
controllers/   -> Controller/Service Layer: business logic, validation rules, transformations
models/        -> Data Repository Layer: Mongoose schemas, direct DB interaction
middleware/    -> auth guard, centralized error handler, express-validator rule sets
utils/         -> JWT helper, custom ApiError class
config/        -> MongoDB connection
```

## Setup

```bash
cd backend
npm install
cp .env.example .env
# edit .env: set MONGO_URI to your MongoDB connection string, and a real JWT_SECRET
npm run dev
```

The API runs on `http://localhost:5000` by default. Health check: `GET /api/health`.

## Environment variables

| Variable | Description |
|---|---|
| `PORT` | Port the server listens on (default 5000) |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign JWTs — use a long random string in production |
| `JWT_EXPIRES_IN` | Token lifetime (default `7d`) |
| `CLIENT_ORIGIN` | Allowed CORS origin for the frontend |

## API Reference

### Auth — `/api/auth`
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/register` | No | Create account (password salted & hashed) |
| POST | `/login` | No | Authenticate, returns JWT |
| GET | `/me` | Yes | Get current authenticated user |

### Users — `/api/users`
| Method | Route | Auth | Description |
|---|---|---|---|
| PUT | `/me` | Yes | Update username / phone / avatar URL |
| PUT | `/me/password` | Yes | Change password (requires current password) |

### Properties — `/api/properties`
| Method | Route | Auth | Description |
|---|---|---|---|
| GET | `/` | No | Public feed. Query params: `city`, `minPrice`, `maxPrice`, `propertyType` |
| GET | `/mine` | Yes | Listings owned by the current user |
| GET | `/:id` | No | Single property detail |
| POST | `/` | Yes | Create a listing (owner = current user) |
| PUT | `/:id` | Yes | Update — blocked with `403` if not the owner |
| DELETE | `/:id` | Yes | Delete — blocked with `403` if not the owner |

## Status code mapping

- `200` / `201` — success
- `400` — validation failure / malformed payload / duplicate email or username
- `401` — missing, invalid, or expired token; wrong login credentials
- `403` — valid token, but not the resource owner
- `404` — resource or route does not exist

## Security notes

- Passwords are salted and hashed with bcrypt before storage; the password field is excluded from query results by default (`select: false`).
- Every property mutation re-checks `property.owner` against the authenticated user's id server-side — the client's claim of ownership is never trusted.
- JWTs are verified on every protected route via the `protect` middleware; expired/invalid tokens are rejected with `401`.
