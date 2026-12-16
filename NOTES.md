# Week 9 Day 4 – Pagination & Infinite Scroll Patterns

## 1. Project Overview

This project demonstrates three ways to browse a large collection of products using React, TanStack Query, and the DummyJSON API.

The three browsing patterns implemented are:

1. Numbered Pagination
2. Load More
3. Infinite Scroll

The API uses `limit` and `skip` parameters to retrieve products in smaller batches instead of loading the entire collection at once.

## 2. Numbered Pagination

### How it works
- Displays 12 products per page.
- Uses `useQuery` to fetch the selected page.
- Uses `keepPreviousData` to keep the previous products visible while the next page loads.
- Displays numbered navigation buttons with ellipses.
- Updates the URL with the current page number.
- Supports browser Back navigation.
- Scrolls back to the products heading when changing pages.
- Prefetches the next page to make navigation faster.

### Advantage
Users can easily navigate to a specific page and know where they are in the product collection.

### Problem
Users must manually switch pages to see more products.

## 3. Load More

### How it works
- Initially displays 12 products.
- Uses TanStack Query's `useInfiniteQuery`.
- Clicking the Load More button retrieves another batch of 12 products.
- Previously loaded products remain visible.
- Displays the number of products loaded and the total available.

### Advantage
Users can browse more products without leaving the current list or switching pages.

### Problem
The product list becomes longer as more products are loaded, making it harder to return to a particular product.

## 4. Infinite Scroll

### How it works
- Initially displays 12 products.
- Uses `useInfiniteQuery` to manage product batches.
- Uses a custom `useInView` hook with the Intersection Observer API.
- Uses a `400px` root margin to begin loading before the user reaches the bottom.
- Automatically loads more products when the sentinel enters the observation area.
- Includes a visible Load More button as an alternative for keyboard users.
- Uses an accessible live region to announce newly loaded products.

### Advantage
Users can continue browsing naturally without manually clicking through pages.

### Problem
It can be difficult to reach the bottom of a long list or return to a previously viewed product.

## 5. Comparison of the Three Patterns

| Pattern | Advantage | Problem |
|---|---|---|
| Numbered Pagination | Easy to navigate to a specific page | Requires manual page changes |
| Load More | User controls when more products appear | The list becomes increasingly long |
| Infinite Scroll | Continuous browsing experience | Difficult to return to a specific position |

## 6. Mobile Testing

The application uses a responsive product grid that adjusts to different screen sizes.

Tested at a phone-sized viewport:

- Numbered Pagination: The navigation controls wrap onto multiple lines when space is limited.
- Load More: The button remains accessible below the product list.
- Infinite Scroll: Products load automatically while scrolling, and the fallback button remains available.

## 7. Important Technical Concepts

- **Offset pagination:** Uses `skip` and `limit` to retrieve a specific section of data.
- **Page number:** Identifies the current numbered page.
- **keepPreviousData:** Keeps previously fetched data visible while a new query loads.
- **useInfiniteQuery:** Manages multiple batches of fetched data.
- **getNextPageParam:** Determines the offset for the next batch.
- **prefetchQuery:** Fetches upcoming data before the user requests it.
- **Intersection Observer:** Detects when an element enters the viewport or its observation area.
- **rootMargin:** Expands the observation area so loading can begin before the sentinel reaches the visible viewport.
- **Query cache:** Stores fetched pages to avoid unnecessary repeated requests.

## 8. API Information

The project uses the DummyJSON products endpoint:

`https://dummyjson.com/products`

The API supports:
- `limit`: Number of products to retrieve.
- `skip`: Number of products to skip.
- `total`: Total number of available products.

The application reads the total directly from the API instead of hardcoding it.

## 9. Conclusion

Numbered pagination is useful when users need precise navigation. Load More gives users control over when additional content appears. Infinite Scroll provides continuous browsing with less manual interaction.

The appropriate pattern depends on the application's content, navigation requirements, and user experience goals.