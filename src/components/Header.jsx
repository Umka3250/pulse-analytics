import { useScroll } from '../hooks/useScroll';

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const scrolled = useScroll(60);

  return (
    <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
      <div className="container d-flex align-items-center justify-content-between">
        <a href="#" className="logo">
          <span className="logo-dot" />
          Pulse
        </a>

        <nav className="d-none d-md-flex align-items-center gap-4">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="nav-link-custom">
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn-primary-custom btn-sm-custom">
          Get started
        </a>
      </div>
    </header>
  );
}
