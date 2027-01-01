import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import BookingForm, { type BookingSelection } from './BookingForm'
import {
  aboutSection,
  bookingSection,
  datesSection,
  footer,
  header,
  hero,
  images,
  listenSection,
  ministrySection,
  sampleNotice,
  services,
  servicesSection,
  site,
  type CallToAction,
  type ImageId,
  type MediaSlot,
  type SectionId,
  type SectionIntro,
  type ServiceId,
  type SocialLink,
} from './content'

const DESKTOP_QUERY = '(min-width: 1000px)'

function Photo({
  id,
  className,
  eager = false,
  decorative = false,
}: {
  id: ImageId
  className?: string
  eager?: boolean
  decorative?: boolean
}) {
  const image = images[id]
  return (
    <img
      className={className}
      src={image.src}
      alt={decorative ? '' : image.alt}
      width={image.width}
      height={image.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
    />
  )
}

function Monogram({ children }: { children: ReactNode }) {
  return (
    <span className="monogram" aria-hidden="true">
      {children}
    </span>
  )
}

function SampleBadge() {
  return <span className="sample-badge">{sampleNotice.badge}</span>
}

function Keys() {
  return <div className="keys" aria-hidden="true" />
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Intro({ section, children }: { section: SectionIntro; children?: ReactNode }) {
  return (
    <div className="section-intro reveal">
      <div className="eyebrow-row">
        <p className="eyebrow">{section.eyebrow}</p>
        {children}
      </div>
      <h2 id={`${section.id}-heading`}>{section.heading}</h2>
      <p className="lead">{section.intro}</p>
    </div>
  )
}

function useActiveSection() {
  const [active, setActive] = useState<SectionId>('home')
  useEffect(() => {
    const ids: SectionId[] = ['home', ...header.links.map((l) => l.sectionId)]
    let frame = 0
    const measure = () => {
      frame = 0
      const line = window.innerHeight * 0.35
      let current: SectionId = 'home'
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      const doc = document.documentElement
      if (window.scrollY > 0 && window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        current = ids[ids.length - 1]
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return active
}

function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.reveal')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('reveal-pending')
            observer.unobserve(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    )
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return
      el.classList.add('reveal-pending')
      observer.observe(el)
    })
    const showOnFocus = (event: FocusEvent) => {
      ;(event.target as Element).closest?.('.reveal-pending')?.classList.remove('reveal-pending')
    }
    document.addEventListener('focusin', showOnFocus)
    return () => {
      observer.disconnect()
      document.removeEventListener('focusin', showOnFocus)
      items.forEach((el) => el.classList.remove('reveal-pending'))
    }
  }, [])
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection()
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia(DESKTOP_QUERY)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onOutside = (e: Event) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpen(false)
    }
    const onResize = () => {
      if (desktop.matches) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onOutside)
    document.addEventListener('focusin', onOutside)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onOutside)
      document.removeEventListener('focusin', onOutside)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  const followLink = (href: string) => {
    if (!open) return
    setOpen(false)
    // The menu link is about to disappear, so move focus to the chosen section.
    const target = document.querySelector<HTMLElement>(href)
    target?.focus({ preventScroll: true })
  }

  return (
    <header
      ref={headerRef}
      className={`site-header${scrolled || open ? ' is-solid' : ''}${open ? ' is-open' : ''}`}
    >
      <div className="container header-bar">
        <a
          className="brand"
          href={header.homeLink.href}
          aria-label={header.homeLink.ariaLabel}
          onClick={() => followLink(header.homeLink.href)}
        >
          <Monogram>{header.homeLink.label}</Monogram>
          <span className="brand-name">{site.name}</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? header.menu.closeLabel : header.menu.openLabel}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="site-nav" className="site-nav" aria-label={header.navAriaLabel}>
          <ul>
            {header.links.map((link) => (
              <li key={link.sectionId}>
                <a
                  href={link.href}
                  aria-current={active === link.sectionId ? 'location' : undefined}
                  onClick={() => followLink(link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="button button-gold button-small header-cta"
            href={header.cta.href}
            onClick={() => followLink(header.cta.href)}
          >
            {header.cta.label}
          </a>
        </nav>
      </div>
    </header>
  )
}

function ActionLink({
  action,
  className = 'button button-gold',
  onBook,
  arrow = false,
}: {
  action: CallToAction
  className?: string
  onBook?: (id: ServiceId) => void
  arrow?: boolean
}) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!action.serviceId || !onBook) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onBook(action.serviceId)
  }
  return (
    <a className={className} href={action.href} onClick={handleClick}>
      {action.label}
      {arrow && <Arrow />}
    </a>
  )
}

function safeMediaUrl(src: string | null) {
  if (!src) return null
  return /^(https?:\/\/|\/(?!\/)|\.\/)/i.test(src) ? src : null
}

