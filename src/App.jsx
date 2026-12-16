
import { useState } from "react";

import ShopProductList from "./components/ShopProductList";
import ShopProductDetails from "./components/ShopProductDetails";
import OrderStatusWidget from "./components/OrderStatusWidget";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-[#172B32] text-white px-6 py-10 md:px-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm text-slate-300 mb-3">
            WEEK 9 · DAY 5 · DATA FETCHING IN REACT
          </p>

          <h1 className="text-3xl md:text-4xl font-bold">
            Mini-Shop Cache Lab
          </h1>

          <p className="text-slate-300 mt-3 max-w-2xl">
            Explore React Query caching, freshness policies, optimistic
            updates, instant product details, and automatic order tracking.
          </p>
        </div>
      </header>

      <main className="w-full max-w-7xl mx-auto px-5 md:px-10 py-10 flex-1">
        <OrderStatusWidget />

        <section className="mt-10">
          {selectedProduct ? (
            <ShopProductDetails
              productId={selectedProduct.id}
              onBack={() => setSelectedProduct(null)}
            />
          ) : (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900">
                  Products
                </h2>
                <p className="text-slate-600 mt-2">
                  Select a product to view its details or add it to your
                  favourites.
                </p>
              </div>

              <ShopProductList onSelect={setSelectedProduct} />
            </>
          )}
        </section>
      </main>

      <footer className="bg-[#172B32] text-slate-300 text-center py-6">
        <p>React Week 9 Day 5 · Cache Strategies</p>
      </footer>
    </div>
  );
}

export default App;
