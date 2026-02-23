import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Производство', href: '#production' },
  { label: 'Каталог',      href: '#catalog' },
  { label: 'Проекты',      href: '#cases' },
  { label: 'О гарантии',   href: '#warranty' },
  { label: 'Контакты',     href: '#contacts' },
]

export default function Navigation() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100'
          : 'bg-transparent'
      }`}
    >
      <div className="section-wrapper">
        <div className="flex items-center justify-between h-16 lg:h-20">

          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-brand-accent rounded-sm flex items-center justify-center flex-shrink-0">
              <span className="text-white font-serif font-bold text-sm">CP</span>
            </div>
            <span className="font-serif text-lg font-semibold text-brand-dark tracking-tight">
              CelestaPark
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-brand-muted hover:text-brand-accent transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/78610000000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-brand-muted hover:text-brand-accent transition-colors"
            >
              WhatsApp
            </a>
            <a href="#contacts" className="btn-primary text-xs px-5 py-2.5">
              Получить смету
            </a>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-brand-dark"
            aria-label="Меню"
          >
            <div className="w-5 space-y-1.5">
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="section-wrapper py-4 space-y-1">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block py-3 text-sm font-medium text-brand-dark border-b border-gray-50 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a href="#contacts" onClick={() => setMenuOpen(false)} className="btn-primary w-full justify-center">
                Получить смету
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
