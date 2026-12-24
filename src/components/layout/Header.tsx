import { useState } from 'react'
import {
  Menu,
  X,
  Accessibility,
  HeartHandshake,
} from 'lucide-react'

interface HeaderProps {
  onAccessibility: () => void
  onHelp: () => void
}

export default function Header({
  onAccessibility,
  onHelp,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="lumi-header">
      <div className="lumi-container header-inner">

        <a
          href="#inicio"
          className="brand"
          aria-label="Lumi, página principal"
          onClick={() => setMenuOpen(false)}
        >
          lumi<span>.</span>
        </a>

        <nav
          id="navigation"
          className={`navigation ${menuOpen ? 'is-open' : ''}`}
          aria-label="Navegación principal"
        >
          <a href="#inicio" onClick={() => setMenuOpen(false)}>
            Inicio
          </a>

          <a href="#apoyos" onClick={() => setMenuOpen(false)}>
            Áreas de apoyo
          </a>

          <a href="#familias" onClick={() => setMenuOpen(false)}>
            Para familias
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="accessibility-button"
            aria-label="Opciones de accesibilidad"
            onClick={onAccessibility}
          >
            <Accessibility size={25} />
          </button>

          <button
            type="button"
            className="header-help"
            onClick={onHelp}
          >
            <HeartHandshake size={21} />
            <span>Necesito ayuda</span>
          </button>

          <button
            type="button"
            className="mobile-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

      </div>
    </header>
  )
}