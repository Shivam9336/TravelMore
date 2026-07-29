# TravelMore 🏡

TravelMore is a full-stack hotel and resort booking web application inspired by Airbnb. Users can browse property listings, filter them by category, view details, sign up/log in, create and manage their own listings, and leave reviews on stays.

Built with **Node.js**, **Express**, **MongoDB/Mongoose**, and **EJS**, following an MVC architecture.

## Features

- 🔐 **User Authentication** — Sign up, log in, and log out securely using Passport.js (local strategy)
- 🏠 **Listings CRUD** — Create, read, update, and delete property listings (owner-only edit/delete)
- 🖼️ **Image Uploads** — Listing images are uploaded and stored via Cloudinary
- 🗂️ **Category Filters** — Browse listings by category (rooms, mountains, castles, camping, boats, and more)
- ⭐ **Reviews** — Logged-in users can add and delete reviews on listings
- ✅ **Validation** — Server-side request validation using Joi
- 🔒 **Authorization Middleware** — Route protection so only logged-in users/owners/authors can perform sensitive actions
- 💬 **Flash Messages** — Success/error feedback using connect-flash
- 🗃️ **Persistent Sessions** — Sessions stored in MongoDB via connect-mongo

## Tech Stack

**Backend**
- Node.js, Express.js
- MongoDB with Mongoose
- Passport.js & passport-local-mongoose (authentication)
- Joi (schema validation)
- Multer + Cloudinary (image upload/storage)
- express-session + connect-mongo (session management)
- connect-flash (flash messages)

**Frontend**
- EJS with EJS-Mate (templating & layouts)
- HTML, CSS, JavaScript

## Project Structure

```
TravelMore/
├── app.js                 # Application entry point
├── cloudConfig.js         # Cloudinary configuration
├── schema.js               # Joi validation schemas
├── middleware.js          # Auth & validation middleware
├── controllers/           # Route handler logic
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
├── models/                 # Mongoose schemas
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── routes/                 # Express routers
│   ├── listing.js
│   ├── review.js
│   └── user.js
├── init/                   # Database seed data & script
│   ├── data.js
│   └── index.js
├── utils/                  # Helper utilities
│   ├── ExpressError.js
│   └── wrapAsync.js
├── views/                  # EJS templates
│   ├── listings/
│   ├── users/
│   ├── includes/
│   └── layouts/
└── public/                 # Static assets (CSS, JS)
```

## Getting Started

### Prerequisites

- Node.js (v24.12.0 or later recommended)
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- A [Cloudinary](https://cloudinary.com/) account for image storage

### Installation

1. Clone the repository
   ```bash
   git clone https://github.com/Shivam9336/TravelMore.git
   cd TravelMore
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root with the following variables:
   ```env
   ATLASDB_URL=your_mongodb_connection_string
   SECRET=your_session_secret
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ```

4. (Optional) Seed the database with sample listings
   ```bash
   node init/index.js
   ```

5. Start the server
   ```bash
   node app.js
   ```

6. Visit the app in your browser
   ```
   http://localhost:8080
   ```

## Routes Overview

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/listings` | View all listings |
| GET | `/listings/new` | Form to create a new listing (auth required) |
| POST | `/listings` | Create a new listing (auth required) |
| GET | `/listings/:id` | View a single listing |
| GET | `/listings/:id/edit` | Form to edit a listing (owner only) |
| PUT | `/listings/:id` | Update a listing (owner only) |
| DELETE | `/listings/:id` | Delete a listing (owner only) |
| GET | `/listings/filters/:filter` | Filter listings by category |
| POST | `/listings/:id/reviews` | Add a review to a listing (auth required) |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete a review (author only) |
| GET/POST | `/signup` | Register a new user |
| GET/POST | `/login` | Log in a user |
| GET | `/logout` | Log out the current user |

## License

This project is licensed under the ISC License.
