
import { useToggleFavorite } from "../hooks/useToggleFavorite";

export default function ShopProductCard({ product, onSelect }) {
  const favoriteMutation = useToggleFavorite();
  const isFavorite = Boolean(product.isFavorite);

  function handleFavorite(event) {
    event.stopPropagation();

    favoriteMutation.mutate({
      id: product.id,
      isFavorite: !isFavorite,
    });
  }

  return (
    <article className="bg-white border border-slate-200 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="w-full text-left"
      >
        <div className="h-48 bg-slate-50 flex items-center justify-center p-5">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <div className="p-4">
          <h2 className="font-semibold text-slate-800 line-clamp-2 min-h-12">
            {product.title}
          </h2>

          <p className="text-lg font-bold text-slate-900 mt-3">
            ${product.price}
          </p>

          <p className="text-sm text-slate-500 mt-1">
            Rating: {product.rating}
          </p>
        </div>
      </button>

      <div className="px-4 pb-4">
        <button
          type="button"
          onClick={handleFavorite}
          disabled={favoriteMutation.isPending}
          aria-label={
            isFavorite
              ? "Remove from favourites"
              : "Add to favourites"
          }
          aria-pressed={isFavorite}
          className="border border-slate-300 px-4 py-2 text-sm font-medium rounded hover:bg-slate-50 disabled:opacity-50"
        >
          {isFavorite ? "♥ Favorited" : "♡ Add to favourites"}
        </button>
      </div>
    </article>
  );
}
