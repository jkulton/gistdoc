import constants from "../constants";
import { Link } from "./link";
import Logo from "./logo";
import ThemeToggle from "./theme-toggle/theme-toggle";

interface HeaderProps {
  variant?: "minimal";
}

export default function Header({ variant }: HeaderProps) {
  return (
    <header className="site-header">
      <nav className="site-header-inner">
        {/* The wordmark only shows on the home page; elsewhere the logo
            stands alone so the post itself is the focus. */}
        <Link
          href="/"
          className="brand"
          aria-label={variant === "minimal" ? "Gistdoc home" : undefined}
        >
          <Logo aria-hidden="true" />
          {variant !== "minimal" ? "Gistdoc" : null}
        </Link>
        {variant !== "minimal" ? (
          <>
            <Link href={`/${constants.GIST.CHANGELOG}`} className="nav-link">
              Changelog
            </Link>
            <a href="https://github.com/jkulton/gistdoc" className="nav-link">
              GitHub
            </a>
          </>
        ) : null}
        <ThemeToggle />
      </nav>
    </header>
  );
}
