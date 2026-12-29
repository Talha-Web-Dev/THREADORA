import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

import ProductGrid from "../../components/products/ProductGrid";
import ProductSearch from "../../components/products/ProductSearch";
import ProductFilters from "../../components/products/ProductFilters";
import { fetchProducts } from "../../services/productService";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(
    searchParams.get("category") || "all",
  );
  const [maxPrice, setMaxPrice] = useState(20000);
  const [sort, setSort] = useState(searchParams.get("sort") || "featured");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await fetchProducts({
          search: search.trim() || undefined,
          category: category === "all" ? undefined : category,
          maxPrice: maxPrice < 20000 ? maxPrice : undefined,
          sort,
        });

        setProducts(data);
      } catch (err) {
        console.error("Product loading error:", err);
        setError("Unable to load products. Please check your connection.");
        toast.error("Could not load products.");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(loadProducts, 300);
    return () => clearTimeout(timer);
  }, [search, category, maxPrice, sort]);

  const handleCategoryChange = (value) => {
    setCategory(value);

    const nextParams = new URLSearchParams(searchParams);

    if (value === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", value);
    }

    setSearchParams(nextParams);
  };

  const handleSortChange = (value) => {
    setSort(value);

    const nextParams = new URLSearchParams(searchParams);

    if (value === "featured") {
      nextParams.delete("sort");
    } else {
      nextParams.set("sort", value);
    }

    setSearchParams(nextParams);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("all");
    setMaxPrice(20000);
    setSort("featured");
    setSearchParams({});
  };

  return (
    <main className="min-h-screen bg-threadora-light px-5 py-14 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.3em] text-threadora-stone">
            THE THREADORA COLLECTION
          </p>

          <h1 className="mt-4 font-display text-4xl sm:text-6xl">
            Discover Your Style
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm text-threadora-stone">
            Explore timeless essentials and contemporary pieces designed for
            everyday living.
          </p>
        </div>

        <div className="mb-8">
          <ProductSearch search={search} setSearch={setSearch} />
        </div>

        <div className="mb-10">
          <ProductFilters
            category={category}
            setCategory={handleCategoryChange}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            sort={sort}
            setSort={handleSortChange}
            onClear={clearFilters}
          />
        </div>

        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-threadora-stone">
            {loading ? "Loading products..." : `${products.length} products`}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="animate-pulse">
                <div className="aspect-[3/4] bg-black/10" />
                <div className="mt-3 h-4 w-3/4 bg-black/10" />
                <div className="mt-2 h-4 w-1/3 bg-black/10" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="py-20 text-center">
            <p className="text-threadora-stone">{error}</p>
            <button
              onClick={() => setSearch((value) => value)}
              className="mt-5 border border-black px-6 py-3 text-xs tracking-widest"
            >
              RETRY
            </button>
          </div>
        ) : products.length > 0 ? (
          <ProductGrid products={products} />
        ) : (
          <div className="py-20 text-center">
            <h2 className="font-display text-2xl">No products found</h2>
            <p className="mt-3 text-sm text-threadora-stone">
              Try changing your search or filters.
            </p>
            <button
              onClick={clearFilters}
              className="mt-6 border border-black px-6 py-3 text-xs tracking-widest"
            >
              CLEAR FILTERS
            </button>
          </div>
        )}
      </div>
    </main>
  );
};

export default Shop;
