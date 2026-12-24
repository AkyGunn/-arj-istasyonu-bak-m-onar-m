import { useEffect, useRef, useState } from 'react'

const assetUrl = (filename) => `${import.meta.env.BASE_URL}${filename}`

const services = {
  '/': {
    path: '/',
    navLabel: 'Údržba a opravy nabíjecích stanic pro elektromobily',
    pageTitle: 'Údržba a opravy nabíjecích stanic',
    eyebrow: 'Nepřetržitá energie, bezpečná jízda',
    titleStart: 'Síla vaší nabíjecí stanice, ',
    titleAccent: 'naše práce.',
    copy: 'Nabízíme rychlou údržbu, spolehlivé opravy a dlouhodobá řešení pro vaše nabíjecí stanice pro elektromobily.',
    imageAltPrefix: 'Nabíjecí stanice pro elektromobily',
    images: Array.from({ length: 10 }, (_, index) => assetUrl(`image-${index + 1}.jpg`)),
    infoHeader: {
      eyebrow: 'Technologie a působnost',
      title: 'Vývojové centrum a dobíjecí stanice',
    },
    infoLang: 'cs',
    infoItems: [
      {
        image: assetUrl('image-4.jpg'),
        imageAlt: 'Testovací pracoviště vývojového a technologického centra pro nabíjecí stanice',
        imageSide: 'right',
        content: (
          <>
            Jednou z významných investic realizovaných v posledních pěti letech byla{' '}
            <strong>výstavba vývojového a technologického centra</strong> – projektu v hodnotě{' '}
            <strong>850 milionů Kč</strong>, který byl otevřen v <strong>září 2019</strong>. Náš
            tým čítající <strong>více než 20 vývojářů</strong> podporuje klienty po celém světě tím,
            že zajišťuje <strong>instalaci dobíjecích stanic pro elektromobily</strong>; pomůžeme
            vám generovat příjem díky instalaci dobíjecí stanice u vás{' '}
            <strong>doma nebo ve vašich obchodních prostorách</strong>.
          </>
        ),
      },
      {
        image: assetUrl('image-5.jpg'),
        imageAlt: 'Dobíjecí stanice pro elektromobily u budovy',
        imageSide: 'left',
        content: (
          <>
            Chcete si do své chytré domácnosti nechat nainstalovat dobíjecí stanice pro
            elektromobily? <strong>PWE-IN.CZ</strong> je tou správnou volbou. Díky našemu zkušenému
            týmu poskytujeme služby{' '}
            <strong>v České republice i v mnoha dalších evropských zemích</strong>. Pokud chcete
            zajistit bezpečné nabíjení svých vozidel, kontaktujte nás. Specializujeme se na{' '}
            <strong>systémy chytrých domácností</strong>,{' '}
            <strong>instalace solárních panelů</strong> a také na{' '}
            <strong>údržbu a opravy dobíjecích stanic pro elektromobily</strong>. Naše společnost
            rovněž zajišťuje údržbu dobíjecích stanic pro elektromobily v lokalitách{' '}
            <strong>Praha 6, Praha 9, Praha 11 a Praha 13</strong>.
          </>
        ),
      },
    ],
  },
  '/elektrik-panolari': {
    path: '/elektrik-panolari',
    navLabel: 'Elektrické rozvaděče',
    pageTitle: 'Elektrické rozvaděče | Údržba a opravy nabíjecích stanic',
    eyebrow: 'Bezpečná distribuce, uspořádaná infrastruktura',
    titleStart: 'Plná kontrola nad ',
    titleAccent: 'elektrickými rozvaděči.',
    copy: 'Nabízíme profesionální instalaci, pravidelnou údržbu a bezpečné odstraňování závad průmyslových a komerčních elektrických rozvaděčů.',
    imageAltPrefix: 'Elektrický rozvaděč',
    images: [assetUrl('image-11.jpg'), assetUrl('image-12.jpg'), assetUrl('image-13.jpg')],
    infoHeader: {
      eyebrow: 'Rozsah služeb a legislativa',
      title: 'Výměna rozvaděčů a právní normy',
    },
    infoLang: 'cs',
    infoItems: [
      {
        image: assetUrl('image-12.jpg'),
        imageAlt: 'Instalace a modernizace elektrického rozvaděče',
        imageSide: 'right',
        content: (
          <>
            Naše společnost rovněž zajišťuje{' '}
            <strong>výměnu elektrických rozvaděčů ve starších budovách</strong> v České republice.
            Stávající rozvaděče mohou představovat riziko; společnost{' '}
            <strong>PWE-IN.CZ</strong> proto nabízí jejich kompletní výměnu za nové, přičemž je
            nahradí <strong>digitálním systémem využívajícím nejmodernější technologie</strong>. Naše
            společnost poskytuje služby v oblasti návrhu a instalace elektrických systémů v budovách,
            a dále zajišťuje výkopové, instalační a montážní práce nezbytné pro pokládku{' '}
            <strong>elektrických kabelů vysokého napětí</strong>.
          </>
        ),
      },
      {
        image: assetUrl('image-13.jpg'),
        imageAlt: 'Měření a kontrola shody elektrického rozvaděče',
        imageSide: 'left',
        content: (
          <>
            Z právního hlediska je <strong>elektrický rozváděč považován za výrobek</strong>; musí
            proto splňovat požadavky stanovené závaznými právními předpisy. Výrobce je mimo jiné
            povinen stanovit <strong>jmenovité hodnoty</strong> – které musí být uvedeny na štítku
            nebo v technické dokumentaci každého rozváděče –, provést{' '}
            <strong>zkoušky jednotlivých komponentů</strong> a poskytnout zákazníkovi{' '}
            <strong>prohlášení o shodě</strong> spolu s příslušnou dokumentací k rozváděči. Podle
            souboru norem <strong>ČSN EN 61439</strong> je{' '}
            <strong>za celý rozváděč odpovědný výrobce</strong>.
          </>
        ),
      },
    ],
  },
  '/o-nas': {
    path: '/o-nas',
    navLabel: 'O nás',
    pageTitle: 'O nás | Údržba a opravy nabíjecích stanic',
    type: 'about',
    images: [],
  },
}

