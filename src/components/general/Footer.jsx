import { Link } from "react-router";
import { site } from "../../data/site";
import Container from "./Container";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-strong bg-ink text-white">
      <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-border">
          © {year} {site.ownerName}. Built with React and Tailwind CSS.
        </p>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          {site.navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-border transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          {site.socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="text-border transition-colors hover:text-accent"
            >
              {social.label}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
