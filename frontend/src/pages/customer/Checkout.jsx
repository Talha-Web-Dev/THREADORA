import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import CartSummary from "../../components/cart/CartSummary";
import useCart from "../../hooks/useCart";

const Checkout = () => {
  const { cartItems } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    paymentMethod: "cash_on_delivery",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (cartItems.length === 0) {
      toast.error("Your shopping bag is empty.");
      return;
    }

    toast(
      "Checkout UI is ready. Order placement will be enabled after backend integration.",
    );
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen bg-threadora-light px-5 py-24 text-center">
        <h1 className="font-display text-3xl">Your bag is empty</h1>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-threadora-dark px-8 py-4 text-xs tracking-widest text-white"
        >
          SHOP NOW
        </Link>
      </main>
    );
  }

  const inputClass =
    "w-full border border-black/15 bg-transparent px-4 py-3 text-sm outline-none transition focus:border-black";

  return (
    <main className="min-h-screen bg-threadora-light px-5 py-16 sm:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.3em] text-threadora-stone">
          ALMOST THERE
        </p>

        <h1 className="mt-3 font-display text-4xl sm:text-5xl">Checkout</h1>

        <form
          onSubmit={handleSubmit}
          className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_0.8fr]"
        >
          <div className="bg-white p-6 sm:p-9">
            <h2 className="font-display text-2xl">Delivery Information</h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <input
                className={inputClass}
                name="fullName"
                placeholder="Full Name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />

              <input
                className={inputClass}
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <input
                className={inputClass}
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
              />

              <input
                className={inputClass}
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                required
              />

              <input
                className={`${inputClass} sm:col-span-2`}
                name="address"
                placeholder="Complete Delivery Address"
                value={formData.address}
                onChange={handleChange}
                required
              />

              <input
                className={inputClass}
                name="postalCode"
                placeholder="Postal Code"
                value={formData.postalCode}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mt-10 border-t border-black/10 pt-8">
              <h2 className="font-display text-2xl">Payment Method</h2>

              <label className="mt-6 flex cursor-pointer items-center gap-3 border border-black/15 p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash_on_delivery"
                  checked={formData.paymentMethod === "cash_on_delivery"}
                  onChange={handleChange}
                />
                <span className="text-sm">Cash on Delivery</span>
              </label>

              <label className="mt-3 flex cursor-pointer items-center gap-3 border border-black/15 p-4">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bank_transfer"
                  checked={formData.paymentMethod === "bank_transfer"}
                  onChange={handleChange}
                />
                <span className="text-sm">Bank Transfer</span>
              </label>
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-threadora-dark px-6 py-4 text-xs tracking-[0.2em] text-white transition hover:bg-threadora-stone"
            >
              PLACE ORDER
            </button>

            <p className="mt-4 text-xs text-threadora-stone">
              This is a frontend preview. Orders are not submitted or saved yet.
            </p>
          </div>

          <div>
            <CartSummary checkout />
          </div>
        </form>
      </div>
    </main>
  );
};

export default Checkout;
