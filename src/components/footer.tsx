import { Link } from "./link";
import Logo from "./logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link href="/" aria-label="Gistdoc home">
        <Logo aria-hidden="true" />
      </Link>
    </footer>
  );
}
