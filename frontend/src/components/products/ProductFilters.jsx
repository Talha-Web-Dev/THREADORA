import { SlidersHorizontal } from "lucide-react";

const ProductFilters = ({
  category,
  setCategory,
  maxPrice,
  setMaxPrice,
  sort,
  setSort,
  onReset,
}) => {
  return (
    <aside className="space-y-8">
      <div>
        <h3 className="mb-5 flex items-center gap-2 text-xs tracking-[0.15em]">
          <SlidersHorizontal size={15} />
          FILTER PRODUCTS
        </h3>

        <p className="mb-4 text-[10px] tracking-widest text-threadora-stone">
          CATEGORY
        </p>

        <div className="space-y-3 text-sm">
          {[
            ["all", "All Products"],
            ["men", "Men"],
            ["women", "Women"],
            ["kids", "Kids"],
          ].map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-3"
            >
              <input
                type="radio"
                name="category"
                value={value}
                checked={category === value}
                onChange={() => setCategory(value)}
                className="accent-threadora-dark"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-4 text-[10px] tracking-widest text-threadora-stone">
          MAXIMUM PRICE
        </p>

        <input
          type="range"
          min="1000"
          max="15000"
          step="500"
          value={maxPrice}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          className="w-full accent-threadora-dark"
        />

        <div className="mt-3 flex justify-between text-xs">
          <span>Rs. 1,000</span>
          <span>Rs. {maxPrice.toLocaleString("en-PK")}</span>
        </div>
      </div>

      <div>
        <p className="mb-4 text-[10px] tracking-widest text-threadora-stone">
          SORT BY
        </p>

        <select
          value={sort}
          onChange={(event) => setSort(event.target.value)}
          className="w-full border border-black/15 bg-transparent px-3 py-3 text-sm outline-none"
        >
          <option value="featured">Featured</option>
          <option value="newest">Newest first</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="border-b border-threadora-dark pb-1 text-[10px] tracking-widest"
      >
        CLEAR ALL FILTERS
      </button>
    </aside>
  );
};

export default ProductFilters;
