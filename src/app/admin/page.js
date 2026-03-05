"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { formatPrice } from "@/lib/format";

const defaultProductForm = {
  name: "",
  brand: "",
  price: "",
  description: "",
  images: [],
  category: "",
};

function ProductsSection() {
  const [laptops, setLaptops] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(defaultProductForm);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);

  async function fetchData() {
    setLoading(true);
    try {
      const [lapRes, catRes, brandRes] = await Promise.all([
        fetch("/api/laptops", { credentials: "include" }),
        fetch("/api/categories", { credentials: "include" }),
        fetch("/api/brands", { credentials: "include" }),
      ]);
      const lapData = await lapRes.json();
      const catData = await catRes.json();
      const brandData = await brandRes.json();
      setLaptops(lapData.laptops || []);
      setCategories(catData.categories || []);
      setBrands(brandData.brands || []);
      if (categories.length === 0 && (catData.categories || []).length > 0) setForm((f) => ({ ...f, category: catData.categories[0].name }));
      if (brands.length === 0 && (brandData.brands || []).length > 0) setForm((f) => ({ ...f, brand: brandData.brands[0].name }));
    } catch {
      setMessage({ type: "error", text: "Failed to load data" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      setMessage({ type: "error", text: "Зураг сонгоно уу" });
      return;
    }
    setUploading(true);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", credentials: "include", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");
      setForm((prev) => ({ ...prev, images: [...(prev.images || []), data.url] }));
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Зураг оруулахад алдаа" });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function removeImage(index) {
    setForm((prev) => ({
      ...prev,
      images: (prev.images || []).filter((_, i) => i !== index),
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const imageList = form.images && form.images.length > 0 ? form.images : [];
    if (imageList.length === 0) {
      setMessage({ type: "error", text: "Дор хаяж нэг зураг нэмнэ үү" });
      return;
    }
    setSubmitting(true);
    setMessage(null);
    try {
      const url = editingId ? `/api/laptops/${editingId}` : "/api/laptops";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          brand: form.brand,
          price: Number(form.price),
          description: form.description || "",
          images: imageList,
          category: form.category,
          isPopular: false,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Request failed");
      setMessage({ type: "success", text: editingId ? "Updated." : "Added." });
      setForm(defaultProductForm);
      setEditingId(null);
      fetchData();
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Error" });
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(laptop) {
    setForm({
      name: laptop.name,
      brand: laptop.brand,
      price: String(laptop.price),
      description: laptop.description || "",
      images: Array.isArray(laptop.images) && laptop.images.length > 0 ? laptop.images : (laptop.image ? [laptop.image] : []),
      category: laptop.category,
    });
    setEditingId(laptop._id);
  }

  function cancelEdit() {
    setForm(defaultProductForm);
    setEditingId(null);
  }

  async function handleDelete(id) {
    if (!confirm("Delete this product?")) return;
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/laptops/${id}`, { method: "DELETE", credentials: "include" });
      if (!res.ok) throw new Error("Delete failed");
      setMessage({ type: "success", text: "Deleted." });
      if (editingId === id) cancelEdit();
      fetchData();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      <h2 className="text-lg font-semibold" style={{ color: "var(--color-text)" }}>Бараа оруулах</h2>
      <form onSubmit={handleSubmit} className="card max-w-xl space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Нэр</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required className="w-full rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--color-border)" }} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Брэнд</label>
          <select name="brand" value={form.brand} onChange={handleChange} required className="w-full rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--color-border)" }}>
            <option value="">Сонгох</option>
            {brands.map((b) => (
              <option key={b._id} value={b.name}>{b.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Үнэ</label>
          <input type="number" name="price" value={form.price} onChange={handleChange} required min="0" step="1" className="w-full rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--color-border)" }} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Тайлбар</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} placeholder="Бүтээгдэхүүний тайлбар" className="w-full rounded-lg border px-3 py-2 text-sm resize-y" style={{ borderColor: "var(--color-border)" }} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Зургууд</label>
          <div className="flex flex-wrap items-center gap-3">
            <label className="cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition hover:opacity-90" style={{ borderColor: "var(--color-brand)", color: "var(--color-brand)" }}>
              {uploading ? "Болж байна…" : "Зураг нэмэх"}
              <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" disabled={uploading} />
            </label>
          </div>
          {(form.images && form.images.length > 0) && (
            <ul className="mt-2 flex flex-wrap gap-2">
              {form.images.map((url, index) => (
                <li key={`${url}-${index}`} className="flex items-center gap-1 rounded-lg border p-1" style={{ borderColor: "var(--color-border)" }}>
                  <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded">
                    <Image src={url} alt="" fill className="object-cover" sizes="64px" />
                  </span>
                  <button type="button" onClick={() => removeImage(index)} className="rounded p-1 text-xs font-medium text-red-600 hover:bg-red-50">×</button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Ангилал</label>
          <select name="category" value={form.category} onChange={handleChange} required className="w-full rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--color-border)" }}>
            <option value="">Сонгох</option>
            {categories.map((c) => (
              <option key={c._id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <div className="flex gap-2">
          <button type="submit" disabled={submitting} className="rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50" style={{ background: "var(--color-brand)" }}>
            {submitting ? "Хадгалж байна…" : editingId ? "Шинэчлэх" : "Нэмэх"}
          </button>
          {editingId && (
            <button type="button" onClick={cancelEdit} className="rounded-lg border px-4 py-2 text-sm font-medium" style={{ borderColor: "var(--color-border)", color: "var(--color-text-muted)" }}>Цуцлах</button>
          )}
        </div>
      </form>
      {message && <p className="text-sm" style={{ color: message.type === "error" ? "#b91c1c" : "var(--color-brand)" }}>{message.text}</p>}
      <div>
        <h3 className="mb-3 text-sm font-semibold" style={{ color: "var(--color-text)" }}>Бүтээгдэхүүнүүд ({laptops.length})</h3>
        {loading ? <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Уншиж байна…</p> : laptops.length === 0 ? <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Бараа байхгүй.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse rounded-lg border text-sm" style={{ borderColor: "var(--color-border)" }}>
              <thead>
                <tr style={{ background: "color-mix(in srgb, var(--color-brand) 12%, #fff)" }}>
                  <th className="px-3 py-2 text-left font-medium" style={{ color: "var(--color-text)" }}>Нэр</th>
                  <th className="px-3 py-2 text-left font-medium" style={{ color: "var(--color-text)" }}>Брэнд</th>
                  <th className="px-3 py-2 text-left font-medium" style={{ color: "var(--color-text)" }}>Үнэ</th>
                  <th className="px-3 py-2 text-left font-medium" style={{ color: "var(--color-text)" }}>Ангилал</th>
                  <th className="px-3 py-2 text-right font-medium" style={{ color: "var(--color-text)" }}>Үйлдэл</th>
                </tr>
              </thead>
              <tbody>
                {laptops.map((laptop) => (
                  <tr key={laptop._id} className="border-t" style={{ borderColor: "var(--color-border)" }}>
                    <td className="px-3 py-2" style={{ color: "var(--color-text)" }}>{laptop.name}</td>
                    <td className="px-3 py-2" style={{ color: "var(--color-text-muted)" }}>{laptop.brand}</td>
                    <td className="px-3 py-2" style={{ color: "var(--color-brand)" }}>{formatPrice(laptop.price)}</td>
                    <td className="px-3 py-2" style={{ color: "var(--color-text-muted)" }}>{laptop.category}</td>
                    <td className="px-3 py-2 text-right">
                      <button type="button" onClick={() => startEdit(laptop)} className="mr-2 font-medium hover:opacity-80" style={{ color: "var(--color-brand)" }}>Засах</button>
                      <button type="button" onClick={() => handleDelete(laptop._id)} disabled={submitting} className="font-medium text-red-600 hover:opacity-80 disabled:opacity-50">Устгах</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function CategoriesSection() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  async function fetchCategories() {
    setLoading(true);
    try {
      const res = await fetch("/api/categories", { credentials: "include" });
      const data = await res.json();
      setCategories(data.categories || []);
    } catch {
      setMessage({ type: "error", text: "Failed to load" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setMessage({ type: "success", text: "Нэмэгдлээ." });
      setName("");
      fetchCategories();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Устгах уу?")) return;
    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE", credentials: "include" });
      if (!res.ok) throw new Error("Failed");
      setMessage({ type: "success", text: "Устгагдлаа." });
      fetchCategories();
    } catch {
      setMessage({ type: "error", text: "Устгаж чадсангүй" });
    }
  }

  return (
    <div className="space-y-8">
      <h2 className="text-lg font-semibold" style={{ color: "var(--color-text)" }}>Ангилал оруулах</h2>
      <form onSubmit={handleSubmit} className="card max-w-md space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Ангилалын нэр</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Жишээ: Ultrabooks" className="w-full rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--color-border)" }} />
        </div>
        <button type="submit" disabled={submitting} className="rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50" style={{ background: "var(--color-brand)" }}>{submitting ? "Хадгалж байна…" : "Нэмэх"}</button>
      </form>
      {message && <p className="text-sm" style={{ color: message.type === "error" ? "#b91c1c" : "var(--color-brand)" }}>{message.text}</p>}
      <div>
        <h3 className="mb-3 text-sm font-semibold" style={{ color: "var(--color-text)" }}>Ангилалууд ({categories.length})</h3>
        {loading ? <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Уншиж байна…</p> : categories.length === 0 ? <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Ангилал байхгүй.</p> : (
          <ul className="space-y-2">
            {categories.map((c) => (
              <li key={c._id} className="flex items-center justify-between rounded-lg border px-4 py-2" style={{ borderColor: "var(--color-border)" }}>
                <span style={{ color: "var(--color-text)" }}>{c.name}</span>
                <button type="button" onClick={() => handleDelete(c._id)} className="text-sm font-medium text-red-600 hover:opacity-80">Устгах</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function BrandsSection() {
  const [brands, setBrands] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState(null);

  async function fetchBrands() {
    setLoading(true);
    try {
      const res = await fetch("/api/brands", { credentials: "include" });
      const data = await res.json();
      setBrands(data.brands || []);
    } catch {
      setMessage({ type: "error", text: "Failed to load" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchBrands();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/brands", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      setMessage({ type: "success", text: "Нэмэгдлээ." });
      setName("");
      fetchBrands();
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Устгах уу?")) return;
    try {
      const res = await fetch(`/api/brands/${id}`, { method: "DELETE", credentials: "include" });
      if (!res.ok) throw new Error("Failed");
      setMessage({ type: "success", text: "Устгагдлаа." });
      fetchBrands();
    } catch {
      setMessage({ type: "error", text: "Устгаж чадсангүй" });
    }
  }

  return (
    <div className="space-y-8">
      <h2 className="text-lg font-semibold" style={{ color: "var(--color-text)" }}>Брэнд оруулах</h2>
      <form onSubmit={handleSubmit} className="card max-w-md space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Брэндийн нэр</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Жишээ: Dell" className="w-full rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--color-border)" }} />
        </div>
        <button type="submit" disabled={submitting} className="rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50" style={{ background: "var(--color-brand)" }}>{submitting ? "Хадгалж байна…" : "Нэмэх"}</button>
      </form>
      {message && <p className="text-sm" style={{ color: message.type === "error" ? "#b91c1c" : "var(--color-brand)" }}>{message.text}</p>}
      <div>
        <h3 className="mb-3 text-sm font-semibold" style={{ color: "var(--color-text)" }}>Брэндүүд ({brands.length})</h3>
        {loading ? <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Уншиж байна…</p> : brands.length === 0 ? <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Брэнд байхгүй.</p> : (
          <ul className="space-y-2">
            {brands.map((b) => (
              <li key={b._id} className="flex items-center justify-between rounded-lg border px-4 py-2" style={{ borderColor: "var(--color-border)" }}>
                <span style={{ color: "var(--color-text)" }}>{b.name}</span>
                <button type="button" onClick={() => handleDelete(b._id)} className="text-sm font-medium text-red-600 hover:opacity-80">Устгах</button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function CarouselSection() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState(null);
  const [urlInput, setUrlInput] = useState("");

  async function fetchCarousel() {
    setLoading(true);
    try {
      const res = await fetch("/api/carousel", { credentials: "include" });
      const data = await res.json();
      setSlides(Array.isArray(data.slides) ? data.slides : []);
    } catch {
      setMessage({ type: "error", text: "Уншиж чадсангүй" });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCarousel();
  }, []);

  async function saveSlides(newSlides) {
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/carousel", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slides: newSlides }),
      });
      if (!res.ok) throw new Error("Хадгалахад алдаа гарлаа");
      setSlides(newSlides);
      setMessage({ type: "success", text: "Хадгалагдлаа." });
    } catch (err) {
      setMessage({ type: "error", text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      setMessage({ type: "error", text: "Зураг сонгоно уу" });
      return;
    }
    setUploading(true);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", credentials: "include", body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Upload failed");
      await saveSlides([...slides, data.url]);
    } catch (err) {
      setMessage({ type: "error", text: err.message || "Зураг оруулахад алдаа" });
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  function handleAddUrl(e) {
    e.preventDefault();
    const url = urlInput.trim();
    if (!url) return;
    saveSlides([...slides, url]);
    setUrlInput("");
  }

  function handleRemove(index) {
    const newSlides = slides.filter((_, i) => i !== index);
    saveSlides(newSlides);
  }

  function handleMoveUp(index) {
    if (index <= 0) return;
    const newSlides = [...slides];
    [newSlides[index - 1], newSlides[index]] = [newSlides[index], newSlides[index - 1]];
    saveSlides(newSlides);
  }

  function handleMoveDown(index) {
    if (index >= slides.length - 1) return;
    const newSlides = [...slides];
    [newSlides[index], newSlides[index + 1]] = [newSlides[index + 1], newSlides[index]];
    saveSlides(newSlides);
  }

  return (
    <div className="space-y-8">
      <h2 className="text-lg font-semibold" style={{ color: "var(--color-text)" }}>Кэрүүсел удирдлага</h2>
      <div className="card max-w-2xl space-y-4">
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
          Нүүр хуудсын кэрүүсел дээр харагдах зургуудыг нэмэх, устгах, дарааллыг өөрчлөх.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <label className="cursor-pointer rounded-lg border px-4 py-2 text-sm font-medium transition hover:opacity-90" style={{ borderColor: "var(--color-brand)", color: "var(--color-brand)" }}>
            {uploading ? "Болж байна…" : "Зураг сонгох"}
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" disabled={uploading} />
          </label>
          <form onSubmit={handleAddUrl} className="flex gap-2">
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Эсвэл зурагны URL оруулна уу"
              className="rounded-lg border px-3 py-2 text-sm w-56"
              style={{ borderColor: "var(--color-border)" }}
            />
            <button type="submit" disabled={submitting || !urlInput.trim()} className="rounded-lg px-3 py-2 text-sm font-medium text-white disabled:opacity-50" style={{ background: "var(--color-brand)" }}>Нэмэх</button>
          </form>
        </div>
      </div>
      {message && <p className="text-sm" style={{ color: message.type === "error" ? "#b91c1c" : "var(--color-brand)" }}>{message.text}</p>}
      <div>
        <h3 className="mb-3 text-sm font-semibold" style={{ color: "var(--color-text)" }}>Кэрүүсел зургууд ({slides.length})</h3>
        {loading ? <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Уншиж байна…</p> : slides.length === 0 ? <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Зураг байхгүй. Дээрхээс нэмнэ үү.</p> : (
          <ul className="space-y-3">
            {slides.map((url, index) => (
              <li key={`${url}-${index}`} className="flex items-center gap-3 rounded-lg border p-3" style={{ borderColor: "var(--color-border)" }}>
                <span className="relative h-14 w-20 shrink-0 overflow-hidden rounded border" style={{ borderColor: "var(--color-border)" }}>
                  <Image src={url} alt="" fill className="object-cover" sizes="80px" />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm" style={{ color: "var(--color-text-muted)" }}>{url}</span>
                <div className="flex shrink-0 gap-1">
                  <button type="button" onClick={() => handleMoveUp(index)} disabled={index === 0 || submitting} className="rounded border px-2 py-1 text-xs disabled:opacity-40" style={{ borderColor: "var(--color-border)" }}>↑</button>
                  <button type="button" onClick={() => handleMoveDown(index)} disabled={index === slides.length - 1 || submitting} className="rounded border px-2 py-1 text-xs disabled:opacity-40" style={{ borderColor: "var(--color-border)" }}>↓</button>
                  <button type="button" onClick={() => handleRemove(index)} disabled={submitting} className="rounded px-2 py-1 text-xs font-medium text-red-600 hover:opacity-80 disabled:opacity-50">Устгах</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const TABS = [
  { id: "products", label: "Бараа оруулах" },
  { id: "categories", label: "Ангилал оруулах" },
  { id: "brands", label: "Брэнд оруулах" },
  { id: "carousel", label: "Кэрүүсел удирдлага" },
];

export default function AdminPage() {
  const [authLoading, setAuthLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [tab, setTab] = useState("products");

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        const data = await res.json();
        setIsLoggedIn(!!data.ok);
      } catch {
        setIsLoggedIn(false);
      } finally {
        setAuthLoading(false);
      }
    }
    checkAuth();
  }, []);

  async function handleLogin(e) {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setLoginError(data.message || "Invalid password");
        return;
      }
      setIsLoggedIn(true);
    } catch {
      setLoginError("Login failed");
    } finally {
      setLoginLoading(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
      setIsLoggedIn(false);
    } catch {}
  }

  if (authLoading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>Уншиж байна…</p>
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="mx-auto max-w-sm">
        <h2 className="mb-4 text-xl font-semibold" style={{ color: "var(--color-text)" }}>Admin нэвтрэх</h2>
        <form onSubmit={handleLogin} className="card space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium" style={{ color: "var(--color-text-muted)" }}>Нууц үг</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Нууц үгээ оруулна уу"
              className="w-full rounded-lg border px-3 py-2 text-sm"
              style={{ borderColor: "var(--color-border)" }}
              autoComplete="current-password"
            />
          </div>
          {loginError && <p className="text-sm text-red-600">{loginError}</p>}
          <button type="submit" disabled={loginLoading} className="w-full rounded-lg px-4 py-2 text-sm font-medium text-white disabled:opacity-50" style={{ background: "var(--color-brand)" }}>
            {loginLoading ? "Нэвтэрч байна…" : "Нэвтрэх"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 md:flex-row md:gap-8">
      <aside className="w-full shrink-0 md:w-52">
        <nav className="rounded-xl border p-2" style={{ borderColor: "var(--color-border)", background: "rgba(255,255,255,0.5)" }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className="mb-1 w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium transition last:mb-0"
              style={{
                background: tab === t.id ? "var(--color-brand)" : "transparent",
                color: tab === t.id ? "#fff" : "var(--color-text-muted)",
              }}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border px-3 py-1.5 text-sm font-medium"
            style={{ borderColor: "var(--color-border)", color: "var(--color-text-muted)" }}
          >
            Гарах
          </button>
        </div>
      </aside>
      <main className="min-w-0 flex-1">
        {tab === "products" && <ProductsSection />}
        {tab === "categories" && <CategoriesSection />}
        {tab === "brands" && <BrandsSection />}
        {tab === "carousel" && <CarouselSection />}
      </main>
    </div>
  );
}
