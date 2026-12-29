import { Search, X } from "lucide-react";

const ProductSearch = ({ value, onChange }) => {
  return (
    <div className="flex w-full items-center border-b border-black/20 py-3">
      <Search size={18} className="mr-3 text-threadora-stone" />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search clothing, products..."
        className="w-full bg-transparent text-sm outline-none placeholder:text-threadora-stone"
        aria-label="Search products"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
};

export default ProductSearch;