function MediaCard({ slot }: { slot: MediaSlot }) {
  const src = safeMediaUrl(slot.src)
  const isVideo = slot.kind === 'video'
  return (
    <article className={`media-card media-${slot.kind} reveal`}>
      <div className="media-frame">
        {!src && slot.thumbnail && <Photo id={slot.thumbnail} className="media-thumb" decorative />}
        {src ? (
          isVideo ? (
            <video
              controls
              playsInline
              preload="metadata"
              src={src}
              poster={slot.thumbnail ? images[slot.thumbnail].src : undefined}
              aria-label={slot.title}
            />
          ) : (
            <audio controls preload="metadata" src={src} aria-label={slot.title} />
          )
        ) : (
          <div className="media-placeholder">
            {!isVideo && (
              <div className="waveform" aria-hidden="true">
                {Array.from({ length: 40 }, (_, i) => (
                  <span key={i} style={{ height: `${25 + ((i * 37 + slot.id.length * 11) % 70)}%` }} />
                ))}
              </div>
            )}
            <span className="play-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22">
                <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
              </svg>
            </span>
            <span className="media-unavailable">{listenSection.unavailableLabel}</span>
          </div>
        )}
        {slot.isSample && <SampleBadge />}
      </div>
      <div className="media-body">
        <p className="media-meta">
          <span>{listenSection.kindLabels[slot.kind]}</span>
          <span>{slot.durationLabel}</span>
        </p>
        <h3>{slot.title}</h3>
        <p>{slot.description}</p>
      </div>
    </article>
  )
}

const socialPaths: Record<SocialLink['id'], string> = {
  instagram:
    'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01',
  youtube: 'M3 8.5C3 6.6 4.3 5.5 6 5.3c4-.4 8-.4 12 0 1.7.2 3 1.3 3 3.2v7c0 1.9-1.3 3-3 3.2-4 .4-8 .4-12 0-1.7-.2-3-1.3-3-3.2v-7ZM10 9v6l5-3-5-3Z',
  facebook: 'M14 21v-8h3l.5-3.5H14V7.6c0-1 .4-1.6 1.8-1.6h1.8V3A20 20 0 0 0 15 2.8c-2.7 0-4.5 1.6-4.5 4.5v2.2h-3V13h3v8',
}

