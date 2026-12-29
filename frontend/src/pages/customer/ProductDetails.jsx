import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import toast from "react-hot-toast";

import { fetchProductById } from "../../services/productService";
import useCart from "../../hooks/useCart";

const formatPrice = (price) => `Rs. ${Number(price).toLocaleString("en-PK")}`;

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setSelectedSize("");

        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError("Product could not be found.");
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-threadora-light px-5 py-24 text-center">
        Loading product...
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen bg-threadora-light px-5 py-24 text-center">
        <h1 className="font-display text-3xl">Product unavailable</h1>
        <p className="mt-3 text-sm text-threadora-stone">{error}</p>
        <Link to="/shop" className="mt-6 inline-block underline">
          Return to shop
        </Link>
      </main>
    );
  }

  const variants = product.variants || [];

  const availableSizes = [
    ...new Set(
      variants
        .filter((variant) => Number(variant.stock) > 0)
        .map((variant) => variant.size)
        .filter(Boolean),
    ),
  ];

  const selectedVariant = variants.find(
    (variant) => variant.size === selectedSize && Number(variant.stock) > 0,
  );

  const displayPrice = selectedVariant
    ? Number(selectedVariant.price)
    : Number(product.price);

  const handleAddToCart = () => {
    if (!selectedSize || !selectedVariant) {
      toast.error("Please select an available size.");
      return;
    }

    if (quantity > Number(selectedVariant.stock)) {
      toast.error("Requested quantity exceeds available stock.");
      return;
    }

    const cartProduct = {
      ...product,
      price: displayPrice,
      color: selectedVariant.color || product.color,
      variantId: selectedVariant.variantId,
      sku: selectedVariant.sku,
    };

    addToCart(cartProduct, selectedSize, quantity);
    toast.success("Added to your shopping bag.");
  };

  return (
    <main className="min-h-screen bg-threadora-light px-5 py-14 sm:px-10 lg:px-20">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div className="bg-white">
          <img
            src={product.image}
            alt={product.name}
            className="h-full max-h-[750px] min-h-[400px] w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs uppercase tracking-[0.3em] text-threadora-stone">
            {product.category}
          </p>

          <h1 className="mt-4 font-display text-4xl sm:text-5xl">
            {product.name}
          </h1>

          <p className="mt-5 text-lg font-medium">
            {formatPrice(displayPrice)}
          </p>

          <p className="mt-7 max-w-lg text-sm leading-7 text-threadora-stone">
            {product.description}
          </p>

          <div className="mt-9">
            <div className="flex items-center justify-between">
              <p className="text-xs tracking-widest">SELECT SIZE</p>
              <span className="text-xs text-threadora-stone">
                {selectedVariant
                  ? `${selectedVariant.stock} available`
                  : "Choose your size"}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setSelectedSize(size);
                    setQuantity(1);
                  }}
                  className={`min-w-12 border px-4 py-3 text-sm transition ${
                    selectedSize === size
                      ? "border-threadora-dark bg-threadora-dark text-white"
                      : "border-black/20 hover:border-black"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {availableSizes.length === 0 && (
              <p className="mt-3 text-sm text-red-600">
                Currently out of stock.
              </p>
            )}
          </div>

          <div className="mt-8">
            <p className="mb-3 text-xs tracking-widest">QUANTITY</p>

            <div className="inline-flex items-center border border-black/20">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-3"
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>

              <span className="min-w-10 text-center text-sm">{quantity}</span>

              <button
                onClick={() =>
                  setQuantity((q) =>
                    Math.min(
                      selectedVariant ? Number(selectedVariant.stock) : 10,
                      q + 1,
                    ),
                  )
                }
                disabled={
                  !selectedVariant || quantity >= Number(selectedVariant.stock)
                }
                className="p-3 disabled:opacity-30"
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={availableSizes.length === 0}
            className="mt-9 flex w-full items-center justify-center gap-3 bg-threadora-dark px-6 py-5 text-xs tracking-[0.2em] text-white transition hover:bg-threadora-stone disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag size={17} />
            ADD TO BAG
          </button>

          <p className="mt-5 text-xs leading-6 text-threadora-stone">
            Product availability and pricing are retrieved from the THREADORA
            database.
          </p>
        </div>
      </div>
    </main>
  );
};

export default ProductDetails;
