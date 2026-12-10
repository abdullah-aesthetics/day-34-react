import type { NavLink } from '../data/content'

// The data this component needs. The parent (App) passes it in as props
interface NavbarProps {
  brandName: string
  links: NavLink[]
  ctaLabel: string
}

function Navbar({ brandName, links, ctaLabel }: NavbarProps) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true"></span>
          {brandName}
        </a>

        <nav aria-label="Main navigation">
          <ul className="nav-links">
            {/* map() turns every link object into a list item. key must be unique */}
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="button button-primary" href="#get-started">
          {ctaLabel}
        </a>
      </div>
    </header>
  )
}

export default Navbar