function SocialAnchor({ link }: { link: SocialLink }) {
  const external = /^https?:\/\//i.test(link.href)
  return (
    <a
      className="social-link"
      href={external ? link.href : '#footer'}
      aria-label={link.ariaLabel}
      title={link.ariaLabel}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      onClick={(e) => {
        if (link.isPlaceholder || !external) e.preventDefault()
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path d={socialPaths[link.id]} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>{link.label}</span>
    </a>
  )
}

function Footer() {
  const hasPlaceholderSocial = footer.socialLinks.some((l) => l.isPlaceholder)
  return (
    <footer className="site-footer" id="footer">
      <Keys />
      <div className="container footer-grid">
        <div className="footer-brand">
          <Monogram>{footer.monogram}</Monogram>
          <p className="footer-brand-name">{footer.brand}</p>
          <p className="muted">{footer.tagline}</p>
        </div>
        <nav aria-label={footer.navAriaLabel} className="footer-nav">
          <ul>
            {footer.links.map((link) => (
              <li key={link.sectionId}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-social">
          <div className="eyebrow-row">
            <h2>{footer.socialHeading}</h2>
            {hasPlaceholderSocial && <SampleBadge />}
          </div>
          <ul>
            {footer.socialLinks.map((link) => (
              <li key={link.id}>
                <SocialAnchor link={link} />
              </li>
            ))}
          </ul>
          {hasPlaceholderSocial && <p className="muted small">{footer.socialNote}</p>}
        </div>
      </div>
      <div className="container footer-bottom">
        <p>{footer.copyright}</p>
        <a href={footer.backToTop.href}>{footer.backToTop.label}</a>
      </div>
    </footer>
  )
}

const sectionProps = (id: SectionId) => ({
  id,
  tabIndex: -1,
  'aria-labelledby': `${id}-heading`,
})

export default function App() {
  const [selection, setSelection] = useState<BookingSelection | null>(null)
  useReveal()

  // The browser looks for the URL fragment before React has rendered any sections.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    const target = id ? document.getElementById(id) : null
    if (!target) return
    target.scrollIntoView({ behavior: 'instant' })
    const landed = window.scrollY
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled && window.scrollY === landed) target.scrollIntoView({ behavior: 'instant' })
    })
    return () => {
      cancelled = true
    }
  }, [])

  const book = (serviceId: ServiceId) => {
    setSelection((prev) => ({ serviceId, key: (prev?.key ?? 0) + 1 }))
  }

  const headingWords = hero.heading.split(' ')
  const lastWord = headingWords.pop()
  const { portrait } = aboutSection

  return (
    <>
      <title>{site.title}</title>
      <meta name="description" content={site.description} />
      <a className="skip-link" href="#main">
        {site.skipLink}
      </a>
      <Header />

      <main id="main" tabIndex={-1}>
        <section className="hero" {...sectionProps(hero.id)}>
          <Photo id={hero.image} className="hero-image" eager />
          <div className="stage-light" aria-hidden="true" />
          <div className="container hero-content">
            <p className="eyebrow hero-in">{hero.eyebrow}</p>
            <h1 id={`${hero.id}-heading`} className="hero-in">
              {headingWords.join(' ')} <em>{lastWord}</em>
            </h1>
            <p className="hero-tagline hero-in">{hero.tagline}</p>
            <p className="hero-intro hero-in">{hero.intro}</p>
            <div className="actions hero-in">
              <ActionLink action={hero.primaryCta} arrow />
              <ActionLink action={hero.secondaryCta} className="button button-outline" />
            </div>
          </div>
          <Keys />
        </section>

        <section className="section services" {...sectionProps(servicesSection.id)}>
          <div className="container">
            <Intro section={servicesSection} />
            <ul className="service-grid">
              {servicesSection.items.map((service, index) => (
                <li key={service.id} className="service-card reveal">
                  <span className="service-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <ul className="service-includes">
                    {service.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <ActionLink action={service.cta} className="service-cta" onBook={book} arrow />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section ministry" {...sectionProps(ministrySection.id)}>
          <div className="container ministry-grid">
            <div className="ministry-media reveal">
              <Photo id={ministrySection.image} />
            </div>
            <div className="ministry-copy">
              <Intro section={ministrySection} />
              <ul className="feature-grid">
                {ministrySection.features.map((feature) => (
                  <li key={feature.id} className="feature reveal">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </li>
                ))}
              </ul>
              <div className="actions reveal">
                {ministrySection.actions.map((action, i) => (
                  <ActionLink
                    key={action.label}
                    action={action}
                    onBook={book}
                    className={i === 0 ? 'button button-gold' : 'button button-outline'}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section about" {...sectionProps(aboutSection.id)}>
          <div className="container about-grid">
            <figure className="portrait reveal">
              {portrait.src ? (
                <img src={portrait.src} alt={portrait.alt} loading="lazy" />
              ) : (
                <div className="portrait-placeholder">
                  <div className="portrait-ring" aria-hidden="true">
                    <span>{portrait.placeholderMark}</span>
                  </div>
                  <p className="portrait-label">{portrait.placeholderLabel}</p>
                </div>
              )}
            </figure>
            <div className="about-copy">
              <Intro section={aboutSection}>{aboutSection.isSample && <SampleBadge />}</Intro>
              <div className="reveal">
                {aboutSection.paragraphs.map((p) => (
                  <p key={p} className="body-copy">
                    {p}
                  </p>
                ))}
                <ActionLink action={aboutSection.cta} arrow />
              </div>
            </div>
          </div>
        </section>

        <section className="section listen" {...sectionProps(listenSection.id)}>
          <div className="container">
            <Intro section={listenSection} />
            {listenSection.items.some((s) => s.isSample) && (
              <p className="sample-notice reveal">
                <SampleBadge />
                {listenSection.notice}
              </p>
            )}
            <div className="media-grid">
              {listenSection.items.map((slot) => (
                <MediaCard key={slot.id} slot={slot} />
              ))}
            </div>
            <div className="gallery-section reveal">
              <h3 className="gallery-heading">{listenSection.galleryHeading}</h3>
              <ul className="gallery-grid">
                {listenSection.gallery.map((item) => (
                  <li key={item.id} className="gallery-item">
                    <Photo id={item.id} className="gallery-img" />
                    <span className="gallery-caption">{item.caption}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section dates" {...sectionProps(datesSection.id)}>
          <div className="container dates-grid">
            <div className="dates-side">
              <Intro section={datesSection} />
              {datesSection.items.some((d) => d.isSample) && (
                <p className="sample-notice reveal">
                  <SampleBadge />
                  {datesSection.notice}
                </p>
              )}
              <Photo id={datesSection.image} className="dates-image reveal" />
            </div>
            {datesSection.items.length === 0 ? (
              <p className="muted">{datesSection.emptyMessage}</p>
            ) : (
              <ol className="date-list">
                {datesSection.items.map((item) => (
                  <li key={item.id} className="date-item reveal">
                    <time dateTime={item.date} className="date-block" aria-label={item.dateLabel}>
                      <span className="date-month">{item.month}</span>
                      <span className="date-day">{item.day}</span>
                      <span className="date-weekday">{item.weekday}</span>
                    </time>
                    <div className="date-details">
                      <h3>{item.title}</h3>
                      <p className="muted">
                        {item.venue} · {item.timeLabel}
                      </p>
                      <p className="date-service">
                        {services.find((s) => s.id === item.serviceId)?.title}
                      </p>
                    </div>
                    {item.isSample && <SampleBadge />}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        <section className="section booking" {...sectionProps(bookingSection.id)}>
          <div className="stage-light" aria-hidden="true" />
          <div className="container booking-grid">
            <div className="booking-side">
              <Intro section={bookingSection} />
              <div className="booking-mark reveal" aria-hidden="true">
                <Monogram>{site.monogram}</Monogram>
              </div>
            </div>
            <div className="reveal">
              <BookingForm selection={selection} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
