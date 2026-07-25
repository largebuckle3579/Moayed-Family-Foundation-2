import Link from "next/link";

const links = [
  { href: "/grants", label: "Grant overview" },
  { href: "/grants/eligibility", label: "Check eligibility" },
  { href: "/grants/apply", label: "Apply" },
  { href: "/grants/recipients", label: "Recipient history" }
];

export function GrantSectionNav() {
  return (
    <nav className="grant-subnav" aria-label="Grant program">
      <div className="section-shell grant-subnav-inner">
        {links.map((link) => (
          <Link href={link.href} key={link.href}>
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
