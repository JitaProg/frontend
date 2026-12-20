import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Leaf,
  Mail,
  Quote,
  ShieldCheck,
  Sprout,
  Users,
} from 'lucide-react'
import { Recorrido } from '../components/recorrido/Recorrido'
import { BentoCategories } from '../components/home/BentoCategories'
import '../components/home/homeEditorial.css'

const coopFeatures = [
  {
    icon: ShieldCheck,
    title: 'Preu just per al productor',
    text: "El 82 % del que pagues arriba directament a qui cultiva el producte.",
  },
  {
    icon: Sprout,
    title: 'Cultiu de temporada i proximitat',
    text: 'Només venem el que toca collir, a menys de 100 km de casa teva.',
  },
  {
    icon: Leaf,
    title: 'Envasos retornables i km 0',
    text: 'Reduïm plàstics i emissions amb una logística compartida entre socis.',
  },
]

export default function Home() {
  const { hash, key } = useLocation()
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    if (!hash) return
    const frame = window.requestAnimationFrame(() => {
      const section = document.getElementById(hash.slice(1))
      section?.focus({ preventScroll: true })
      // Land before the deferred pin measures the current reading position.
      section?.scrollIntoView({ behavior: 'instant' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hash, key])

  const handleSubscribe = (event) => {
    event.preventDefault()

    if (newsletterEmail.trim()) {
      setSubscribed(true)
      setNewsletterEmail('')
    }
  }

  return (
    <>
      {/* Hero */}
      <section id="inici" tabIndex={-1} className="home-hero scroll-mt-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 pb-12 pt-9 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:px-8 lg:py-16">
          <div>
            <h1 className="home-hero-title font-display">
              Del camp a taula,<br /> sense intermediaris.
            </h1>

            <p className="home-hero-subtitle">
              Productes de temporada de famílies pageses d’aquí.
            </p>

            <Link to="#recorrido" className="home-editorial-link mt-6">
              Coneix la cooperativa
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <img
            src="/images/banner/Cooperativa_agrícola_en_campos_v…_c24d9ec3.webp"
            alt="Vista aèria d’una granja envoltada de camps a la posta de sol"
            width={1376}
            height={768}
            fetchPriority="high"
            className="home-hero-art"
          />
        </div>
      </section>

      <Recorrido />

      {/* Keep the old fragment as a landing point for saved links. */}
      <section
        id="productes"
        tabIndex={-1}
        aria-labelledby="home-productes-title"
        className="home-products mx-auto mt-16 max-w-7xl scroll-mt-24 px-4 focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-[3px] focus-visible:outline-forest-900 sm:px-6 lg:mt-24 lg:px-8"
      >
        <div className="flex flex-col items-start gap-4 border-t border-forest-900/20 pb-5 pt-6 sm:flex-row sm:items-end sm:justify-between sm:pb-7 sm:pt-8">
          <h2 id="home-productes-title" className="text-balance font-display text-3xl leading-tight tracking-tight sm:text-5xl">
            Productes de la cooperativa
          </h2>
          <Link to="/catalog" className="home-editorial-link shrink-0">
            Ves al catàleg
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <BentoCategories />
      </section>

      {/* Cooperative */}
      <section id="cooperativa" tabIndex={-1} className="mt-20 scroll-mt-24 bg-forest-900 text-cream">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-10 lg:px-14 lg:py-20">
          <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <span className="eyebrow-light">La nostra manera de fer</span>
              <h2 className="mt-4 text-balance font-display text-4xl leading-[1.08] tracking-tight sm:text-5xl">
                Menys intermediaris.
                <br />
                <span className="italic text-wheat">Més vida al camp.</span>
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/60 sm:text-base">
                Des del 1994 treballem en cooperativa perquè el producte local tingui el
                valor que mereix. Sense presses, respectant el calendari de la terra i
                repartint el benefici entre totes les famílies sòcies.
              </p>

              <ul className="mt-8 space-y-5">
                {coopFeatures.map((feature) => {
                  const Icon = feature.icon
                  return (
                    <li key={feature.title} className="flex gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-cream/15 bg-cream/5 text-wheat">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-cream">{feature.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-cream/50">
                          {feature.text}
                        </p>
                      </div>
                    </li>
                  )
                })}
              </ul>

              <a
                href="#contacte"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-forest-950 transition hover:bg-white"
              >
                Descobreix la cooperativa
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-xl border border-cream/15 bg-forest-800">
                <img
                  src="/images/middle/Granjero_entregando_cesta_de_ver…_05b2225a.jpg"
                  alt="Un pagès lliura un cistell de verdures i ous a una dona"
                  width={1376}
                  height={768}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </div>

              <div className="relative mt-4 rounded-xl bg-cream p-5 text-forest-950 lg:-ml-6 lg:-mt-3 lg:max-w-[17rem]">
                <Quote className="h-6 w-6 text-clay/60" />
                <p className="mt-2 font-display text-lg leading-snug">
                  “Cada cistella és una manera de cuidar el territori.”
                </p>
                <div className="mt-4 flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-leaf-100 text-xs font-bold text-forest-800">
                    MF
                  </span>
                  <div>
                    <p className="text-xs font-semibold">Marta Ferrer</p>
                    <p className="text-[10px] text-ink/45">Pagesa i sòcia fundadora</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / contact */}
      <section id="contacte" tabIndex={-1} className="mx-auto mt-20 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-xl border border-forest-900/10 bg-sand px-4 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-forest-900/10 bg-white/50 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-forest-900/60">
                <Mail className="h-3.5 w-3.5" />
                La carta de la cooperativa
              </span>
              <h2 className="mt-5 text-balance font-display text-3xl leading-tight tracking-tight text-forest-950 sm:text-4xl">
                Rep el que hi ha de temporada, cada setmana.
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink/55">
                T'enviem un correu amb la collita disponible, receptes de temporada i les
                novetats dels nostres productors. Res més.
              </p>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink/50">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-leaf-600" />
                  Un correu a la setmana
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-leaf-600" />
                  Sense spam
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-leaf-600" />
                  Baixa quan vulguis
                </span>
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-forest-900/10 bg-cream p-4 sm:p-7">
              {subscribed ? (
                <div className="flex flex-col items-start gap-3 py-2">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-leaf-100 text-leaf-700">
                    <Check className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <h3 className="font-display text-2xl text-forest-950">
                    Ja formes part de la collita!
                  </h3>
                  <p className="text-sm leading-relaxed text-ink/55">
                    Rebràs el proper correu amb el producte de temporada. Gràcies per
                    donar suport al camp local.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubscribed(false)}
                    className="mt-1 text-xs font-semibold text-forest-900 underline-offset-4 hover:underline"
                  >
                    Subscriure un altre correu
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubscribe}>
                  <label htmlFor="newsletter-email" className="label">
                    El teu correu electrònic
                  </label>
                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(event) => setNewsletterEmail(event.target.value)}
                      placeholder="elteu@correu.cat"
                      className="input flex-1"
                    />
                    <button type="submit" className="home-editorial-link shrink-0">
                      Subscriu-me
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-3 flex items-start gap-2 text-[11px] leading-relaxed text-ink/40">
                    <Users className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    Ja som més de 2.400 famílies les que comprem directament del camp.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
