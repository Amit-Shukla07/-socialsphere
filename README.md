# ConnectHub

A production-oriented MERN social platform with authentication, posts, comments, likes, follows, search, notifications, and an admin dashboard.

## Tech stack

| Layer    | Stack                                              |
|----------|----------------------------------------------------|
| Frontend | React, React Router, Tailwind CSS, Axios, Context API |
| Backend  | Node.js, Express, MongoDB, Mongoose, JWT, bcrypt, Zod |
| Tooling  | Vite, Nodemon, Helmet, CORS, Rate limiting         |

## Project structure

```
FreeL/
├── client/                 # React SPA
│   └── src/
│       ├── assets/
│       ├── components/     # common, layout, ui
│       ├── pages/          # Auth, Feed, Profile, Admin
│       ├── hooks/
│       ├── services/       # API layer (axios)
│       ├── context/
│       ├── routes/
│       ├── utils/
│       ├── styles/
│       └── constants/
├── server/                 # Express API
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/           # Business logic
│   ├── validations/
│   ├── utils/
│   └── database/
└── docs/
    └── API.md
```

## Architecture overview

### Backend (Route → Controller → Service → Model)

- **Routes** — HTTP endpoints only
- **Controllers** — Parse request, call services, return standardized responses
- **Services** — Business rules (follow logic, feed composition, notifications)
- **Models** — Mongoose schemas only
- **Validations** — Zod schemas in `validations/`
- **Middleware** — Auth, roles, centralized errors

### Frontend

- **services/** — Axios API calls (no fetch scattered in components)
- **context/** — Auth and theme state
- **pages/** — Route-level screens
- **components/** — Reusable UI and feature blocks
- **routes/** — Protected, guest, and admin route guards

### Key decisions

1. **Monorepo-style folders** (`client` + `server`) — simple deployment and clear ownership for freelancing handoff.
2. **JWT Bearer tokens** — standard SPA pattern; stored client-side with axios interceptors.
3. **Context API over Redux** — sufficient for auth/theme without extra boilerplate.
4. **Feed algorithm** — posts from the current user plus users they follow (scalable baseline before recommendation engines).
5. **Notifications as documents** — easy to extend; unread count endpoint for navbar badge.
6. **Zod validation** — type-safe, readable schemas separate from controllers.
7. **Dark/light mode** — `class` strategy on `document.documentElement` with persisted preference.

## Prerequisites

- Node.js 18+
- MongoDB Atlas cluster or local MongoDB instance

## Environment setup

### Server

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/connecthub
JWT_SECRET=your_long_random_secret
JWT_EXPIRES_IN=7d
```

### Client

```bash
cd client
cp .env.example .env
```

```env
VITE_API_URL=http://localhost:5000/api
```

## Run locally

**Terminal 1 — API**

```bash
cd server
npm install
npm run dev
```

**Terminal 2 — Client**

```bash
cd client
npm install
npm run dev
```

- Frontend: http://localhost:5173
- API: http://localhost:5000/api/health

## Create an admin user

1. Register through the app.
2. In MongoDB Atlas (or Compass), update the user:

```js
db.users.updateOne(
  { email: "you@example.com" },
  { $set: { role: "admin" } }
)
```

3. Log out and log back in to refresh the session role.

## Production deployment

### Backend

1. Set `NODE_ENV=production`
2. Configure `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL` (your deployed frontend URL)
3. Deploy to Render, Railway, Fly.io, or similar
4. Ensure MongoDB Atlas allows your server IP (or `0.0.0.0/0` for managed hosts)

### Frontend

1. Set `VITE_API_URL` to your deployed API base (e.g. `https://api.example.com/api`)
2. Run `npm run build`
3. Deploy `client/dist` to Vercel, Netlify, or static hosting

### Security checklist

- Use a strong `JWT_SECRET`
- Restrict CORS `CLIENT_URL` to your real domain
- Enable MongoDB Atlas IP allowlisting
- Serve the API over HTTPS

## API documentation

See [docs/API.md](./docs/API.md) for endpoint reference, payloads, and auth headers.

## Features

- Signup / login / logout with JWT
- User profiles and edit profile
- Create posts (text + optional image URL)
- Personalized feed
- Like / unlike posts
- Comments on posts
- Follow / unfollow users
- User search
- Notifications (like, comment, follow)
- Admin dashboard (stats + recent users)
- Responsive UI with dark/light mode

## Scripts

| Location | Command        | Description        |
|----------|----------------|--------------------|
| server   | `npm run dev`  | Nodemon API server |
| server   | `npm start`    | Production API     |
| client   | `npm run dev`  | Vite dev server    |
| client   | `npm run build`| Production build   |

## License

Private — client deliverable.
