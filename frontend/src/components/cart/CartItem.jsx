import { Minus, Plus, Trash2 } from "lucide-react";
import useCart from "../../hooks/useCart";

const formatPrice = (price) => `Rs. ${Number(price).toLocaleString("en-PK")}`;

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="grid grid-cols-[100px_1fr] gap-5 border-b border-black/10 py-6 sm:grid-cols-[130px_1fr]">
      <img
        src={item.image}
        alt={item.name}
        className="h-36 w-full object-cover sm:h-40"
      />

      <div className="flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-widest text-threadora-stone">
                {item.category}
              </p>
              <h3 className="mt-1 text-sm font-medium sm:text-base">
                {item.name}
              </h3>
            </div>

            <button
              onClick={() => removeFromCart(item.id, item.selectedSize)}
              aria-label="Remove item"
              className="text-threadora-stone transition hover:text-red-600"
            >
              <Trash2 size={18} />
            </button>
          </div>

          <p className="mt-2 text-sm text-threadora-stone">
            Size: {item.selectedSize} · Color: {item.color}
          </p>

          <p className="mt-2 text-sm font-medium">{formatPrice(item.price)}</p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center border border-black/15">
            <button
              onClick={() =>
                updateQuantity(item.id, item.selectedSize, item.quantity - 1)
              }
              disabled={item.quantity <= 1}
              aria-label="Decrease quantity"
              className="p-2 disabled:opacity-30"
            >
              <Minus size={14} />
            </button>

            <span className="min-w-8 text-center text-sm">{item.quantity}</span>

            <button
              onClick={() =>
                updateQuantity(item.id, item.selectedSize, item.quantity + 1)
              }
              aria-label="Increase quantity"
              className="p-2"
            >
              <Plus size={14} />
            </button>
          </div>

          <p className="text-sm font-medium">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
