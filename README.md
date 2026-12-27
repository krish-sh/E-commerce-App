# OnePick

A full-stack e-commerce web app built with the MERN stack. Customers can browse and search products, manage a cart and place orders. Admins get their own dashboard to manage products and track every order.

The UI is mobile first: cards and a drawer menu on phones, a full navbar and tables on larger screens.

> **Live demo:** _add your link here_
> **Screenshots:** _add 3 or 4 images here (home, product page, cart, admin dashboard)_

---

## Features

### Customers

- Register, login and logout with JWT authentication
- Browse products with **search, category filter, sorting and pagination**
- Product detail page with a quantity picker and stock status (in stock, low stock, out of stock)
- **Cart:** add items, change quantity, remove items, live totals, and a cart badge in the navbar
- **Checkout and order history**
- Loading skeletons on every page, and toast notifications for feedback
- Logged-in users are kept out of the login and register pages, and guests are redirected away from private pages

### Admin

- Role-based access: only users with the `admin` role can reach the admin area
- **Product dashboard:** search, filter by category and paginate all products
- **Add product** with an image hosted on Cloudinary
- **Edit product** (name, price, category, quantity) and **delete product** with a confirmation dialog
- **Orders page:** filter orders by status, see which items to send (product name, category and quantity), and update an order's status

### Order status flow

```
pending → processing → shipped → delivered
   └────────┴──→ cancelled
```

---

## Tech stack

| Layer      | Technology                                                       |
| ---------- | ---------------------------------------------------------------- |
| Frontend   | React (Vite), React Router, Tailwind CSS, Axios, react-hot-toast |
| Backend    | Node.js, Express                                                 |
| Database   | MongoDB with Mongoose                                            |
| Validation | Zod                                                              |
| Auth       | JSON Web Tokens, bcrypt                                          |
| Images     | Cloudinary                                                       |

---

## Project structure

```
onepick/
├── client/                  # React frontend
│   └── src/
│       ├── api/             # axios instance
│       ├── components/      # pages and UI components
│       ├── Context/         # Auth, Cart and PageLoading contexts
│       ├── hooks/           # reusable hooks (add to cart, add item)
│       └── layout/          # shop layout with navbar and footer
└── server/                  # Express API
    ├── config/              # database connection
    ├── controllers/         # user, product, cart and order logic
    ├── middleware/          # token check, admin check, validator, error handler
    ├── models/              # User, Product, Cart, Order
    ├── routes/
    ├── utils/               # ApiError and helpers
    └── validator/           # Zod schemas
```

---

## Getting started

### Prerequisites

- Node.js 18 or newer
- A MongoDB database (local or MongoDB Atlas)
- A Cloudinary account (for product images)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd onepick
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

Start it:

```bash
npm run dev
```

### 3. Set up the frontend

```bash
cd ../client
npm install
npm run dev
```

The app opens at `http://localhost:5173`.

In development, Vite proxies `/api` requests to the backend, so the frontend never calls `localhost:4000` directly. Check `client/vite.config.js`:

```js
server: {
  proxy: { "/api": "http://127.0.0.1:4000" },
},
```

Leave `VITE_API_URL` unset in development. For a deployed frontend, set it to your backend URL.

### 4. Create an admin user

Register a normal account in the app, then open the `users` collection in MongoDB (Compass or Atlas) and change that user's `role` from `"user"` to `"admin"`. Log in again to see the admin area.

---

## API overview

All protected routes need the header `Authorization: Bearer <token>`.

### Auth

| Method | Endpoint             | Description                |
| ------ | -------------------- | -------------------------- |
| POST   | `/api/user/register` | Create an account          |
| POST   | `/api/user/login`    | Log in and receive a token |
| POST   | `/api/user/logout`   | Log out                    |
| GET    | `/profile`           | Get the logged-in user     |

### Products (public)

| Method | Endpoint            | Description                                                         |
| ------ | ------------------- | ------------------------------------------------------------------- |
| GET    | `/api/products`     | List products. Query: `search`, `category`, `sort`, `page`, `limit` |
| GET    | `/api/products/:id` | Get one product                                                     |

`sort` accepts `newest`, `oldest`, `priceLow` and `priceHigh`.

### Cart (logged in)

| Method | Endpoint                              | Description              |
| ------ | ------------------------------------- | ------------------------ |
| GET    | `/api/cart`                           | Get the cart with totals |
| POST   | `/api/cart/add-item`                  | Add a product            |
| PATCH  | `/api/cart/update-quantity`           | Set an item's quantity   |
| DELETE | `/api/cart/delete-product/:productId` | Remove an item           |

### Orders

| Method | Endpoint                     | Access | Description                                   |
| ------ | ---------------------------- | ------ | --------------------------------------------- |
| POST   | `/api/order/place`           | User   | Place an order from the cart                  |
| GET    | `/api/order/history`         | User   | The user's past orders                        |
| GET    | `/api/order/admin/allOrders` | Admin  | All orders, with status filter and pagination |
| PATCH  | `/api/order/admin/:id`       | Admin  | Update an order's status                      |

### Admin products

| Method | Endpoint                   | Description      |
| ------ | -------------------------- | ---------------- |
| POST   | `/admin/addProduct`        | Add a product    |
| PATCH  | `/admin/editProduct/:id`   | Edit a product   |
| DELETE | `/admin/deleteProduct/:id` | Delete a product |

---

## Security and quality notes

- Passwords are hashed with bcrypt, and sessions use signed JWTs.
- Every request body is validated and cleaned with Zod before it reaches a controller. Unknown fields are stripped.
- Admin routes are protected on the server by role-checking middleware, in addition to the guarded routes in the React app.
- Product search escapes regex characters, query values are type-checked to block operator injection, sort options use an allow-list, and the page size is capped.
- Errors flow through one central error handler that returns consistent JSON.

---

## Possible improvements

- Payment gateway integration (for example Razorpay)
- Delivery address and phone number collected at checkout
- Product reviews and ratings
- Wishlist
- Email notifications when an order status changes
- Admin dashboard statistics (sales, low-stock alerts)

---

## Author

**Krish** — Full-stack developer

- Portfolio: [krishsharma-portfolio.vercel.app](https://krishsharma-portfolio.vercel.app)
- LinkedIn: [linkedin.com/in/krish-sharma-5a3823348](https://linkedin.com/in/krish-sharma-5a3823348)
- GitHub: [github.com/krish-sh](https://github.com/krish-sh)
