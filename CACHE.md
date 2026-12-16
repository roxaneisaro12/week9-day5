
# Week 9 Day 5 — Cache Observations

## 1. Initial Configuration

The project was copied from the Day 4 pagination exercise. Before the Day 5 changes, its configuration used:

- `staleTime`: 30 seconds
- `retry`: 2 attempts
- `gcTime`: TanStack Query default of 5 minutes
- React Query Devtools: enabled

## 2. Day 5 Cache Configuration

The updated QueryClient uses:

- Default `staleTime`: 0
- Default `gcTime`: 5 minutes
- `retry`: 1
- `refetchOnWindowFocus`: true
- `refetchOnReconnect`: true
- React Query Devtools: enabled

Individual query options override the default freshness and garbage-collection settings.

## 3. Refetch Triggers

Queries can refetch when:

- A component mounts and its query is stale.
- The browser window regains focus and the query is stale.
- The network reconnects and the query is stale.
- A manual refetch is requested.
- A query is invalidated.
- A polling interval triggers another request.

## 4. Freshness Policy

| Query | staleTime | gcTime | Reason |
|---|---:|---:|---|
| Product lists | 1 minute | 10 minutes | Listings may change occasionally. |
| Product details | 5 minutes | 30 minutes | Individual details change less frequently. |
| Categories | 1 hour | 24 hours | Categories rarely change. |
| Product search | 1 minute | 10 minutes | Search results may change. |
| Order status | 0 | 10 minutes | Status is checked frequently. |

## 5. Polling

- The order-status widget checks every 5 seconds.
- Its simulated status progresses through Order placed, Processing, Shipped, and Delivered.
- Polling stops when the status becomes Delivered.
- Background polling is disabled.

## 6. Optimistic Favourite Updates

- Clicking a favourite updates the product-list and detail caches immediately.
- Previous cache values are saved before the mutation.
- If the API request fails, the previous values are restored.
- Relevant product queries are invalidated after the mutation settles.
- Offline testing confirmed that the favourite returns to its original state after a failed request.

## 7. Instant Product Details

- The detail query uses `initialData` from an existing product-list cache entry.
- `initialDataUpdatedAt` uses the cached list's update timestamp.
- This allows cached product information to appear immediately while the detail query follows its freshness policy.

## 8. Important Cache Operations

- `setQueryData`: updates one query cache entry.
- `setQueriesData`: updates multiple matching cache entries.
- `invalidateQueries`: marks matching queries stale and can trigger refetching.
- `cancelQueries`: cancels matching in-progress queries, useful before optimistic updates.

## 9. initialData and placeholderData

- `initialData` provides actual starting data for a query and is stored in the cache.
- `placeholderData` provides temporary display data while the query loads; it is not stored as the query's actual result.
- This project uses `initialData` to seed product details from the product-list cache.

## 10. Cache Lifecycle

1. A component requests data using a query key.
2. TanStack Query checks whether matching data exists in its cache.
3. Fresh data can be reused without a new request.
4. Stale data may be displayed while an updated version is fetched.
5. When a query has no active observers, it becomes inactive.
6. Inactive data remains in memory until its `gcTime` expires, unless it becomes active again.

## 11. Cache Persistence and Other Cache Layers

- The normal TanStack Query cache exists in application memory.
- It is normally lost when the page is fully reloaded.
- Persistent query caching can store data in localStorage or IndexedDB using persistence tools.
- Browser HTTP caching is a separate layer controlled by HTTP headers such as `Cache-Control`.
- CDN caching can store responses closer to users.
- Service workers can provide another caching layer for supported applications.

## 12. HTTP Cache Inspection

Pending browser Network tab inspection.

The following still need to be recorded:
- Three responses served from memory or disk cache.
- At least one actual `Cache-Control` response header.
- The resource names and observed header values.

