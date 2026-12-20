import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { loadHomeCategories } from './categoriesApi'
import { getGridCategoryDetails } from './gridCategoryImages'
import './bentoCategories.css'

const loading = { status: 'loading' }

function CategoryCard({ id, label }) {
  const captionId = useId()
  const [failedSrc, setFailedSrc] = useState(null)
  const { src, description = 'Consulta què hi ha disponible en aquesta categoria.' } =
    getGridCategoryDetails(label) ?? {}
  const hasPhoto = src && failedSrc !== src

  return (
    <li className="home-bento-cell">
      <Link
        to={`/catalog?categoryId=${id}`}
        className={`home-bento-link${hasPhoto ? ' home-bento-link--photo' : ''}`}
        aria-labelledby={`${captionId}-title`}
        aria-describedby={`${captionId}-description`}
      >
        {hasPhoto ? (
          <span className="home-bento-art" aria-hidden="true">
            <img
              key={src}
              className="home-bento-photo"
              src={src}
              alt=""
              loading="lazy"
              decoding="async"
              onError={() => setFailedSrc(src)}
            />
          </span>
        ) : <span className="home-bento-art" aria-hidden="true" />}
        <span className="home-bento-caption">
          <span id={`${captionId}-title`} className="home-bento-title font-display">{label}</span>
          <span id={`${captionId}-description`} className="home-bento-description">{description}</span>
          <ArrowUpRight size={19} strokeWidth={1.6} aria-hidden="true" />
        </span>
      </Link>
    </li>
  )
}

export function BentoCategories() {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)
  const retryButton = useRef(null)
  const retryPending = useRef(false)
  const state = result?.attempt === attempt ? result : loading
  const retrying = attempt > 0 && state.status === 'loading'

  const retry = () => {
    if (state.status !== 'error' || retryPending.current) return
    retryPending.current = true
    setAttempt((current) => current + 1)
  }

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    const fail = () => {
      retryPending.current = false
      setResult({ attempt, status: 'error' })
    }
    const timeout = window.setTimeout(() => {
      controller.abort()
      fail()
    }, 15_000)

    loadHomeCategories(signal).then(
      (categories) => {
        if (signal.aborted) return
        // Move focus before React removes the retry control, but only if it still owns focus.
        const button = retryButton.current
        if (button && button.ownerDocument.activeElement === button) {
          button.closest('#productes')?.focus({ preventScroll: true })
        }
        retryPending.current = false
        setResult({ attempt, status: 'success', categories })
      },
      () => {
        if (!signal.aborted) fail()
      },
    ).finally(() => window.clearTimeout(timeout))

    return () => {
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [attempt])

  const message = state.status === 'loading'
    ? 'S’estan carregant les categories…'
    : state.status === 'error'
      ? 'No s’han pogut carregar les categories.'
      : state.categories.length
        ? ''
        : 'Ara mateix no hi ha categories disponibles.'

  return (
    <>
      <div className={message ? 'home-bento-state' : 'sr-only'}>
        <p role="status">{message}</p>
        {(retrying || state.status === 'error') && (
          <button ref={retryButton} type="button" className="home-editorial-link" aria-disabled={retrying || undefined} onClick={retry}>
            Torna-ho a provar
          </button>
        )}
      </div>
      {state.categories?.length > 0 && (
        <ul className={`home-bento${state.categories.length === 6 ? ' home-bento--six' : ''}`} role="list">
          {state.categories.map(({ id, label }) => (
            <CategoryCard key={id} id={id} label={label} />
          ))}
        </ul>
      )}
    </>
  )
}
