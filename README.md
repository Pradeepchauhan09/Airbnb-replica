# WanderLust

A travel listing application inspired by Airbnb, built with Node.js, Express, MongoDB, Passport authentication, and EJS templates.

## Features

- User registration, login, and logout
- Create, edit, delete travel listings
- Add and delete reviews on listings
- Protected routes for authenticated users
- Server-side form validation with Joi
- Flash messages for success and error feedback
- EJS view rendering and Bootstrap-friendly structure

## Tech Stack

- Node.js
- Express
- MongoDB with Mongoose
- Passport.js (local authentication)
- EJS + ejs-mate
- Joi validation
- connect-flash and express-session
- method-override

## Installation

1. Clone the repo:
   ```bash
   git clone <repo-url>
   cd projectMajor
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start MongoDB locally:
   - Ensure MongoDB is running on `mongodb://127.0.0.1:27017`
4. Start the app:
   ```bash
   node app.js
   ```
5. Open the app in your browser:
   ```
   http://localhost:8080
   ```

## Configuration

- The app currently uses a local MongoDB connection string in `app.js`:
  `mongodb://127.0.0.1:27017/wanderlust`
- Session secret is also configured in `app.js` as `mysupersecretcode`.
- Update these values if you want to use environment variables or a hosted database.

## App Structure

- `app.js` - Main application setup and route mounting
- `routes/` - Express route handlers for listings, reviews, and user auth
- `models/` - Mongoose models for listings, reviews, and users
- `views/` - EJS templates for pages and layouts
- `public/` - Static assets (CSS, client-side JS)
- `middleware.js` - Authentication and validation middleware
- `schema.js` - Joi schemas for request validation
- `utils/` - Error handling and async wrapper utilities

## Routes

- `/listings` - View all listings
- `/listings/new` - Create a new listing
- `/listings/:id` - View listing details
- `/listings/:id/edit` - Edit an existing listing
- `/listings/:id/reviews` - Add a review to a listing
- `/listings/:id/reviews/:reviewId` - Delete a review
- `/signup` - Register a new user
- `/login` - Log in
- `/logout` - Log out

## Usage

1. Register a new user on `/signup`.
2. Log in on `/login`.
3. Create a new travel listing at `/listings/new`.
4. View listings and add reviews from the listing details page.
5. Edit or delete your own listings and reviews.

## Notes

- If you want a startup script, add a `start` script under `package.json`:
  ```json
  "scripts": {
    "start": "node app.js"
  }
  ```

- Ensure MongoDB is installed and running before launching the app.

## License

This project is provided as-is.
