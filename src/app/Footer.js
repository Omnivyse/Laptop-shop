import Link from "next/link";
import Image from "next/image";

const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2673.3818484255153!2d106.90826081148255!3d47.92899707110115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d969266d6724f7b%3A0xa013be7e198bcfa4!2sComputer%20Mall!5e0!3m2!1sen!2smn!4v1772738706510!5m2!1sen!2smn";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="hayag"
      className="mt-auto scroll-mt-4"
      style={{
        borderTop: "2px solid var(--color-border)",
        background: "linear-gradient(180deg, color-mix(in srgb, var(--color-brand) 12%, #fff) 0%, color-mix(in srgb, var(--color-brand) 6%, #fff) 100%)",
      }}
    >
      <div className="container py-5 px-4 sm:px-4 md:py-8">
        <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-[1fr_320px_320px]">
          <div className="flex flex-col items-center justify-center gap-1.5 text-center lg:items-start lg:text-left">
            <Link href="/" className="relative block h-9 w-24 shrink-0 sm:h-10 sm:w-28 transition-opacity duration-200 hover:opacity-90">
              <Image src="/Logo.jpg" alt="Brothers Laptop Shop" fill className="object-contain object-left" />
            </Link>
            <p className="text-sm font-semibold sm:text-base" style={{ color: "var(--color-text)" }}>
              Brothers Laptop Shop
            </p>
            <p className="text-[11px] sm:text-xs max-w-[280px] sm:max-w-none" style={{ color: "var(--color-text-muted)" }}>
              Америкаас ирсэн шинэ болон хуучин зөөврийн компьютерууд
            </p>
            <nav className="mt-2 flex gap-4 text-sm">
              <Link href="/" className="font-medium transition-opacity duration-200 hover:opacity-80" style={{ color: "var(--color-brand)" }}>
                Нүүр
              </Link>
              <Link href="/products" className="font-medium transition-opacity duration-200 hover:opacity-80" style={{ color: "var(--color-text-muted)" }}>
                Зөөврийн компьютер
              </Link>
            </nav>
          </div>

          <div
            className="rounded-xl border-2 p-3 sm:p-4 transition-shadow duration-200 hover:shadow-md"
            style={{
              borderColor: "var(--color-border)",
              background: "var(--color-bg)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            }}
          >
            <p className="mb-3 text-sm font-semibold" style={{ color: "var(--color-brand)" }}>
              Холбоо барих
            </p>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li className="flex gap-2">
                <span className="shrink-0 font-medium" style={{ color: "var(--color-text)", minWidth: "3.5rem" }}>Хаяг:</span>
                <span style={{ color: "var(--color-text-muted)" }}>Компьютер Молл 1 давхарт 1017, Brothers Laptop Shop</span>
              </li>
              <li className="flex gap-2">
                <span className="shrink-0 font-medium" style={{ color: "var(--color-text)", minWidth: "3.5rem" }}>Утас:</span>
                <a href="tel:86276789" className="font-medium hover:underline" style={{ color: "var(--color-brand)" }}>
                  8627 6789
                </a>
              </li>
              <li className="flex gap-2">
                <span className="shrink-0 font-medium" style={{ color: "var(--color-text)", minWidth: "3.5rem" }}>Цаг:</span>
                <span style={{ color: "var(--color-text-muted)" }}>Өдөр бүр 11:00-20:00</span>
              </li>
            </ul>
          </div>

          <div className="min-w-0">
            <p className="mb-2 text-sm font-semibold" style={{ color: "var(--color-text)" }}>
              Бидний байршил
            </p>
            <div
              className="overflow-hidden rounded-xl border-2"
              style={{ borderColor: "var(--color-border)", background: "var(--color-bg)" }}
            >
              <iframe
                src={MAP_EMBED_URL}
                width="320"
                height="220"
                className="block w-full h-[180px] sm:h-[220px]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Brothers Laptop Shop - Google Map"
              />
            </div>
          </div>
        </div>

        <p
          className="mt-6 border-t pt-4 text-center text-xs"
          style={{ borderColor: "var(--color-border)", color: "var(--color-text-muted)" }}
        >
          © {currentYear} Brothers Laptop Shop. Бүх эрх хуулиар хамгаалагдсан.
        </p>
      </div>
    </footer>
  );
}
