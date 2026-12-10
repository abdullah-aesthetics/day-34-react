import type { LinkGroup } from "../types/landing.ts";

interface FooterProps {
  brandName: string;
  tagline: string;
  linkGroups: LinkGroup[];
}

// Calculated once, outside the component (calling Date inside a component is "impure")
const currentYear = new Date().getFullYear();

function Footer({ brandName, tagline, linkGroups }: FooterProps) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="brand">
            <span className="brand-mark" aria-hidden="true"></span>
            {brandName}
          </p>
          <p>{tagline}</p>
        </div>

        {linkGroups.map((group) => (
          <nav key={group.id} aria-label={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.links.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container footer-bottom">
        <p>
          &copy; {currentYear} {brandName}. All rights reserved.
        </p>
        <p>{brandName} is a fictional product made for a learning project.</p>
      </div>
    </footer>
  );
}

export default Footer;
