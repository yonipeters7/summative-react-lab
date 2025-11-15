# Product Manager

A simple admin dashboard for managing products. Built with React and uses a JSON server as the backend.

## Features

- View all products in a grid
- Add new products with a form
- Edit product details (price, stock, etc.)
- Search through products by name, category, or description
- Everything persists to a local JSON file

## Running it

Install stuff:

npm install


You need both servers running at the same time.

Terminal 1 - JSON server:

npm run server


Terminal 2 - React app:

npm run dev


Then go to whatever URL vite gives you (usually localhost:5173).

## Tech used

- React + Vite
- React Router for pages
- JSON Server for the fake API
- Custom hooks for data fetching
- Vitest for tests

## Tests

Run tests with:

npm test

