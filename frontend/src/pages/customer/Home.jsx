import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import CategoryCard from "../../components/products/CategoryCard";
import ProductGrid from "../../components/products/ProductGrid";

// Temporary homepage product data.
// We will replace this with PostgreSQL API data later.

const categories = [
  {
    title: "Men",
    category: "men",
    description: "Contemporary essentials",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=900",
  },
  {
    title: "Women",
    category: "women",
    description: "Effortless everyday style",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900",
  },
  {
    title: "Kids",
    category: "kids",
    description: "Comfort meets creativity",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900",
  },
];

const products = [
  {
    id: 1,
    name: "Classic Tailored Blazer",
    category: "MEN",
    price: 8490,
    label: "NEW ARRIVAL",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
  },
  {
    id: 2,
    name: "Minimal Everyday Outfit",
    category: "WOMEN",
    price: 6290,
    label: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
  },
  {
    id: 3,
    name: "Modern Casual Shirt",
    category: "MEN",
    price: 3990,
    label: "",
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=800",
  },
  {
    id: 4,
    name: "Essential Summer Dress",
    category: "WOMEN",
    price: 5490,
    label: "NEW",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
  },
];

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[620px] h-[82vh] max-h-[850px] bg-[#D8CFC2]">
        <img
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=2000"
          alt="THREADORA latest fashion collection"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative mx-auto flex h-full max-w-[1500px] items-center px-6 md:px-12 lg:px-20">
          <div className="max-w-2xl text-white">
            <p className="mb-6 text-[10px] tracking-[0.35em] sm:text-xs">
              THE NEW SEASON COLLECTION
            </p>

            <h1 className="font-display text-5xl leading-[1.12] sm:text-7xl lg:text-8xl">
              Style that
              <br />
              speaks.
            </h1>

            <p className="mt-7 max-w-md text-sm leading-7 text-white/85 sm:text-base">
              Discover a refined collection of modern essentials. Designed for
              confidence, comfort and timeless style.
            </p>

            <Link
              to="/shop"
              className="mt-9 inline-flex items-center gap-5 border border-white px-7 py-4 text-[10px] tracking-[0.2em] transition-colors hover:bg-white hover:text-threadora-dark"
            >
              EXPLORE COLLECTION
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="absolute bottom-8 right-8 hidden text-[10px] tracking-[0.2em] text-white/80 md:block">
          THREADORA / COLLECTION 2026
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-28">
        <p className="mb-5 text-[10px] tracking-[0.3em] text-threadora-stone">
          OUR PHILOSOPHY
        </p>

        <h2 className="font-display text-3xl leading-snug sm:text-5xl">
          Fashion is temporary.
          <br />
          <span className="italic text-threadora-taupe">
            Style is timeless.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-threadora-stone">
          THREADORA brings together contemporary design, effortless comfort and
          carefully selected pieces for a wardrobe that feels uniquely yours.
        </p>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="mx-auto max-w-[1600px] px-5 pb-20 sm:px-8 lg:px-12">
        <div className="mb-9 flex items-end justify-between">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.25em] text-threadora-stone">
              FIND YOUR STYLE
            </p>

            <h2 className="font-display text-3xl sm:text-4xl">
              Shop by category
            </h2>
          </div>

          <Link
            to="/shop"
            className="hidden items-center gap-2 text-[10px] tracking-widest sm:flex"
          >
            VIEW ALL
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.category} {...category} />
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="mb-3 text-[10px] tracking-[0.25em] text-threadora-stone">
                HANDPICKED FOR YOU
              </p>

              <h2 className="font-display text-3xl sm:text-4xl">
                Featured pieces
              </h2>
            </div>

            <Link
              to="/shop"
              className="flex items-center gap-2 text-[10px] tracking-widest"
            >
              SHOP ALL
              <ArrowRight size={15} />
            </Link>
          </div>

          <ProductGrid products={products} />
        </div>
      </section>

      {/* PROMOTIONAL BANNER */}
      <section className="grid min-h-[450px] grid-cols-1 bg-threadora-sand md:grid-cols-2">
        <div className="flex flex-col justify-center px-8 py-16 sm:px-16 lg:px-24">
          <p className="mb-5 text-[10px] tracking-[0.25em] text-threadora-stone">
            THE THREADORA EDIT
          </p>

          <h2 className="font-display text-4xl leading-tight sm:text-6xl">
            Less, but
            <br />
            better.
          </h2>

          <p className="mt-6 max-w-sm text-sm leading-7 text-threadora-stone">
            Build a wardrobe around pieces that feel right today and remain
            relevant tomorrow.
          </p>

          <Link
            to="/shop"
            className="mt-8 inline-flex w-fit items-center gap-4 border-b border-threadora-dark pb-2 text-[10px] tracking-[0.2em]"
          >
            DISCOVER THE COLLECTION
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="min-h-[350px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200"
            alt="THREADORA fashion editorial"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[10px] tracking-[0.25em] text-threadora-stone">
              JUST LANDED
            </p>

            <h2 className="font-display text-3xl sm:text-4xl">New arrivals</h2>
          </div>

          <p className="max-w-sm text-xs leading-6 text-threadora-stone">
            Explore the latest additions to our collection and find your next
            everyday favourite.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          <Link to="/shop" className="group relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=900"
              alt="Modern menswear"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/15" />
            <p className="absolute bottom-5 left-5 text-sm tracking-widest text-white">
              MENSWEAR
            </p>
          </Link>

          <Link to="/shop" className="group relative overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=900"
              alt="Contemporary womenswear"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/15" />
            <p className="absolute bottom-5 left-5 text-sm tracking-widest text-white">
              WOMENSWEAR
            </p>
          </Link>

          <Link
            to="/shop"
            className="group relative col-span-2 overflow-hidden md:col-span-1"
          >
            <img
              src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=900"
              alt="Kids clothing collection"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/15" />
            <p className="absolute bottom-5 left-5 text-sm tracking-widest text-white">
              KIDSWEAR
            </p>
          </Link>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="bg-[#EAE7E1] px-6 py-20 text-center sm:py-24">
        <p className="mb-4 text-[10px] tracking-[0.25em] text-threadora-stone">
          STAY IN THE LOOP
        </p>

        <h2 className="font-display text-3xl sm:text-5xl">
          A little more THREADORA.
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-threadora-stone">
          Be the first to discover new collections, seasonal edits and special
          announcements.
        </p>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            alert("Newsletter subscriptions will be available soon.");
          }}
          className="mx-auto mt-9 flex max-w-md border-b border-threadora-dark pb-3"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            aria-label="Email address"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-threadora-stone"
          />

          <button
            type="submit"
            className="flex items-center gap-2 text-[10px] tracking-widest"
          >
            SUBSCRIBE
            <ArrowRight size={15} />
          </button>
        </form>
      </section>
    </div>
  );
};

export default Home;
