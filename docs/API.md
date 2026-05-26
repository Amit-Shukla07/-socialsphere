# ConnectHub API Documentation

Base URL: `http://localhost:5000/api` (development)

All protected routes require:

```
Authorization: Bearer <token>
```

## Response format

**Success**

```json
{
  "success": true,
  "message": "Success",
  "data": {}
}
```

**Error**

```json
{
  "success": false,
  "message": "Error description"
}
```

---

## Health

| Method | Endpoint      | Auth | Description   |
|--------|---------------|------|---------------|
| GET    | `/health`     | No   | API status    |

---

## Authentication

| Method | Endpoint           | Auth | Description        |
|--------|--------------------|------|--------------------|
| POST   | `/auth/register`   | No   | Create account     |
| POST   | `/auth/login`      | No   | Login              |
| POST   | `/auth/logout`     | Yes  | Logout (client clears token) |
| GET    | `/auth/me`         | Yes  | Current user       |

### Register body

```json
{
  "name": "Jane Doe",
  "username": "jane_doe",
  "email": "jane@example.com",
  "password": "password123"
}
```

### Login body

```json
{
  "email": "jane@example.com",
  "password": "password123"
}
```

---

## Users

| Method | Endpoint                  | Auth | Description          |
|--------|---------------------------|------|----------------------|
| GET    | `/users/search?q=`        | Yes  | Search users         |
| PATCH  | `/users/profile`          | Yes  | Update own profile   |
| GET    | `/users/:userId`          | Yes  | Get user profile     |
| POST   | `/users/:userId/follow`   | Yes  | Follow user          |
| DELETE | `/users/:userId/follow`   | Yes  | Unfollow user        |

### Update profile body

```json
{
  "name": "Jane Doe",
  "bio": "Product designer",
  "avatar": "https://example.com/avatar.jpg"
}
```

---

## Posts

| Method | Endpoint                 | Auth | Description              |
|--------|--------------------------|------|--------------------------|
| GET    | `/posts/feed`            | Yes  | Feed from self + following |
| POST   | `/posts`                 | Yes  | Create post              |
| GET    | `/posts/user/:userId`    | Yes  | Posts by user            |
| PATCH  | `/posts/:postId/like`    | Yes  | Toggle like              |
| DELETE | `/posts/:postId`         | Yes  | Delete post (owner/admin)|

### Create post body

```json
{
  "content": "Excited to share my latest project.",
  "image": ""
}
```

---

## Comments

| Method | Endpoint                      | Auth | Description     |
|--------|-------------------------------|------|-----------------|
| GET    | `/posts/:postId/comments`     | Yes  | List comments   |
| POST   | `/posts/:postId/comments`     | Yes  | Add comment     |

### Comment body

```json
{
  "text": "Great update!"
}
```

---

## Notifications

| Method | Endpoint                      | Auth | Description           |
|--------|-------------------------------|------|-----------------------|
| GET    | `/notifications`              | Yes  | List notifications    |
| GET    | `/notifications/unread-count` | Yes  | Unread count          |
| PATCH  | `/notifications/read`         | Yes  | Mark all as read      |

---

## Admin

| Method | Endpoint               | Auth  | Description      |
|--------|------------------------|-------|------------------|
| GET    | `/admin/dashboard`     | Admin | Platform stats   |

---

## Roles

- `user` — default role
- `admin` — access to admin dashboard

Promote a user in MongoDB:

```js
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```
