import { useEffect, useState } from 'react'
import { Volume2, Square } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import './SupportCategories.css'

const categories = [
  {
    id: 'comunicacion',
    title: 'Comunicación y lenguaje',
    description:
      'Mi niño tiene dificultades para hablar, expresar lo que necesita o comprenderme.',
    image: 'comunicacion.png',
    background: '#E4F3EC',
  },
  {
    id: 'emociones',
    title: 'Emociones y conducta',
    description:
      'Quiero comprender sus emociones y saber cómo acompañarlo cuando se siente mal.',
    image: 'emociones.png',
    background: '#FCEBE3',
  },
  {
    id: 'aprendizaje',
    title: 'Juego y aprendizaje',
    description:
      'Quiero ayudarlo a descubrir, aprender y compartir momentos mediante el juego.',
    image: 'aprendizaje.png',
    background: '#EEEAF8',
  },
  {
    id: 'autonomia',
    title: 'Autonomía',
    description:
      'Quiero ayudarlo a vestirse, lavarse y participar en las actividades del hogar.',
    image: 'autonomia.png',
    background: '#FCF2D9',
  },
  {
    id: 'descanso',
    title: 'Sueño y descanso',
    description:
      'Mi niño tiene dificultades para dormir o se despierta varias veces durante la noche.',
    image: 'descanso.png',
    background: '#E6EFF9',
  },
  {
    id: 'familia',
    title: 'Bienestar familiar',
    description:
      'También necesito orientación, tranquilidad y herramientas para cuidar de mi familia.',
    image: 'familia.png',
    background: '#F7E9EF',
  },
]

export default function SupportCategories() {
  const [playing, setPlaying] = useState<string | null>(null)
  const [audioError, setAudioError] = useState('')
  const reduceMotion = useReducedMotion()

  const audioAvailable =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    'SpeechSynthesisUtterance' in window

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  function playAudio(id: string, text: string) {
    if (!audioAvailable) return

    window.speechSynthesis.cancel()
    setAudioError('')

    if (playing === id) {
      setPlaying(null)
      return
    }

    const speech = new SpeechSynthesisUtterance(text)

    speech.lang = 'es-PE'
    speech.rate = 0.9
    speech.pitch = 1
    speech.volume = 1

    speech.onend = () => {
      setPlaying((current) => current === id ? null : current)
    }

    speech.onerror = (event) => {
      setPlaying((current) => current === id ? null : current)

      if (
        event.error !== 'canceled' &&
        event.error !== 'interrupted'
      ) {
        setAudioError('No se pudo reproducir el audio.')
      }
    }

    setPlaying(id)
    window.speechSynthesis.speak(speech)
  }

  return (
    <section
      id="apoyos"
      className="categories-section"
      tabIndex={-1}
    >
      <div className="lumi-container">

        <div className="categories-heading">
          <h2>¿En qué podemos ayudarte?</h2>

          <p>
            Cada niño es diferente. Podemos empezar por
            aquello que más te preocupa hoy.
          </p>
        </div>

        <div className="categories-grid">
          {categories.map((category, index) => (
            <motion.article
              key={category.id}
              className="category-card"
              style={{
                backgroundColor: category.background,
              }}
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 18 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: index * 0.05,
              }}
            >
              {audioAvailable && (
                <button
                  type="button"
                  className="category-audio"
                  aria-label={
                    playing === category.id
                      ? 'Detener audio'
                      : `Escuchar ${category.title}`
                  }
                  aria-pressed={playing === category.id}
                  onClick={() =>
                    playAudio(
                      category.id,
                      `${category.title}. ${category.description}`,
                    )
                  }
                >
                  {playing === category.id ? (
                    <Square size={18} fill="currentColor" />
                  ) : (
                    <Volume2 size={23} />
                  )}
                </button>
              )}

              <div className="category-illustration">
                <img
                  src={`${import.meta.env.BASE_URL}images/categories/${category.image}`}
                  alt=""
                  width="1024"
                  height="1024"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="category-content">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <p role="status" className="audio-status">
          {audioError}
        </p>

      </div>
    </section>
  )
}