import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-threadora-dark text-white">
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-12">
        {/* Brand */}
        <div>
          <h2 className="font-display text-3xl tracking-widest">THREADORA</h2>

          <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">
            Modern fashion. Timeless style. Discover carefully selected
            essentials designed for everyday living.
          </p>

          <div className="mt-6 flex gap-5">
            <a href="#" aria-label="Instagram">
              <svg
                aria-hidden="true"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="18" cy="6" r="0.75" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg
                aria-hidden="true"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.019 4.388 11.01 10.125 11.927v-8.437H7.078v-3.49h3.047V9.41c0-3.017 1.792-4.688 4.533-4.688 1.312 0 2.686.236 2.686.236v2.953h-1.513c-1.49 0-1.953.93-1.953 1.885v2.277h3.328l-.532 3.49h-2.796V24C19.612 23.083 24 18.092 24 12.073Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Shopping */}
        <div>
          <h3 className="mb-6 text-xs tracking-[0.2em]">SHOP</h3>
          <div className="flex flex-col gap-4 text-sm text-white/55">
            <Link to="/shop?category=men">Men</Link>
            <Link to="/shop?category=women">Women</Link>
            <Link to="/shop?category=kids">Kids</Link>
            <Link to="/shop">New Arrivals</Link>
          </div>
        </div>

        {/* Information */}
        <div>
          <h3 className="mb-6 text-xs tracking-[0.2em]">INFORMATION</h3>
          <div className="flex flex-col gap-4 text-sm text-white/55">
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/orders">My Orders</Link>
            <Link to="/profile">My Account</Link>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-6 text-xs tracking-[0.2em]">JOIN OUR WORLD</h3>

          <p className="mb-5 text-sm leading-7 text-white/55">
            Subscribe for collection updates and exclusive announcements.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex border-b border-white/40 pb-3"
          >
            <input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              className="w-full bg-transparent text-sm outline-none placeholder:text-white/40"
            />

            <button aria-label="Subscribe">
              <ArrowUpRight size={20} />
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} THREADORA. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};

export default Footer;
