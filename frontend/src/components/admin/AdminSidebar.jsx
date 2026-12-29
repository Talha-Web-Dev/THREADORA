import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Tags,
  Boxes,
  ArrowLeft,
  X,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Products", path: "/admin/products", icon: Package },
  { label: "Categories", path: "/admin/categories", icon: Tags },
  { label: "Inventory", path: "/admin/inventory", icon: Boxes },
];

const AdminSidebar = ({ open, onClose }) => {
  return (
    <>
      {open && (
        <button
          onClick={onClose}
          aria-label="Close sidebar overlay"
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-threadora-dark text-white transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <Link to="/admin" className="font-display text-2xl tracking-wider">
            THREADORA
          </Link>

          <button
            onClick={onClose}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-6 py-6">
          <p className="text-[10px] tracking-[0.25em] text-white/40">
            MANAGEMENT
          </p>
        </div>

        <nav className="flex-1 space-y-2 px-4">
          {menuItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/admin"}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-sm transition ${
                  isActive
                    ? "bg-white text-threadora-dark"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/"
          className="flex items-center gap-3 border-t border-white/10 px-8 py-6 text-sm text-white/70 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Store
        </Link>
      </aside>
    </>
  );
};

export default AdminSidebar;
