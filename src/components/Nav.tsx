"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto max-w-[1200px] px-6 flex items-center justify-between h-16">
        <Link href="/" className="text-lg font-semibold text-foreground">
          Luke Marston
        </Link>
        <div className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? "text-foreground"
                    : "text-text-secondary hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-text-secondary hover:text-foreground transition-colors"
          >
            Resume
          </a>
          <a
            href={`mailto:${site.email}`}
            className="hidden sm:inline-block text-sm font-medium bg-foreground text-background px-4 py-2 rounded-full hover:bg-accent transition-colors"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
