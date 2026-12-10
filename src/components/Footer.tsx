import type { NavLink } from '../data/content'

interface FooterProps {
  brandName: string
  tagline: string
  links: NavLink[]
}

// The current year, worked out once when the file loads
const currentYear = new Date().getFullYear()

function Footer({ brandName, tagline, links }: FooterProps) {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-inner">
        <div className="footer-brand">
          <p className="brand">
            <span className="brand-mark" aria-hidden="true"></span>
            {brandName}
          </p>
          <p>{tagline}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="footer-links">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <p className="copyright">
        {/* A JavaScript variable shown inside JSX with curly braces */}
        © {currentYear} {brandName}. A fictional product made for practice.
      </p>
    </footer>
  )
}

export default Footer
