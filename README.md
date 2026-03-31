# Training Cart

A full-stack shopping cart training project with a React frontend and an Express/MongoDB backend. The app includes product browsing, category filtering, cart and wishlist flows, account management, password reset, and Stripe checkout.

## Tech Stack

- Frontend: React, React Router, Chakra UI, Axios
- Backend: Node.js, Express, Mongoose
- Database: MongoDB
- Payments: Stripe Checkout
- Auth helpers: JWT, bcryptjs, Google OAuth, Nodemailer

## Project Structure

```text
training-cart-priyanshi/
├── frontend/   # React application
├── backend/    # Express + MongoDB API
└── README.md
```

## Features

- Browse products and categories
- View single-product details
- Add and remove items from cart
- Manage wishlist items
- Register, login, Google login, and password reset
- Manage profile, addresses, and password
- Create orders and start Stripe checkout

## Prerequisites

- Node.js 18+ recommended
- npm
- MongoDB connection string
- Stripe account and API keys
- Gmail app password for reset-email flow

## Environment Variables

Create a `.env` file inside `backend/`:

```env
PORT=9000
MONGODB_URI=your_mongodb_connection_string
FRONTEND_URL=http://localhost:3000
JWT_SECRET_KEY=your_jwt_secret
JWTExpires=1d
APP_USER=your_gmail_address
APP_PASSWORD=your_gmail_app_password
STRIPE_SECRET_KEY=your_stripe_secret_key
ENV=development
```

Create a `.env` file inside `frontend/`:

```env
REACT_APP_BACKEND_URL=http://localhost:9000
REACT_APP_CLIENT_ID=your_google_oauth_client_id
REACT_APP_PUBLIC_KEY=your_stripe_publishable_key
```

## Installation

Install dependencies for both apps:

```bash
cd backend
npm install
```

```bash
cd frontend
npm install
```

## Running Locally

Start the backend:

```bash
cd backend
npm start
```

Start the frontend in a second terminal:

```bash
cd frontend
npm start
```

Frontend default URL: `http://localhost:3000`

Backend health check: `http://localhost:9000/health-check`

## Available Scripts

### Frontend

```bash
npm start
npm run build
```

### Backend

```bash
npm start
npm run server
npm run build
```

## API Areas

- `/api/auth`
- `/api/products`
- `/api/categories`
- `/api/users`
- `/api/carts`
- `/api/wishlists`
- `/api/payments`
- `/api/orders`

## Verification

- `frontend`: `npm run build` passes
- `frontend`: `npm test -- --watchAll=false` currently fails before running tests because Chakra UI cannot resolve `@chakra-ui/utils/context`

## Current Gaps To Be Aware Of

- The password reset flow currently relies on a reset link format, but the reset endpoint does not validate the token before changing the password.
- User routes currently expose full user documents and are not protected by authentication middleware.
- The default frontend test file is still the Create React App placeholder and does not match the current app.

## Notes

- The backend expects MongoDB collections for users, products, categories, orders, and wishlists.
- The Stripe checkout route currently uses configured shipping rate IDs that must exist in the connected Stripe account.
