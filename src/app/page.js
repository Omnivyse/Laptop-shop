import HeroCarousel from "./HeroCarousel";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";

async function fetchLaptops() {
  try {
    const baseUrl =
      process.env.NEXT_PUBLIC_BASE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

    const res = await fetch(`${baseUrl}/api/laptops`, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return [];
    }

    const data = await res.json();
    return data.laptops || [];
  } catch (error) {
    console.error("Failed to load laptops", error);
    return [];
  }
}

export default async function Home() {
  const laptops = await fetchLaptops();
  const latestLaptops = [...laptops]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 4);

  return (
    <div className="min-h-screen" style={{ background: "var(--color-bg)" }}>
      <main className="container px-4 py-5 sm:py-8 space-y-8 sm:space-y-10">
        <section className="animate-fade-in-up">
          <HeroCarousel />
        </section>

        <section className="space-y-4 animate-fade-in-up animation-delay-150">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold" style={{ color: "var(--color-text)" }}>Latest Laptops</span>
            </div>
          </div>
          <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {latestLaptops.length === 0 ? (
              <p className="col-span-full py-8 text-center text-sm" style={{ color: "var(--color-text-muted)" }}>
                Одоогоор бүтээгдэхүүн байхгүй байна. Админ панелаас нэмнэ үү.
              </p>
            ) : (
              latestLaptops.map((laptop) => (
                <Link
                  key={laptop._id || laptop.name}
                  href={laptop._id ? `/products/${laptop._id}` : "/products"}
                  className="block"
                >
                  <article className="card card-hover cursor-pointer group">
                    <div
                      className="relative mb-3 h-32 w-full overflow-hidden rounded-xl"
                      style={{ background: "color-mix(in srgb, var(--color-brand) 10%, #fff)" }}
                    >
                      <Image
                        src={laptop.image || "/Logo.jpg"}
                        alt={laptop.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    </div>
                    <h3 className="text-sm font-semibold" style={{ color: "var(--color-text)" }}>{laptop.name}</h3>
                    <p className="mt-1 text-xs" style={{ color: "var(--color-text-muted)" }}>{laptop.brand}</p>
                    <p className="mt-2 text-base font-semibold" style={{ color: "var(--color-brand)" }}>{formatPrice(laptop.price)}</p>
                  </article>
                </Link>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
