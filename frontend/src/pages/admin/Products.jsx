import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Plus, Search, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { deleteAdminProduct, getAdminProductOptions, getAdminProducts } from "../../services/adminService";

const money = (value) => `Rs. ${Number(value || 0).toLocaleString("en-PK")}`;

export default function Products() {
  const [products, setProducts] = useState([]);
  const [options, setOptions] = useState({ categories: [], brands: [] });
  const [filters, setFilters] = useState({ search: "", categoryId: "", brandId: "", status: "all" });
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const result = await getAdminProducts({ ...filters, page, limit: 10 });
      setProducts(result.data || []);
      setPagination(result.pagination || { pages: 1, total: 0 });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  useEffect(() => {
    getAdminProductOptions().then(setOptions).catch((error) => {
      toast.error(error.response?.data?.message || "Unable to load product filters.");
    });
  }, []);

  useEffect(() => { loadProducts(); }, [loadProducts]);

  const applySearch = (event) => {
    event.preventDefault();
    setPage(1);
    setFilters((current) => ({ ...current, search: searchInput.trim() }));
  };

  const updateFilter = (name, value) => {
    setPage(1);
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const archive = async (product) => {
    if (!window.confirm(`Archive “${product.name}”? It will be hidden from the storefront, while order history is preserved.`)) return;
    setDeleting(product.id);
    try {
      await deleteAdminProduct(product.id);
      toast.success("Product archived.");
      await loadProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to archive product.");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <section className="mx-auto max-w-7xl">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.3em] text-threadora-stone">CATALOGUE</p>
          <h1 className="mt-3 font-display text-4xl">Products</h1>
          <p className="mt-2 text-sm text-threadora-stone">{pagination.total} products in PostgreSQL</p>
        </div>
        <Link to="/admin/products/new" className="inline-flex items-center gap-2 bg-threadora-dark px-5 py-3 text-xs tracking-widest text-white hover:bg-threadora-stone">
          <Plus size={16} /> ADD PRODUCT
        </Link>
      </div>

      <div className="mb-5 grid gap-3 bg-white p-4 md:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_190px_190px_160px]">
        <form onSubmit={applySearch} className="flex border border-black/15">
          <input value={searchInput} onChange={(event) => setSearchInput(event.target.value)} placeholder="Search name, SKU, size or color" className="min-w-0 flex-1 px-3 py-2 text-sm outline-none" />
          <button aria-label="Search products" className="px-3"><Search size={17} /></button>
        </form>
        <select aria-label="Filter by category" value={filters.categoryId} onChange={(event) => updateFilter("categoryId", event.target.value)} className="border border-black/15 bg-white px-3 py-2 text-sm">
          <option value="">All categories</option>
          {options.categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <select aria-label="Filter by brand" value={filters.brandId} onChange={(event) => updateFilter("brandId", event.target.value)} className="border border-black/15 bg-white px-3 py-2 text-sm">
          <option value="">All brands</option>
          {options.brands.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <select aria-label="Filter by status" value={filters.status} onChange={(event) => updateFilter("status", event.target.value)} className="border border-black/15 bg-white px-3 py-2 text-sm">
          <option value="all">All statuses</option><option value="active">Active</option><option value="archived">Archived</option>
        </select>
      </div>

      <div className="overflow-hidden border border-black/10 bg-white">
        {loading ? <p className="p-10 text-center text-sm text-threadora-stone">Loading products…</p> : products.length === 0 ? <p className="p-10 text-center text-sm text-threadora-stone">No products match these filters.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-black/10 bg-threadora-light text-[10px] tracking-widest text-threadora-stone">
                <tr><th className="px-5 py-4">PRODUCT</th><th className="px-4 py-4">CATEGORY / BRAND</th><th className="px-4 py-4">PRICE</th><th className="px-4 py-4">VARIANTS / STOCK</th><th className="px-4 py-4">STATUS</th><th className="px-5 py-4 text-right">ACTIONS</th></tr>
              </thead>
              <tbody>
                {products.map((product) => {
                  const stock = product.variants.reduce((total, variant) => total + Number(variant.stock || 0), 0);
                  return <tr key={product.id} className="border-b border-black/5 last:border-0">
                    <td className="px-5 py-4"><div className="flex items-center gap-3"><img src={product.imageUrl || "/favicon.svg"} alt="" className="h-14 w-11 bg-threadora-light object-cover" /><div><p className="font-medium">{product.name}</p><p className="mt-1 text-xs text-threadora-stone">ID {product.id}{product.featured ? " · Featured" : ""}</p></div></div></td>
                    <td className="px-4 py-4"><p>{product.categoryName}</p><p className="mt-1 text-xs text-threadora-stone">{product.brandName || "No brand"}</p></td>
                    <td className="px-4 py-4">{money(product.basePrice)}</td>
                    <td className="px-4 py-4">{product.variants.length} variants<p className="mt-1 text-xs text-threadora-stone">{stock} in stock</p></td>
                    <td className="px-4 py-4"><span className={`text-xs ${product.active ? "text-emerald-700" : "text-threadora-stone"}`}>{product.active ? "Active" : "Archived"}</span></td>
                    <td className="px-5 py-4"><div className="flex justify-end gap-2">
                      {product.active && <Link to={`/admin/products/${product.id}/edit`} aria-label={`Edit ${product.name}`} className="border border-black/10 p-2 hover:bg-threadora-light"><Pencil size={16} /></Link>}
                      {product.active && <button onClick={() => archive(product)} disabled={deleting === product.id} aria-label={`Archive ${product.name}`} className="border border-black/10 p-2 text-red-700 hover:bg-red-50 disabled:opacity-50"><Trash2 size={16} /></button>}
                    </div></td>
                  </tr>;
                })}
              </tbody>
            </table>
          </div>
        )}
        <div className="flex items-center justify-between border-t border-black/10 px-5 py-4 text-xs text-threadora-stone">
          <span>Page {page} of {Math.max(1, pagination.pages)}</span>
          <div className="flex gap-2"><button disabled={page <= 1 || loading} onClick={() => setPage((value) => value - 1)} className="border border-black/15 px-3 py-2 disabled:opacity-40">Previous</button><button disabled={page >= pagination.pages || loading} onClick={() => setPage((value) => value + 1)} className="border border-black/15 px-3 py-2 disabled:opacity-40">Next</button></div>
        </div>
      </div>
    </section>
  );
}
