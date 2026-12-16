# Week 9 Day 4 – Pagination & Infinite Scroll Patterns

A React application demonstrating three ways to browse a large product collection using TanStack Query, React, and the DummyJSON API.

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- TanStack Query
- TanStack Query Devtools
- DummyJSON API

## Features

### 1. Numbered Pagination
- Displays 12 products per page.
- Uses `useQuery` and `keepPreviousData`.
- Provides numbered navigation with ellipses.
- Displays the current product range and total.
- Synchronizes the page number with the URL.
- Supports browser Back navigation.
- Scrolls to the products heading when changing pages.
- Prefetches the next page.

### 2. Load More
- Uses `useInfiniteQuery`.
- Initially displays 12 products.
- Loads additional products when the user clicks the Load More button.
- Keeps previously loaded products visible.
- Displays the number of loaded products.

### 3. Infinite Scroll
- Uses `useInfiniteQuery`.
- Uses the Intersection Observer API through a custom `useInView` hook.
- Automatically loads products near the bottom of the page.
- Uses a `400px` root margin.
- Includes a Load More fallback button for keyboard users.
- Announces newly loaded products through an accessible live region.

### 4. Responsive Product Grid
- Adjusts the number of columns to the available screen width.
- Displays product images, names, categories, prices, and ratings.

## API

This project uses the DummyJSON products endpoint:

https://dummyjson.com/products

The API supports `limit` and `skip` parameters for retrieving product batches. The application reads the total number of products directly from the API.

## Installation

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Project Structure

```text
src/
├── api/
├── components/
│   ├── Pagination.jsx
│   ├── ProductGrid.jsx
│   └── ...
├── hooks/
│   ├── useInView.js
│   └── usePageParam.js
├── pages/
│   ├── NumberedProducts.jsx
│   ├── LoadMoreProducts.jsx
│   └── InfiniteProducts.jsx
├── App.jsx
├── index.css
└── main.jsx

NOTES.md
README.md
```

## Learning Outcomes

- Understand offset-based pagination.
- Implement numbered pagination with TanStack Query.
- Use `keepPreviousData` to improve page transitions.
- Prefetch upcoming pages.
- Implement Load More functionality with `useInfiniteQuery`.
- Implement automatic infinite scrolling with Intersection Observer.
- Improve accessibility with live regions and keyboard controls.
- Compare different product browsing patterns.