import Link from "next/link";

export const metadata = {
  title: "Admin Panel - LaptopShop",
  description: "Manage products, categories, brands",
};

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg)" }}>
      <header className="border-b py-4" style={{ borderColor: "var(--color-border)", background: "rgba(255,255,255,0.98)" }}>
        <div className="container flex items-center justify-between">
          <h1 className="text-xl font-semibold" style={{ color: "var(--color-brand)" }}>
            Admin Panel
          </h1>
          <Link
            href="/"
            className="text-sm font-medium hover:opacity-80"
            style={{ color: "var(--color-brand)" }}
          >
            ← Нүүр хуудас
          </Link>
        </div>
      </header>
      <div className="container py-6">{children}</div>
    </div>
  );
}
