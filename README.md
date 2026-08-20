# MangaiMart — staging build

A test/staging clone of the MangaiMart boutique marketplace flow: browsing,
per-boutique chat, cart, and checkout.

Stack:
- **Frontend:** React 18 + Vite
- **Backend:** Java 21 + Spring Boot (REST API, no ORM — plain JDBC via `JdbcTemplate`)
- **Database:** SQLite (single file, `backend/mangaimart.db`, created and seeded automatically on first run)

## Prerequisites

- Java 21+ and Maven
- Node.js 18+ and npm

## 1. Run the backend

```bash
cd backend
mvn spring-boot:run
```

This starts the API on **http://localhost:8080**. On first run it creates
`mangaimart.db` in the `backend/` folder and seeds it with 5 boutiques and
8 products. Delete that file any time to reset the data.

API endpoints:

| Method | Path                        | Purpose                         |
|--------|-----------------------------|----------------------------------|
| GET    | `/api/boutiques`            | List boutiques                  |
| GET    | `/api/products?category=`   | List products, optional filter  |
| GET    | `/api/products/{id}`        | Single product                  |
| GET    | `/api/cart?sessionId=`      | Get cart                        |
| POST   | `/api/cart?sessionId=`      | Add item `{productId, size}`    |
| PUT    | `/api/cart/{id}?sessionId=` | Change qty `{delta}`            |
| DELETE | `/api/cart/{id}?sessionId=` | Remove item                     |
| GET    | `/api/chat/{boutiqueId}?sessionId=` | Chat history             |
| POST   | `/api/chat/{boutiqueId}?sessionId=` | Send message `{text}`, gets an auto-reply |
| POST   | `/api/orders?sessionId=`    | Place order, clears cart        |

## 2. Run the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Opens on **http://localhost:5173**. The Vite dev server proxies any
`/api/*` request to the backend on port 8080 (see `vite.config.js`), and CORS
on the backend is already configured to allow `localhost:5173`.

## Notes

- Cart, chat, and orders are keyed by a random session id generated in the
  browser and stored in `localStorage` — no login/auth is implemented, this
  is a staging build for testing the flow, not production-ready.
- Chat replies are simulated (randomly picked canned responses) rather than
  a real messaging backend.
- Payment is mocked — no real payment gateway is wired up.
"# shopping" 
