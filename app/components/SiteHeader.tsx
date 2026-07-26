import Link from "next/link";

const navigation = [
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/impact", label: "Our impact" },
  { href: "/grants", label: "Grants" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/languages", label: "Languages" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="section-shell header-inner">
        <Link className="brand" href="/" aria-label="Moayed Family Foundation home">
          <img src="/favicon.svg" alt="" width="40" height="40" />
          <span>
            Moayed Family
            <br />
            Foundation
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="button button-primary button-small header-action" href="/get-involved#donate">
          Donate
        </Link>

        <details className="mobile-nav">
          <summary>Menu</summary>
          <nav className="mobile-nav-panel" aria-label="Mobile navigation">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
            <Link className="mobile-donate" href="/get-involved#donate">
              Donate
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
