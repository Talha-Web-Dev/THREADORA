import { Link } from "react-router-dom";
import useCart from "../../hooks/useCart";

const formatPrice = (price) => `Rs. ${Number(price).toLocaleString("en-PK")}`;

const CartSummary = ({ checkout = false }) => {
  const { subtotal, shipping, total } = useCart();

  return (
    <div className="bg-white p-6">
      <h2 className="font-display text-2xl">Order Summary</h2>

      <div className="mt-6 space-y-4 text-sm">
        <div className="flex justify-between">
          <span className="text-threadora-stone">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-threadora-stone">Shipping</span>
          <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
        </div>

        <div className="border-t border-black/10 pt-4">
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>

      {!checkout && (
        <Link
          to="/checkout"
          className="mt-6 block w-full bg-threadora-dark px-6 py-4 text-center text-xs tracking-[0.2em] text-white transition hover:bg-threadora-stone"
        >
          PROCEED TO CHECKOUT
        </Link>
      )}

      <p className="mt-4 text-center text-xs text-threadora-stone">
        Complimentary shipping on orders above Rs. 5,000.
      </p>
    </div>
  );
};

export default CartSummary;
