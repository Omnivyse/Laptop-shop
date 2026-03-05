"use client";

const text = "Америкаас ирсэн шинэ болон хуучин зөөврийн компьютеруудыг хямд үнээр танд санал болгож байна. 🇺🇸🤗";

export default function TickerBar() {
  return (
    <div className="overflow-hidden border-b py-1 sm:py-1.5" style={{ borderColor: "var(--color-border)", background: "color-mix(in srgb, var(--color-brand) 8%, #fff)" }}>
      <div className="flex animate-ticker whitespace-nowrap text-[11px] sm:text-xs font-medium" style={{ color: "var(--color-brand)" }}>
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
        <span className="mr-8">{text}</span>
      </div>
    </div>
  );
}
