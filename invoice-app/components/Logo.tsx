"use client";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "dark" | "light" | "gold";
}

export default function Logo({ size = "md", variant = "dark" }: LogoProps) {
  const sizes = {
    sm: { width: 40, height: 36, text: "text-sm", tagline: "text-[6px]" },
    md: { width: 60, height: 54, text: "text-lg", tagline: "text-[8px]" },
    lg: { width: 80, height: 72, text: "text-2xl", tagline: "text-[10px]" },
  };

  const colors = {
    dark: { chevron: "#D3A357", text: "#141414", tagline: "#737373" },
    light: { chevron: "#D3A357", text: "#FFFFFF", tagline: "#D4D4D4" },
    gold: { chevron: "#D3A357", text: "#D3A357", tagline: "#D3A357" },
  };

  const s = sizes[size];
  const c = colors[variant];

  return (
    <div className="flex flex-col items-center">
      {/* Gold Chevron / Roof Icon */}
      <svg
        width={s.width}
        height={s.height}
        viewBox="0 0 60 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M30 2L56 28L48 28L30 12L12 28L4 28L30 2Z"
          fill={c.chevron}
        />
        <path
          d="M30 16L52 36L44 36L30 24L16 36L8 36L30 16Z"
          fill={c.chevron}
          opacity="0.7"
        />
        <path
          d="M30 30L48 46L42 46L30 36L18 46L12 46L30 30Z"
          fill={c.chevron}
          opacity="0.4"
        />
      </svg>
      {/* Company Name */}
      <div className="mt-1 flex flex-col items-center leading-tight">
        <span
          className={`${s.text} font-bold tracking-[0.3em]`}
          style={{ fontFamily: "var(--font-playfair)", color: c.text }}
        >
          ZAF BAT
        </span>
        <span
          className={`${s.tagline} tracking-[0.15em] uppercase mt-0.5`}
          style={{ color: c.tagline }}
        >
          Villa Construction
        </span>
      </div>
    </div>
  );
}
