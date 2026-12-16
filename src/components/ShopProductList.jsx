
import { useQuery } from "@tanstack/react-query";

import { productListOptions } from "../lib/queryOptions";
import ShopProductCard from "./ShopProductCard";

export default function ShopProductList({ onSelect }) {
  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
  } = useQuery(productListOptions({ limit: 12, skip: 0 }));

  if (isPending) {
    return (
      <p className="py-12 text-center text-slate-600">
        Loading products...
      </p>
    );
  }

  if (isError) {
    return (
      <p className="py-12 text-center text-red-700">
        Could not load products: {error.message}
      </p>
    );
  }

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-600">
          Showing {data.products.length} of {data.total} products
        </p>

        <p
          className="text-sm text-slate-500"
          aria-live="polite"
        >
          {isFetching ? "Refreshing products..." : "Products up to date"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {data.products.map((product) => (
          <ShopProductCard
            key={product.id}
            product={product}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}
