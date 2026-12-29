import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";
import useCart from "../../hooks/useCart";

const Cart = () => {
  const { cartItems } = useCart();

  return (
    <main className="min-h-screen bg-threadora-light px-5 py-16 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-xs tracking-[0.3em] text-threadora-stone">
            YOUR SELECTION
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl">
            Shopping Bag
          </h1>
          <p className="mt-3 text-sm text-threadora-stone">
            {cartItems.length} different item type(s) in your bag
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white px-6 py-20 text-center">
            <ShoppingBag size={42} className="mx-auto text-threadora-stone" />
            <h2 className="mt-5 font-display text-2xl">
              Your bag is currently empty
            </h2>
            <p className="mt-3 text-sm text-threadora-stone">
              Discover pieces made for your everyday wardrobe.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-block bg-threadora-dark px-8 py-4 text-xs tracking-widest text-white"
            >
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1.6fr_0.8fr]">
            <div className="bg-white px-5 sm:px-8">
              {cartItems.map((item) => (
                <CartItem key={`${item.id}-${item.selectedSize}`} item={item} />
              ))}
            </div>

            <div>
              <CartSummary />
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Cart;
