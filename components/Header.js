import Link from "next/link";
import { site } from "../lib/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="site-name">
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            <li>
              <Link href="/">{site.navHome}</Link>
            </li>
            <li>
              <Link href="/blog">{site.navBlog}</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
