import { notFound } from "next/navigation";
import { formatPrice } from "@/lib/format";
import ProductGallery from "./Gallery";

async function fetchLaptop(id) {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
    const res = await fetch(`${baseUrl}/api/laptops/${id}`, { cache: "no-store" });
    if (!res.ok) return null;
    const data = await res.json();
    return data.laptop || null;
  } catch (error) {
    console.error("Failed to load laptop", error);
    return null;
  }
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const laptop = await fetchLaptop(id);
  if (!laptop) {
    notFound();
  }

  const images =
    Array.isArray(laptop.images) && laptop.images.length > 0
      ? laptop.images
      : laptop.image
      ? [laptop.image]
      : [];

  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg)" }}>
      <main className="container px-4 py-5 sm:py-8 md:py-10">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 md:grid-cols-[1fr,380px] lg:gap-12">
          <section className="min-w-0 animate-fade-in-up">
            <ProductGallery images={images} name={laptop.name} />
          </section>

          <section
            className="space-y-5 sm:space-y-6 rounded-xl sm:rounded-2xl border p-4 sm:p-6 shadow-sm md:sticky md:top-8 animate-fade-in-up animation-delay-150"
            style={{
              borderColor: "var(--color-border)",
              background: "var(--color-bg)",
            }}
          >
            <div className="border-b pb-4" style={{ borderColor: "var(--color-border)" }}>
              <h1 className="text-lg font-semibold leading-tight sm:text-xl md:text-2xl" style={{ color: "var(--color-text)" }}>
                {laptop.name}
              </h1>
              <p className="mt-2 text-sm" style={{ color: "var(--color-text-muted)" }}>
                Брэнд: {laptop.brand}
              </p>
            </div>

            <p className="text-xl sm:text-2xl font-bold" style={{ color: "var(--color-brand)" }}>
              {formatPrice(laptop.price)}
            </p>

            {laptop.description && (
              <div
                className="rounded-xl border p-4"
                style={{ borderColor: "var(--color-border)", background: "color-mix(in srgb, var(--color-brand) 6%, #fff)" }}
              >
                <h2 className="mb-2 text-sm font-semibold" style={{ color: "var(--color-text)" }}>
                  Тайлбар
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-text)", whiteSpace: "pre-line" }}>
                  {laptop.description}
                </p>
              </div>
            )}

            <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
              Ангилал: {laptop.category}
            </p>

            <div
              className="rounded-xl border p-3 text-center text-sm transition-all duration-200 hover:shadow-md"
              style={{
                borderColor: "var(--color-brand)",
                background: "color-mix(in srgb, var(--color-brand) 12%, #fff)",
                color: "var(--color-text)",
              }}
            >
              Авах бол салбар дээрээс очиж аваарай 😊
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

