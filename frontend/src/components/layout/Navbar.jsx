import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, UserRound, ShoppingBag, Menu, X } from "lucide-react";
import useCart from "../../hooks/useCart";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { cartCount } = useCart();

  const navigation = [
    { name: "NEW ARRIVALS", path: "/shop?sort=newest" },
    { name: "MEN", path: "/shop?category=men" },
    { name: "WOMEN", path: "/shop?category=women" },
    { name: "KIDS", path: "/shop?category=kids" },
    { name: "COLLECTIONS", path: "/shop" },
  ];

  const navLinkClass = ({ isActive }) =>
    `text-[11px] tracking-[0.12em] transition-colors hover:text-threadora-taupe ${
      isActive ? "text-threadora-dark" : "text-threadora-stone"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-threadora-light">
      <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 md:px-10">
        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-threadora-dark lg:hidden"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Brand Logo */}
        <Link
          to="/"
          className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
        >
          <span className="font-display text-2xl font-semibold tracking-[0.12em] sm:text-3xl">
            THREADORA
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <NavLink key={item.name} to={item.path} className={navLinkClass}>
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link
            to="/shop"
            aria-label="Search products"
            className="hidden text-threadora-dark hover:text-threadora-taupe sm:block"
          >
            <Search size={20} strokeWidth={1.5} />
          </Link>

          <Link
            to="/login"
            aria-label="My account"
            className="text-threadora-dark hover:text-threadora-taupe"
          >
            <UserRound size={20} strokeWidth={1.5} />
          </Link>

          <Link
            to="/cart"
            aria-label={`Shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className="relative"
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-threadora-dark px-1 text-[10px] text-white">
                <span aria-hidden="true">{cartCount}</span>
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-black/5 bg-threadora-light px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-6">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs tracking-[0.16em] text-threadora-dark"
              >
                {item.name}
              </NavLink>
            ))}

            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-xs tracking-widest"
            >
              <Search size={16} />
              SEARCH
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
