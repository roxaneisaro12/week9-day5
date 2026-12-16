
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { productDetailOptions } from "../lib/queryOptions";
import { productKeys } from "../lib/queryKeys";
import { useToggleFavorite } from "../hooks/useToggleFavorite";

export default function ShopProductDetails({ productId, onBack }) {
  const queryClient = useQueryClient();
  const favoriteMutation = useToggleFavorite();

  const cachedLists = queryClient.getQueriesData({
    queryKey: productKeys.lists(),
  });

  let cachedProduct;
  let cachedProductTime;

  for (const [queryKey, data] of cachedLists) {
    const match = data?.products?.find(
      (product) => product.id === Number(productId)
    );

    if (match) {
      const updatedAt =
        queryClient.getQueryState(queryKey)?.dataUpdatedAt ?? 0;

      if (!cachedProduct || updatedAt > cachedProductTime) {
        cachedProduct = match;
        cachedProductTime = updatedAt;
      }
    }
  }

  const {
    data: product,
    isPending,
    isError,
    error,
    isFetching,
  } = useQuery({
    ...productDetailOptions(productId),
    initialData: cachedProduct,
    initialDataUpdatedAt: cachedProductTime,
  });

  if (isPending) {
    return <p className="py-12 text-center">Loading product details...</p>;
  }

  if (isError) {
    return (
      <section>
        <button onClick={onBack} className="mb-5 underline">
          Back to products
        </button>
        <p className="text-red-700">Could not load product: {error.message}</p>
      </section>
    );
  }

  const isFavorite = Boolean(product.isFavorite);

  return (
    <section className="max-w-4xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        className="text-sm font-semibold text-slate-600 hover:text-slate-900 mb-6"
      >
        ← Back to products
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white border border-slate-200 rounded-lg p-6">
        <div className="bg-slate-50 flex items-center justify-center min-h-72 p-5">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-72 max-w-full object-contain"
          />
        </div>

        <div>
          <p className="text-sm text-slate-500 uppercase tracking-wide">
            {product.category}
          </p>

          <h2 className="text-2xl font-bold text-slate-900 mt-2">
            {product.title}
          </h2>

          <p className="text-slate-600 mt-4">{product.description}</p>

          <p className="text-2xl font-bold mt-5">${product.price}</p>

          <p className="text-sm text-slate-500 mt-2">
            Rating: {product.rating} / 5
          </p>

          <button
            type="button"
            disabled={favoriteMutation.isPending}
            onClick={() =>
              favoriteMutation.mutate({
                id: product.id,
                isFavorite: !isFavorite,
              })
            }
            className="mt-6 border border-slate-300 px-4 py-2 rounded hover:bg-slate-50 disabled:opacity-50"
          >
            {isFavorite ? "♥ Remove favourite" : "♡ Add to favourites"}
          </button>

          <p className="text-xs text-slate-500 mt-4" aria-live="polite">
            {isFetching ? "Checking for updated details..." : "Details loaded"}
          </p>
        </div>
      </div>
    </section>
  );
}
