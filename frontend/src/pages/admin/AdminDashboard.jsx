import { Package, Tags, Boxes, ShoppingCart, ArrowUpRight } from "lucide-react";

import StatCard from "../../components/admin/StatCard";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAdminDashboard } from "../../services/adminService";
const AdminDashboard = () => {
  const [statsData, setStatsData] = useState(null);

  const stats = [
    {
      title: "TOTAL PRODUCTS",
      value: statsData?.total_products ?? "—",
      description: "Active products",
      icon: Package,
    },
    {
      title: "CATEGORIES",
      value: statsData?.total_categories ?? "—",
      description: "Active categories",
      icon: Tags,
    },
    {
      title: "INVENTORY ITEMS",
      value: statsData?.total_variants ?? "—",
      description: `${statsData?.total_stock ?? "—"} units in stock`,
      icon: Boxes,
    },
    {
      title: "TOTAL ORDERS",
      value: statsData?.total_orders ?? "—",
      description: `${statsData?.low_stock_items ?? "—"} low-stock items`,
      icon: ShoppingCart,
    },
  ];

  useEffect(() => {
    getAdminDashboard()
      .then(setStatsData)
      .catch((error) => {
        console.error(error);
        toast.error("Unable to load dashboard statistics.");
      });
  }, []);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-9">
        <p className="text-xs tracking-[0.3em] text-threadora-stone">
          OVERVIEW
        </p>

        <h1 className="mt-3 font-display text-4xl">Dashboard</h1>

        <p className="mt-3 text-sm text-threadora-stone">
          Welcome to your THREADORA store management portal.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="border border-black/10 bg-white p-6">
          <h2 className="font-display text-2xl">Store Management</h2>

          <p className="mt-2 text-sm text-threadora-stone">
            Manage the main parts of your fashion store.
          </p>

          <div className="mt-6 space-y-4">
            {[
              ["Products", "/admin/products", "Manage products and variants"],
              ["Categories", "/admin/categories", "Organize store collections"],
              ["Inventory", "/admin/inventory", "Monitor stock availability"],
            ].map(([title, path, description]) => (
              <a
                key={path}
                href={path}
                className="flex items-center justify-between border-b border-black/10 pb-4"
              >
                <div>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="mt-1 text-xs text-threadora-stone">
                    {description}
                  </p>
                </div>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </section>

        <section className="border border-black/10 bg-white p-6">
          <p className="text-xs tracking-[0.25em] text-threadora-stone">
            STORE STATUS
          </p>

          <h2 className="mt-4 font-display text-2xl">Your store workspace</h2>

          <p className="mt-3 text-sm leading-7 text-threadora-stone">
            Use this dashboard to manage your product catalogue, categories,
            sizes, colors and inventory. Dashboard statistics will be populated
            from PostgreSQL when the admin API is connected.
          </p>

          <div className="mt-6 border border-black/10 bg-threadora-light p-4">
            <p className="text-xs font-medium tracking-widest">THREADORA</p>
            <p className="mt-2 font-display text-xl">
              Modern Fashion. Timeless Style.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminDashboard;
