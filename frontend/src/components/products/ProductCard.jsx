import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";

const ProductCard = ({ product }) => {
  return (
    <article className="group">
      <div className="relative overflow-hidden bg-[#EAE7E1]">
        <Link
          to={`/product/${product.id}`}
          className="block w-full bg-threadora-dark px-4 py-3 text-center text-xs tracking-widest text-white transition hover:bg-threadora-stone"
        >
          SELECT OPTIONS
        </Link>
        {product.label && (
          <span className="absolute left-3 top-3 bg-white px-3 py-1.5 text-[9px] tracking-widest">
            {product.label}
          </span>
        )}

        <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90"
        >
          <Heart size={17} strokeWidth={1.5} />
        </button>

        <button
          type="button"
          className="absolute bottom-0 left-0 flex w-full translate-y-full items-center justify-center gap-2 bg-white/95 py-4 text-[10px] tracking-[0.15em] transition-transform duration-300 group-hover:translate-y-0"
        >
          <ShoppingBag size={15} />
          QUICK ADD
        </button>
      </div>

      <div className="pt-4">
        <p className="mb-2 text-[10px] tracking-widest text-threadora-stone">
          {product.category}
        </p>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm font-medium hover:text-threadora-stone">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-sm">
          Rs. {product.price.toLocaleString("en-PK")}
        </p>
      </div>
    </article>
  );
};

export default ProductCard;
