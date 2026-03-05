import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

async function fetchLaptops() {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
    const res = await fetch(`${baseUrl}/api/laptops`, { next: { revalidate: 60 } });
    if (!res.ok) return [];
    const data = await res.json();
    return data.laptops || [];
  } catch (error) {
    console.error("Failed to load laptops", error);
    return [];
  }
}

function groupByCategory(laptops) {
  const groups = {};
  for (const laptop of laptops) {
    const cat = laptop.category || "Other";
    if (!groups[cat]) groups[cat] = [];
    groups[cat].push(laptop);
  }
  return groups;
}

function categoryToId(category) {
  return `category-${String(category).replace(/\s+/g, "-")}`;
}

export const metadata = {
  title: "Зөөврийн компьютер - LaptopShop",
  description: "Бүх зөөврийн компьютер, брэнд болон үнэ.",
};

export default async function ProductsPage() {
  const laptops = await fetchLaptops();
  const byCategory = groupByCategory(laptops);
  const categories = Object.keys(byCategory).sort();

  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg)" }}>
      <main className="container px-4 py-5 sm:py-8">
        <div className="animate-fade-in-up">
          <h1 className="text-2xl font-semibold md:text-3xl" style={{ color: "var(--color-text)" }}>
            Зөөврийн компьютер
          </h1>
          <p className="mt-1" style={{ color: "var(--color-text-muted)" }}>
            Бүх бүтээгдэхүүн, брэнд болон үнээр.
          </p>
        </div>

        {categories.length > 0 && (
          <nav className="mt-4 sm:mt-6 flex flex-wrap gap-2 animate-fade-in-up animation-delay-150" aria-label="Ангилал">
            <p className="sr-only">Ангилалаар сонгох:</p>
            {categories.map((category) => (
              <a
                key={category}
                href={`#${categoryToId(category)}`}
                className="chip"
              >
                {category}
              </a>
            ))}
          </nav>
        )}

        {categories.length === 0 ? (
          <p className="mt-8 animate-fade-in" style={{ color: "var(--color-text-muted)" }}>Одоогоор бүтээгдэхүүн байхгүй байна.</p>
        ) : (
          <div className="mt-6 sm:mt-8 space-y-8 sm:space-y-10">
            {categories.map((category) => (
              <section
                key={category}
                id={categoryToId(category)}
                className="scroll-mt-6"
              >
                <h2 className="mb-4 text-lg font-semibold" style={{ color: "var(--color-brand)" }}>{category}</h2>
                <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {byCategory[category].map((laptop) => (
                    <Link
                      key={laptop._id || laptop.name}
                      href={laptop._id ? `/products/${laptop._id}` : "/products"}
                      className="block"
                    >
                      <article className="card card-hover flex flex-col cursor-pointer group">
                        <div
                          className="relative mb-3 aspect-video w-full overflow-hidden rounded-xl"
                          style={{ background: "color-mix(in srgb, var(--color-brand) 10%, #fff)" }}
                        >
                          <Image
                            src={laptop.image || "/Logo.jpg"}
                            alt={laptop.name}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          />
                        </div>
                        <h3 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{laptop.name}</h3>
                        <p className="mt-1 text-xs" style={{ color: "var(--color-text-muted)" }}>Брэнд: {laptop.brand}</p>
                        {laptop.description && (
                          <p className="mt-1 line-clamp-2 text-xs" style={{ color: "var(--color-text-muted)" }}>{laptop.description}</p>
                        )}
                        <p className="mt-2 text-base font-semibold" style={{ color: "var(--color-brand)" }}>
                          {formatPrice(laptop.price)}
                        </p>
                        <p className="mt-1 text-xs" style={{ color: "var(--color-text-muted)" }}>Ангилал: {laptop.category}</p>
                      </article>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
