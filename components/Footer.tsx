import Link from "next/link";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/events", label: "Events" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/gallery", label: "Gallery" },
  { href: "/join", label: "Join" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-foreground/10 bg-foreground/5 pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link href="/" className="text-base font-bold sm:text-lg min-h-[44px] inline-flex items-center">
              GeekRoom JEMTEC
            </Link>
            <p className="mt-2 text-sm text-foreground/70 max-w-xs">
              Tech Society at JEMTEC — Building, learning, and innovating together.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/70 sm:text-sm">
              Quick Links
            </h3>
            <ul className="mt-3 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="block py-2 text-sm text-foreground/70 transition hover:text-foreground min-h-[44px] sm:min-h-0 sm:py-0 sm:inline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-foreground/10 pt-6 sm:mt-12 sm:pt-8 text-center text-xs sm:text-sm text-foreground/60">
          © {new Date().getFullYear()} GeekRoom JEMTEC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
