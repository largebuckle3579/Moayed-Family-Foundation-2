import Link from "next/link";
import grants from "@/data/grants.json";

const links = [
  { href: "/grants", label: "Award overview" },
  { href: "/grants/eligibility", label: "Check eligibility" },
  { href: grants.applicationUrl, label: "Apply", external: true },
  { href: "/grants/recipients", label: "Recipient history" }
];

export function GrantSectionNav() {
  return (
    <nav className="grant-subnav" aria-label="Individual award program">
      <div className="section-shell grant-subnav-inner">
        {links.map((link) =>
          link.external ? (
            <a
              href={link.href}
              key={link.href}
              target="_blank"
              rel="noreferrer"
            >
              {link.label}
            </a>
          ) : (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          )
        )}
      </div>
    </nav>
  );
}
