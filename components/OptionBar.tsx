"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Review aid for comparing home page options. Remove this component, its use
// in app/(site)/layout.tsx and the option routes before the site goes live.

const options = [
  { href: "/", label: "Option A", note: "as designed" },
  { href: "/option-b", label: "Option B", note: "photos of people" },
  { href: "/option-c", label: "Option C", note: "landscape, clean edge" },
  { href: "/option-d", label: "Option D", note: "landscape, soft blend" },
];

export function OptionBar() {
  const pathname = usePathname();
  if (!options.some((o) => o.href === pathname)) return null;

  return (
    <nav className="option-bar" aria-label="Home page options to compare">
      <div className="container">
        <span>Draft home pages:</span>
        <ul>
          {options.map((o) => (
            <li key={o.href}>
              <Link
                href={o.href}
                aria-current={pathname === o.href ? "page" : undefined}
              >
                {o.label}
                <span className="option-note">, {o.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
