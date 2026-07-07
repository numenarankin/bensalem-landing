"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";

const BUILD_MARKER = "centered-info-v5";

type Company = {
  name: string;
  logo: string;
  invertLogo?: boolean;
  description: string;
  founded: string;
  website: string;
  websiteLabel: string;
  email: string;
};

const companies: Company[] = [
  {
    name: "numena",
    logo: "/numena-logo.svg",
    description: "Private-securities investment platform (Reg D 506(c)).",
    founded: "September 2025",
    website: "https://numena.finance",
    websiteLabel: "numena.finance",
    email: "rankin@numena.finance",
  },
  {
    name: "WildcatIQ",
    logo: "/wildcat-slim.png",
    invertLogo: true,
    description: "AI ops platform for independent oil & gas operators.",
    founded: "June 2026",
    website: "https://wildcatiq.ai",
    websiteLabel: "wildcatiq.ai",
    email: "rankin@wildcatiq.ai",
  },
];

function ConcentricCircles() {
  const count = 10;
  const gap = 20;
  const outer = count * gap;
  const size = outer * 2 + 4;
  const center = size / 2;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className="max-h-[80vw] max-w-[80vw]"
      aria-hidden
    >
      {Array.from({ length: count }, (_, i) => (
        <circle
          key={i}
          cx={center}
          cy={center}
          r={(i + 1) * gap}
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth={1.5}
        />
      ))}
    </svg>
  );
}

function CompanyDetails({ company }: { company: Company }) {
  const rows: { label: string; value: ReactNode }[] = [
    { label: "Description", value: company.description },
    { label: "Founded", value: company.founded },
    {
      label: "Website",
      value: (
        <a
          href={company.website}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2 hover:text-white/70"
        >
          {company.websiteLabel}
        </a>
      ),
    },
    {
      label: "Email",
      value: (
        <a
          href={`mailto:${company.email}`}
          className="underline underline-offset-2 hover:text-white/70"
        >
          {company.email}
        </a>
      ),
    },
  ];

  return (
    <dl className="text-left text-sm leading-relaxed text-white">
      {rows.map(({ label, value }) => (
        <div key={label}>
          <dt className="inline text-white/60">{label}:</dt>{" "}
          <dd className="inline">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function LogoWithInfo({
  company,
  active,
  onEnter,
  onLeave,
}: {
  company: Company;
  active: boolean;
  onEnter: () => void;
  onLeave: () => void;
}) {
  return (
    <div className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {/* Hover details — desktop only. Hidden on mobile (no hover), where the
          logo is just a link to the company site. `pb-4` (not a margin) keeps
          the panel flush with the logo so the cursor can bridge logo → card;
          pointer events while active let the panel's links be clicked. */}
      <div
        className={`absolute bottom-full left-0 hidden w-max max-w-[80vw] pb-4 transition-opacity duration-200 sm:block ${
          active
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <CompanyDetails company={company} />
      </div>

      {/* The logo links to the company site. On desktop (>=sm) we suppress the
          navigation so hover-to-reveal stays the interaction; on mobile (no
          hover) a tap navigates. */}
      <a
        href={company.website}
        rel="noreferrer"
        onClick={(e) => {
          if (window.matchMedia("(min-width: 640px)").matches)
            e.preventDefault();
        }}
        className="flex cursor-default items-center gap-2"
      >
        <Image
          src={company.logo}
          alt={`${company.name} logo`}
          width={20}
          height={20}
          className={`h-5 w-auto object-contain${
            company.invertLogo ? " invert" : ""
          }`}
        />
        <span className="text-[1.5rem] font-medium leading-none tracking-tight">
          {company.name}
        </span>
      </a>
    </div>
  );
}

export default function Home() {
  // The logo currently under the cursor (null when none).
  const [hovered, setHovered] = useState<Company | null>(null);

  useEffect(() => {
    console.log(
      `%c[bensalem] build=${BUILD_MARKER} — hydrated ✓`,
      "color:#7CFC00;font-weight:bold",
    );
  }, []);

  const enter = (c: Company) => () => {
    console.log(`[hover] → ${c.name}`);
    setHovered(c);
  };
  const leave = () => setHovered(null);

  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-6 py-10">
      <h1 className="absolute left-6 top-6 text-lg font-medium tracking-tight sm:text-xl">
        Bensalem Research Corporation
      </h1>

      <p className="absolute right-6 top-6 hidden max-w-[45vw] text-right text-lg font-medium tracking-tight sm:block sm:text-xl">
        {'"That the torch may burn forever bright"'}
      </p>

      <div className="flex items-center justify-center">
        <ConcentricCircles />
      </div>

      {/* Two equal halves so screen-center sits at the midpoint of the gap
          between numena's right edge and Wildcat's left edge. Each logo shows
          its own info left-aligned just above it. */}
      <div className="absolute inset-x-0 bottom-16 flex items-end">
        <div className="flex flex-1 justify-end pr-8">
          <LogoWithInfo
            company={companies[0]}
            active={hovered === companies[0]}
            onEnter={enter(companies[0])}
            onLeave={leave}
          />
        </div>
        <div className="flex flex-1 justify-start pl-8">
          <LogoWithInfo
            company={companies[1]}
            active={hovered === companies[1]}
            onEnter={enter(companies[1])}
            onLeave={leave}
          />
        </div>
      </div>
    </main>
  );
}