const serviceTabs = [services['/'], services['/elektrik-panolari']]

const normalizePath = (pathname) => {
  const cleaned = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return services[cleaned] ? cleaned : '/'
}

const getHashRoute = () => {
  const rawHash = window.location.hash.replace(/^#/, '')
  return normalizePath(rawHash || '/')
}

const toHashHref = (path) => `#${path}`

function App() {
  const [currentPath, setCurrentPath] = useState(getHashRoute)
  const [currentImage, setCurrentImage] = useState(0)
  const [transitionDirection, setTransitionDirection] = useState('next')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const transitionTimerRef = useRef(null)

  const activeService = services[currentPath]
  const images = activeService.images

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const syncRouteFromHash = () => {
      const normalized = getHashRoute()
      if (window.location.hash !== toHashHref(normalized)) {
        window.history.replaceState({}, '', toHashHref(normalized))
      }

      setCurrentPath(normalized)
      setCurrentImage(0)
      setIsTransitioning(false)
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current)
        transitionTimerRef.current = null
      }
    }

    syncRouteFromHash()
    window.addEventListener('hashchange', syncRouteFromHash)
    return () => {
      window.removeEventListener('hashchange', syncRouteFromHash)
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    document.title = activeService.pageTitle
  }, [activeService.pageTitle])

  const navigateTo = (event, targetPath) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return
    }

    event.preventDefault()

    if (targetPath === currentPath) return

    window.location.hash = toHashHref(targetPath)
  }

  const changeImage = (direction) => {
    if (isTransitioning || images.length <= 1) return

    setTransitionDirection(direction)
    setCurrentImage((imageIndex) => direction === 'next'
      ? (imageIndex + 1) % images.length
      : (imageIndex === 0 ? images.length - 1 : imageIndex - 1))
    setIsTransitioning(true)
    transitionTimerRef.current = window.setTimeout(() => {
      setIsTransitioning(false)
      transitionTimerRef.current = null
    }, 560)
  }

  useEffect(() => {
    if (images.length <= 1) return

    const autoSlideTimer = window.setInterval(() => {
      setTransitionDirection('next')
      setCurrentImage((imageIndex) => (imageIndex + 1) % images.length)
      setIsTransitioning(true)
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current)
      }
      transitionTimerRef.current = window.setTimeout(() => {
        setIsTransitioning(false)
        transitionTimerRef.current = null
      }, 560)
    }, 5000)

    return () => window.clearInterval(autoSlideTimer)
  }, [currentPath, currentImage, images.length])

  const showPreviousImage = () => {
    changeImage('previous')
  }

  const showNextImage = () => {
    changeImage('next')
  }

  const handleBrandClick = (event) => {
    if (isScrolled) {
      event.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    navigateTo(event, '/')
  }

  return (
    <main className="site-shell">
      <div className="brand-logo-bar">
        <a
          className={`brand-logo ${isScrolled ? 'is-scrolled' : ''}`}
          href={toHashHref(isScrolled ? currentPath : '/')}
          onClick={handleBrandClick}
          aria-label={isScrolled ? 'Zpět nahoru' : 'PWE-IN.CZ'}
          title={isScrolled ? 'Zpět nahoru' : 'PWE-IN.CZ'}
        >
          <svg
            className="brand-logo-svg"
            viewBox="0 0 220 52"
            role="img"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="brand-lime-turquoise" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#84cc16" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <polygon
              points="18,3 202,3 217,26 202,49 18,49 3,26"
              fill="rgba(246, 253, 251, 0.94)"
              stroke="url(#brand-lime-turquoise)"
              strokeWidth="1.9"
              strokeLinejoin="miter"
            />
            <text
              className="brand-logo-text"
              x="110"
              y="26"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#115e59"
              fontFamily="Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif"
              fontSize="15.5"
              fontWeight="800"
              letterSpacing="0.14em"
            >
              PWE-IN.CZ
            </text>
            <g
              className="brand-logo-arrow"
              fill="none"
              stroke="#115e59"
              strokeWidth="2.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
            >
              <line x1="110" y1="36" x2="110" y2="17" />
              <polyline points="101,25 110,16 119,25" />
            </g>
          </svg>
        </a>
      </div>

      <div className="top-utility-bar" aria-label="Klientský servis">
        <div className="top-utility-info">
          <span className="top-utility-label">Klientský servis</span>
          <span className="top-utility-hours">Provozní doba: 7:00 – 16:00</span>
        </div>

        <div className="top-utility-center-spacer" aria-hidden="true" />

        <div className="top-utility-right">
          <a
            className={`top-about-link ${currentPath === '/o-nas' ? 'active' : ''}`}
            href={toHashHref('/o-nas')}
            aria-current={currentPath === '/o-nas' ? 'page' : undefined}
            onClick={(event) => navigateTo(event, '/o-nas')}
          >
            <span>O nás</span>
            <span className="top-about-arrow" aria-hidden="true">→</span>
          </a>

          <div className="top-utility-actions">
            <a
              className="utility-icon-link"
              href="mailto:info@pwe-in.cz"
              aria-label="E-mail: info@pwe-in.cz"
              title="E-mail: info@pwe-in.cz"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" />
                <polyline points="3,6 12,13 21,6" />
              </svg>
            </a>
            <a
              className="utility-icon-link"
              href="tel:+420725555333"
              aria-label="Infolinka: +420 725 555 333"
              title="Infolinka: +420 725 555 333"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter" aria-hidden="true">
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1C10.7 20 4 13.3 4 5a1 1 0 0 1 1-1Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {activeService.type !== 'about' && (
        <header className="site-header">
          <nav className="hero-top-labels" aria-label="Oblasti služeb">
            {serviceTabs.map((service) => {
              const isActive = service.path === currentPath
              return (
                <a
                  key={service.path}
                  href={toHashHref(service.path)}
                  className={isActive ? 'active' : ''}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => navigateTo(event, service.path)}
                >
                  {service.navLabel}
                </a>
              )
            })}
          </nav>
        </header>
      )}

      <div className="route-view" key={currentPath}>
        {activeService.type === 'about' ? (
          <article className="about-page" lang="cs">
            <header className="about-header">
              <span className="eyebrow">
                <span className="eyebrow-dot" /> O nás
              </span>
              <h1>Od projektu po <em>dlouhodobý servis.</em></h1>
            </header>

            <div className="about-prose">
              <p>
                Jsme parta profesionálu s{' '}
                <strong>veškerými oprávněními pro instalaci fotovoltaických systémů</strong>, kteří
                vědí, co dělají a jaký směr je potřeba udávat.{' '}
                <strong>Nedbáme na kvantitu, ale na kvalitu</strong>, a proto jsou naše sloty pro
                instalaci omezené. Problematiku na energetickém trhu a nárust{' '}
                <strong>obnovitelných zdrojů</strong> sledujeme již třetím rokem.
              </p>
              <p>
                Tato problematika nás dovedla k otevření nové divize, kde se specializujeme na{' '}
                <strong>integraci fotovoltaických systémů s chytrou domácností</strong>, na{' '}
                <strong>vývoji softwarových řešeních</strong> pro co nejefektivnější využití
                vyrobené elektřiny nebo využití <strong>větrných elektráren na území ČR</strong>.
              </p>
            </div>

            <div className="about-gallery" aria-label="Fotovoltaika a větrná energie">
              <figure className="about-figure">
                <img
                  src={assetUrl('about-solar.jpg')}
                  alt="Tým profesionálů při kontrole fotovoltaických panelů na střeše"
                />
              </figure>
              <figure className="about-figure">
                <img
                  src={assetUrl('about-wind.jpg')}
                  alt="Chytrá domácnost s fotovoltaickými panely a větrnými elektrárnami"
                />
              </figure>
            </div>

            <aside className="about-activity" aria-labelledby="about-activity-heading">
              <h2 id="about-activity-heading">Činnost</h2>
              <p>
                Společnost <strong>pwe.in-cz</strong> zajišťuje služby v oblasti
                projektování a výstavby fotovoltaických a větrných systémů.
              </p>
            </aside>
          </article>
        ) : (
          <>
            <section className={`hero ${activeService.infoItems ? 'hero-with-info' : ''}`} id="top">
              <div className="hero-content">
                <span className="eyebrow"><span className="eyebrow-dot" /> {activeService.eyebrow}</span>
                <h1>{activeService.titleStart}<em>{activeService.titleAccent}</em></h1>
                <p className="hero-copy">{activeService.copy}</p>
              </div>

              <div className="hero-visual">
                <div className={`image-frame ${isTransitioning ? `is-transitioning ${transitionDirection}` : ''}`}>
                  <div className="carousel-yellow-detail" />
                  <button className="carousel-arrow carousel-arrow-left" type="button" onClick={showPreviousImage} aria-label="Předchozí obrázek">
                    ‹
                  </button>
                  <img
                    className="carousel-image"
                    src={images[currentImage]}
                    alt={`${activeService.imageAltPrefix} ${currentImage + 1}`}
                  />
                  <button className="carousel-arrow carousel-arrow-right" type="button" onClick={showNextImage} aria-label="Další obrázek">
                    ›
                  </button>
                </div>
              </div>
            </section>

            {activeService.infoItems && (
              <section className="panel-story-section" aria-labelledby="panel-story-heading">
                {activeService.infoHeader && (
                  <header className="section-divider-header">
                    <span className="eyebrow">
                      <span className="eyebrow-dot" /> {activeService.infoHeader.eyebrow}
                    </span>
                    <h2 id="panel-story-heading">{activeService.infoHeader.title}</h2>
                  </header>
                )}

                <div className="panel-story-list">
                  {activeService.infoItems.map((item, index) => (
                    <article
                      className={`panel-story-row ${item.imageSide === 'left' ? 'image-left' : 'image-right'}`}
                      key={index}
                    >
                      <div className="panel-story-text" lang={activeService.infoLang}>
                        <span className="panel-info-accent" aria-hidden="true" />
                        <p>{item.content}</p>
                      </div>
                      <div className="panel-story-media">
                        <img src={item.image} alt={item.imageAlt} />
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>

      <footer className="site-footer" aria-labelledby="contact-heading">
        <div className="footer-brand">
          <span className="eyebrow">
            <span className="eyebrow-dot" /> SÍDLO SPOLEČNOSTI
          </span>
          <h2 id="contact-heading">Power Energy Innovations s.r.o.</h2>
        </div>

        <address className="footer-address">
          <span className="footer-city">PRAHA</span>
          <p>
            Na příkopě 1047/17,
            <br />
            Staré Město, 110 00 Praha
          </p>
          <a
            className="footer-map-link"
            href="https://www.google.com/maps/search/?api=1&query=Na+p%C5%99%C3%ADkop%C4%9B+1047%2F17%2C+Star%C3%A9+M%C4%9Bsto%2C+110+00+Praha"
            target="_blank"
            rel="noopener noreferrer"
          >
            Navigovat v GOOGLE <span aria-hidden="true">↗</span>
          </a>
        </address>
      </footer>
    </main>
  )
}

export default App
