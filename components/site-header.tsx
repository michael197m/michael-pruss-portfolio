import Link from "next/link";
import { portfolio } from "@/data/portfolio";
import { ArrowIcon } from "@/components/icons";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        <Link className="monogram" href="#top" aria-label="Michael Pruss, back to top">
          MP<span>.</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {portfolio.navigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <Link className="header-contact" href="#contact">
          Start a conversation <ArrowIcon />
        </Link>
        <details className="mobile-nav">
          <summary aria-label="Open navigation"><span /><span /></summary>
          <nav aria-label="Mobile navigation">
            {portfolio.navigation.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
            <Link href="#contact">Contact</Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
