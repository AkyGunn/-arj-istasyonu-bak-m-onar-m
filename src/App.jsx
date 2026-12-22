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
}

const serviceList = Object.values(services)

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
  const transitionTimerRef = useRef(null)

  const activeService = services[currentPath]
  const images = activeService.images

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

  const showPreviousImage = () => {
    changeImage('previous')
  }

  const showNextImage = () => {
    changeImage('next')
  }

  return (
    <main className="site-shell">
      <nav className="hero-top-labels" aria-label="Oblasti služeb">
        {serviceList.map((service) => {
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
      <div className="route-view" key={currentPath}>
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
      </div>
    </main>
  )
}

export default App
