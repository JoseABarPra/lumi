import LumiAudio from './LumiAudio'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'

import Header from './components/layout/Header'
import SupportCategories from './components/common/SupportCategories'
import './App.css'

import FamilyStart from './features/questionnaire/FamilyStart'

function App() {
  const [starting, setStarting] = useState(false)
  function exitStart() {
    setStarting(false)
    requestAnimationFrame(() => document.getElementById('start-lumi')?.focus())
  }

  const [largeText, setLargeText] = useState(false)
  const [contrast, setContrast] = useState(false)
  const [imageAvailable, setImageAvailable] = useState(true)

  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    document.documentElement.style.fontSize =
      largeText ? '125%' : '100%'

    return () => {
      document.documentElement.style.fontSize = ''
    }
  }, [largeText])

  const goToSupport = () => {
    const section = document.getElementById('apoyos')

    if (section) {
      section.focus({ preventScroll: true })
      section.scrollIntoView({ block: 'start' })
    }
  }

  return (
    <div className={contrast ? 'high-contrast' : ''}>

      {starting ? <main><FamilyStart onExit={exitStart} /></main> : <>
      <Header
        onAccessibility={() => dialogRef.current?.showModal()}
        onHelp={goToSupport}
      />

      <main id="inicio">

        {/* PORTADA PRINCIPAL */}

        <section
          className={`lumi-container home-hero ${
            !imageAvailable ? 'without-image' : ''
          }`}
        >
          <div className="hero-content">

            <p className="hero-eyebrow">
              Acompañamiento gratuito para familias
            </p>

            <h1>
              Cada pequeño
              <br />
              <span>paso cuenta.</span>
            </h1>

            <p className="hero-description">
              Descubre actividades, materiales y herramientas
              para acompañar el desarrollo de tu niño,
              desde casa y a su propio ritmo.
            </p>

            
<LumiAudio track="Bienvenida" />
<div className="hero-actions">

              <button
                type="button"
                className="lumi-button lumi-button-primary"
                id="start-lumi" onClick={() => setStarting(true)}
              >
                Comenzar ahora
                <ArrowRight size={21} />
              </button>

              <a href="#familias" className="secondary-link">
                ¿Cómo funciona?
              </a>

            </div>

            <p className="hero-note">
              Sin registros. Sin pagos. A tu ritmo.
            </p>

          </div>

          {imageAvailable && (
            <div className="hero-art">
              <img
                src={`${import.meta.env.BASE_URL}images/LUMI.png`}
                alt="Una madre y su niño jugando juntos con bloques"
                fetchPriority="high"
                onError={() => setImageAvailable(false)}
              />
            </div>
          )}

        </section>

        {/* CATEGORÍAS DE APOYO */}

        <SupportCategories />

        {/* INFORMACIÓN PARA FAMILIAS */}

        <section id="familias" className="family-section">

          <div className="lumi-container">

            <h2>Un espacio para toda la familia.</h2>

            <p>
              Puedes explorar nuestros recursos sin contar
              con un diagnóstico previo. Nuestro propósito
              es ayudarte a comprender las necesidades de
              tu niño y acompañarlo en su vida cotidiana.
            </p>

            <a href="#inicio" className="secondary-link">
              Volver al inicio
              <ArrowUpRight size={19} />
            </a>

          </div>

        </section>

      </main>

      {/* PIE DE PÁGINA */}

      <footer className="lumi-footer">

        <div className="lumi-container">

          <p>
            Lumi ofrece orientación educativa y recursos
            de apoyo familiar. No realiza diagnósticos
            ni sustituye la atención profesional.
          </p>

        </div>

      </footer></>}

      {/* PANEL DE ACCESIBILIDAD */}

      <dialog
        ref={dialogRef}
        className="accessibility-dialog"
        aria-labelledby="accessibility-title"
      >

        <div className="dialog-heading">

          <h2 id="accessibility-title">
            Accesibilidad
          </h2>

          <button
            type="button"
            aria-label="Cerrar"
            onClick={() => dialogRef.current?.close()}
          >
            <X />
          </button>

        </div>

        <label>
          <input
            type="checkbox"
            checked={largeText}
            onChange={(event) =>
              setLargeText(event.target.checked)
            }
          />
          Texto más grande
        </label>

        <label>
          <input
            type="checkbox"
            checked={contrast}
            onChange={(event) =>
              setContrast(event.target.checked)
            }
          />
          Mayor contraste
        </label>

      </dialog>

    </div>
  )
}

export default App