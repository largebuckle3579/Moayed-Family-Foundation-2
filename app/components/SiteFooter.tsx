import Link from "next/link";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/what-we-do", label: "What we do" },
  { href: "/impact", label: "Our impact" },
  { href: "/grants", label: "Grants" },
  { href: "/transparency", label: "Transparency & privacy" },
  { href: "/languages", label: "Language access" },
  { href: "/get-involved", label: "Get involved" },
  { href: "/contact", label: "Contact" },
  { href: "mailto:infomoayedfamilyfoundation@gmail.com?subject=Donation%20Inquiry", label: "Donate" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-top">
          <div className="footer-brand">
            <Link className="brand" href="/" aria-label="Moayed Family Foundation home">
              <img src="/favicon.svg" alt="" width="40" height="40" />
              <span>
                Moayed Family
                <br />
                Foundation
              </span>
            </Link>
            <p>
              Practical pathways toward stability, independence, and belonging
              for refugee and immigrant families in the San Francisco Bay Area.
            </p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            {footerLinks.map((item) => (
              <Link href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Moayed Family Foundation, Inc.</p>
          <p>
            EIN 83-1724909 · Serving the San Francisco Bay Area
          </p>
        </div>
      </div>
    </footer>
  );
}
