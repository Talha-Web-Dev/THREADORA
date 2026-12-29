import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  createAdminBrand,
  createAdminCategory,
  createAdminProduct,
  getAdminProduct,
  getAdminProductOptions,
  updateAdminProduct,
} from "../../services/adminService";

const emptyVariant = () => ({
  id: null,
  sku: "",
  size: "",
  color: "",
  price: "",
  stock: "0",
});
const emptyProduct = () => ({
  name: "",
  categoryId: "",
  brandId: "",
  description: "",
  basePrice: "",
  imageUrl: "",
  featured: false,
  variants: [emptyVariant()],
});
const inputClass =
  "w-full border border-black/15 bg-white px-3 py-3 text-sm outline-none focus:border-threadora-dark";

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const [form, setForm] = useState(emptyProduct);
  const [options, setOptions] = useState({
    categories: [{ id: "", name: "Select Category" }],
    brands: [{ id: "", name: "Select Brand" }],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categoryName, setCategoryName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [showCategoryCreator, setShowCategoryCreator] = useState(false);
  const [showBrandCreator, setShowBrandCreator] = useState(false);
  const [savingOption, setSavingOption] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      getAdminProductOptions(),
      editing ? getAdminProduct(id) : Promise.resolve(null),
    ])
      .then(([loadedOptions, product]) => {
        if (!active) return;
        setOptions(loadedOptions);
        setShowCategoryCreator(loadedOptions.categories.length === 0);
        setShowBrandCreator(loadedOptions.brands.length === 0);
        if (product) {
          setForm({
            name: product.name || "",
            categoryId: String(product.categoryId || ""),
            brandId: product.brandId ? String(product.brandId) : "",
            description: product.description || "",
            basePrice: String(product.basePrice ?? ""),
            imageUrl: product.imageUrl || "",
            featured: Boolean(product.featured),
            variants: (product.variants || []).map((variant) => ({
              ...variant,
              id: variant.id,
              price: String(variant.price),
              stock: String(variant.stock),
            })),
          });
        }
      })
      .catch((error) =>
        toast.error(
          error.response?.data?.message || "Unable to load product form.",
        ),
      )
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [editing, id]);

  const setField = (name, value) =>
    setForm((current) => ({ ...current, [name]: value }));

  const addCategory = async (event) => {
    event.preventDefault();
    setSavingOption(true);
    try {
      const category = await createAdminCategory(categoryName);
      setOptions((current) => ({
        ...current,
        categories: [...current.categories, category].sort((a, b) =>
          a.name.localeCompare(b.name),
        ),
      }));
      setField("categoryId", String(category.id));
      setCategoryName("");
      setShowCategoryCreator(false);
      toast.success("Category added and selected.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add category.");
    } finally {
      setSavingOption(false);
    }
  };

  const addBrand = async (event) => {
    event.preventDefault();
    setSavingOption(true);
    try {
      const brand = await createAdminBrand(brandName);
      setOptions((current) => ({
        ...current,
        brands: [...current.brands, brand].sort((a, b) =>
          a.name.localeCompare(b.name),
        ),
      }));
      setField("brandId", String(brand.id));
      setBrandName("");
      setShowBrandCreator(false);
      toast.success("Brand added and selected.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to add brand.");
    } finally {
      setSavingOption(false);
    }
  };
  const setVariant = (index, name, value) =>
    setForm((current) => ({
      ...current,
      variants: current.variants.map((variant, variantIndex) =>
        variantIndex === index ? { ...variant, [name]: value } : variant,
      ),
    }));

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      categoryId: Number(form.categoryId),
      brandId: form.brandId ? Number(form.brandId) : null,
      basePrice: Number(form.basePrice),
      variants: form.variants.map((variant) => ({
        ...variant,
        price: Number(variant.price),
        stock: Number(variant.stock),
      })),
    };
    try {
      if (editing) await updateAdminProduct(id, payload);
      else await createAdminProduct(payload);
      toast.success(editing ? "Product updated." : "Product created.");
      navigate("/admin/products");
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save product.");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return (
      <p className="p-10 text-center text-sm text-threadora-stone">
        Loading product form…
      </p>
    );

  return (
    <section className="mx-auto max-w-5xl">
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] text-threadora-stone">
          CATALOGUE
        </p>
        <h1 className="mt-3 font-display text-4xl">
          {editing ? "Edit product" : "Add product"}
        </h1>
      </div>
      <form onSubmit={submit} className="space-y-6">
        <section className="grid gap-5 border border-black/10 bg-white p-5 sm:grid-cols-2 sm:p-7">
          <label className="text-xs tracking-wider">
            PRODUCT NAME
            <input
              required
              maxLength={150}
              value={form.name}
              onChange={(event) => setField("name", event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-xs tracking-wider">
            BASE PRICE (RS.)
            <input
              required
              min="0"
              step="0.01"
              type="number"
              value={form.basePrice}
              onChange={(event) => setField("basePrice", event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <div>
            <label className="text-xs tracking-wider">
              CATEGORY
              <select
                required
                value={form.categoryId}
                onChange={(event) => setField("categoryId", event.target.value)}
                className={`${inputClass} mt-2`}
              >
                <option value="">
                  {options.categories.length ? "Select category" : "No categories yet"}
                </option>
                {options.categories.filter((item) => item.id).map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </label>
            {showCategoryCreator ? (
              <form onSubmit={addCategory} className="mt-2 flex gap-2">
                <input required maxLength={100} value={categoryName} onChange={(event) => setCategoryName(event.target.value)} placeholder="New category name" className="min-w-0 flex-1 border border-black/15 px-3 py-2 text-sm" />
                <button disabled={savingOption} className="bg-threadora-dark px-3 py-2 text-xs text-white disabled:opacity-50">{savingOption ? "ADDING…" : "ADD"}</button>
              </form>
            ) : (
              <button type="button" onClick={() => setShowCategoryCreator(true)} className="mt-2 text-xs underline underline-offset-4">+ Add category</button>
            )}
          </div>
          <div>
            <label className="text-xs tracking-wider">
              BRAND
              <select
                value={form.brandId}
                onChange={(event) => setField("brandId", event.target.value)}
                className={`${inputClass} mt-2`}
              >
                <option value="">No brand</option>
                {options.brands.filter((item) => item.id).map((item) => (
                  <option key={item.id} value={item.id}>{item.name}</option>
                ))}
              </select>
            </label>
            {showBrandCreator ? (
              <form onSubmit={addBrand} className="mt-2 flex gap-2">
                <input required maxLength={100} value={brandName} onChange={(event) => setBrandName(event.target.value)} placeholder="New brand name" className="min-w-0 flex-1 border border-black/15 px-3 py-2 text-sm" />
                <button disabled={savingOption} className="bg-threadora-dark px-3 py-2 text-xs text-white disabled:opacity-50">{savingOption ? "ADDING…" : "ADD"}</button>
              </form>
            ) : (
              <button type="button" onClick={() => setShowBrandCreator(true)} className="mt-2 text-xs underline underline-offset-4">+ Add brand</button>
            )}
          </div>
          <label className="text-xs tracking-wider sm:col-span-2">
            IMAGE URL
            <input
              type="url"
              value={form.imageUrl}
              onChange={(event) => setField("imageUrl", event.target.value)}
              placeholder="https://…"
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="text-xs tracking-wider sm:col-span-2">
            DESCRIPTION
            <textarea
              rows={4}
              value={form.description}
              onChange={(event) => setField("description", event.target.value)}
              className={`${inputClass} mt-2`}
            />
          </label>
          <label className="flex items-center gap-3 text-sm sm:col-span-2">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => setField("featured", event.target.checked)}
            />{" "}
            Feature this product in the storefront
          </label>
        </section>

        <section className="border border-black/10 bg-white p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl">Variants and inventory</h2>
              <p className="mt-1 text-xs text-threadora-stone">
                Each size and color combination has its own SKU, price and stock
                level.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setForm((current) => ({
                  ...current,
                  variants: [...current.variants, emptyVariant()],
                }))
              }
              className="inline-flex items-center gap-2 border border-black/15 px-3 py-2 text-xs tracking-widest"
            >
              <Plus size={15} /> ADD VARIANT
            </button>
          </div>
          <div className="space-y-4">
            {form.variants.map((variant, index) => (
              <div
                key={variant.id || `new-${index}`}
                className="grid gap-3 border border-black/10 p-4 sm:grid-cols-2 lg:grid-cols-[1.1fr_0.8fr_1fr_0.9fr_0.8fr_auto]"
              >
                <label className="text-[10px] tracking-wider">
                  SKU
                  <input
                    required
                    maxLength={50}
                    value={variant.sku}
                    onChange={(event) =>
                      setVariant(index, "sku", event.target.value)
                    }
                    className={`${inputClass} mt-2`}
                  />
                </label>
                <label className="text-[10px] tracking-wider">
                  SIZE
                  <input
                    required
                    maxLength={20}
                    value={variant.size}
                    onChange={(event) =>
                      setVariant(index, "size", event.target.value)
                    }
                    placeholder="M, XL, 4Y"
                    className={`${inputClass} mt-2`}
                  />
                </label>
                <label className="text-[10px] tracking-wider">
                  COLOR
                  <input
                    required
                    maxLength={50}
                    value={variant.color}
                    onChange={(event) =>
                      setVariant(index, "color", event.target.value)
                    }
                    className={`${inputClass} mt-2`}
                  />
                </label>
                <label className="text-[10px] tracking-wider">
                  PRICE (RS.)
                  <input
                    required
                    min="0"
                    step="0.01"
                    type="number"
                    value={variant.price}
                    onChange={(event) =>
                      setVariant(index, "price", event.target.value)
                    }
                    className={`${inputClass} mt-2`}
                  />
                </label>
                <label className="text-[10px] tracking-wider">
                  STOCK
                  <input
                    required
                    min="0"
                    step="1"
                    type="number"
                    value={variant.stock}
                    onChange={(event) =>
                      setVariant(index, "stock", event.target.value)
                    }
                    className={`${inputClass} mt-2`}
                  />
                </label>
                <button
                  type="button"
                  disabled={form.variants.length === 1}
                  onClick={() =>
                    setForm((current) => ({
                      ...current,
                      variants: current.variants.filter(
                        (_, variantIndex) => variantIndex !== index,
                      ),
                    }))
                  }
                  aria-label={`Remove variant ${index + 1}`}
                  className="self-end border border-black/10 p-3 text-red-700 disabled:opacity-30"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-end gap-3">
          <Link
            to="/admin/products"
            className="border border-black/15 px-5 py-3 text-xs tracking-widest"
          >
            CANCEL
          </Link>
          <button
            disabled={saving}
            className="bg-threadora-dark px-6 py-3 text-xs tracking-widest text-white disabled:opacity-60"
          >
            {saving ? "SAVING…" : editing ? "SAVE CHANGES" : "CREATE PRODUCT"}
          </button>
        </div>
      </form>
    </section>
  );
}
