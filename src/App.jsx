import React, { useEffect, useState } from 'react'

const publicAsset = (fileName) => `${import.meta.env.BASE_URL}${fileName}`

export default function App() {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '')
  const page = path.endsWith('/prices.html') || path.endsWith('/prices') || path.endsWith('/cenik')
    ? 'prices'
    : path.endsWith('/about.html') || path.endsWith('/about') || path.endsWith('/o-nas')
      ? 'about'
      : path.endsWith('/contact.html') || path.endsWith('/contact') || path.endsWith('/kontakt')
        ? 'contact'
        : 'home'
  const pageUrl = (file) => `${import.meta.env.BASE_URL}${file}`
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolling, setIsScrolling] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [activePhoto, setActivePhoto] = useState(null)

  useEffect(() => {
    let scrollTimer
    const syncScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setIsScrolled(window.scrollY > 24)
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0)
    }
    const onScroll = () => {
      syncScroll()
      setIsScrolling(true)
      window.clearTimeout(scrollTimer)
      scrollTimer = window.setTimeout(() => setIsScrolling(false), 160)
    }
    syncScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', syncScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', syncScroll)
      window.clearTimeout(scrollTimer)
    }
  }, [])

  useEffect(() => {
    if (!activePhoto) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setActivePhoto(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [activePhoto])

  const openPhoto = (fileName, alt) => setActivePhoto({ src: publicAsset(fileName), alt })
  const onPhotoKeyDown = (event, fileName, alt) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openPhoto(fileName, alt)
    }
  }

  return (
    <main className="site-shell" id="home">
      <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
        <nav className="main-nav" aria-label="Hlavní navigace">
          <a className={`nav-link${page === 'home' ? ' active' : ''}`} href={pageUrl('index.html')}>Domů</a>
          <a className={`nav-link${page === 'about' ? ' active' : ''}`} href={pageUrl('about.html')}>O nás</a>
          <a className={`nav-link${page === 'prices' ? ' active' : ''}`} href={pageUrl('prices.html')}>Ceník</a>
        </nav>
        <a className="brand" href="#home" aria-label="Narin Dikim, úvodní stránka">
          <span className="brand-name">Ateliér krejčovství a módního návrhářství</span>
          <span className="brand-seal" aria-hidden="true" />
          <span className="brand-caption">Narin</span>
        </a>
        <a className="header-contact" href={pageUrl('contact.html')}><span>Kontakt</span><span className="arrow" aria-hidden="true">↗</span></a>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Zavřít nabídku' : 'Otevřít nabídku'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={isMenuOpen ? 'M5 5L19 19M19 5L5 19' : 'M3 6H21M3 12H21M3 18H21'} />
          </svg>
        </button>
        <div className={`mobile-menu${isMenuOpen ? ' open' : ''}`} id="mobile-menu">
          <a href={pageUrl('index.html')} onClick={() => setIsMenuOpen(false)}>Domů</a>
          <a href={pageUrl('about.html')} onClick={() => setIsMenuOpen(false)}>O nás</a>
          <a href={pageUrl('prices.html')} onClick={() => setIsMenuOpen(false)}>Ceník</a>
          <a href={pageUrl('contact.html')} onClick={() => setIsMenuOpen(false)}>Kontakt <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      {page === 'home' && <><section className="hero" aria-labelledby="hero-title">
        <svg className="hero-triangles" viewBox="0 0 105 492" fill="none" aria-hidden="true">
          <path d="M1 236L80 153L1 0" />
          <path d="M1 256L80 339L1 492" />
        </svg>
        <svg className="hero-triangles-mobile" viewBox="0 0 112 52" fill="none" aria-hidden="true">
          <path d="M2 2H46L24 48Z" />
          <path d="M66 2H110L88 48Z" />
        </svg>
        <div className="hero-copy">
          <h1 id="hero-title">Každý steh,<br /><em>příběh šitý</em> na míru.</h1>
        </div>
        <div className="atelier-route" aria-label="Záběry z ateliéru Narin Dikim">
          <div className="route-track">
            <div className="route-point above"><img src={publicAsset('image-1.jpeg')} alt="Návrhářská práce v ateliéru" role="button" tabIndex={0} aria-haspopup="dialog" onClick={() => openPhoto('image-1.jpeg', 'Návrhářská práce v ateliéru')} onKeyDown={(event) => onPhotoKeyDown(event, 'image-1.jpeg', 'Návrhářská práce v ateliéru')} /></div>
            <div className="route-point below"><img src={publicAsset('image-2.png')} alt="Švadlena šije látku na šicím stroji" role="button" tabIndex={0} aria-haspopup="dialog" onClick={() => openPhoto('image-2.png', 'Švadlena šije látku na šicím stroji')} onKeyDown={(event) => onPhotoKeyDown(event, 'image-2.png', 'Švadlena šije látku na šicím stroji')} /></div>
            <div className="route-point above"><img src={publicAsset('image-3.jpeg')} alt="Šití látky na stroji" role="button" tabIndex={0} aria-haspopup="dialog" onClick={() => openPhoto('image-3.jpeg', 'Šití látky na stroji')} onKeyDown={(event) => onPhotoKeyDown(event, 'image-3.jpeg', 'Šití látky na stroji')} /></div>
            <div className="route-point below"><img src={publicAsset('image-7.jpeg')} alt="Pohled do šicí dílny" role="button" tabIndex={0} aria-haspopup="dialog" onClick={() => openPhoto('image-7.jpeg', 'Pohled do šicí dílny')} onKeyDown={(event) => onPhotoKeyDown(event, 'image-7.jpeg', 'Pohled do šicí dílny')} /></div>
            <div className="route-point above"><img src={publicAsset('image-8.jpeg')} alt="Krejčovské pomůcky a látky" role="button" tabIndex={0} aria-haspopup="dialog" onClick={() => openPhoto('image-8.jpeg', 'Krejčovské pomůcky a látky')} onKeyDown={(event) => onPhotoKeyDown(event, 'image-8.jpeg', 'Krejčovské pomůcky a látky')} /></div>
          </div>
        </div>
      </section>
      <section className="services" id="services" aria-labelledby="services-title">
        <h2 id="services-title">Naše služby</h2>
        <p className="services-intro">Nabízíme šití svatebních a večerních šatů, stejně jako šatů na narozeninové oslavy či promoce. Pracujeme s využitím nejmodernějších šicích strojů, overlocků a tvorby střihů ve 3D. Společně s mým týmem vám zaručíme, že budete zářit! Kontaktujte nás ještě dnes.</p>
        <div className="service-gallery" aria-label="Záběry z módního ateliéru">
          <div className="service-photo"><img src={publicAsset('image-3.jpeg')} alt="Šicí stroj při práci s látkou" /></div>
          <div className="service-photo"><img src={publicAsset('image-4.jpeg')} alt="Koláž z tvůrčí šicí dílny" /></div>
          <div className="service-photo"><img src={publicAsset('image-5.jpeg')} alt="Vyšívací stroj při zdobení látky" /></div>
          <div className="service-photo"><img src={publicAsset('image-6.jpeg')} alt="Ručně zhotovené společenské šaty" /></div>
          <div className="service-photo"><img src={publicAsset('image-7.jpeg')} alt="Šicí dílna s pracovními stoly a stroji" /></div>
          <div className="service-photo"><img src={publicAsset('image-8.jpeg')} alt="Krejčovské pomůcky připravené k práci" /></div>
        </div>
      </section></>}
      {(page === 'home' || page === 'about') && <section className="about" id="about" aria-labelledby="about-title">
        <h2 id="about-title">O nás</h2>
        <div className="about-layout">
          <div className="about-image"><img src={publicAsset('image-2.png')} alt="Švadlena šije látku na šicím stroji" /></div>
          <div className="about-copy">
            <p className="about-lead">Vítejte v šicí dílně Narin, místě, kde se setkává kreativita, inspirace a ruční práce. Naším cílem je poskytnout vám prostor, vybavení a podporu, které potřebujete k tomu, abyste si mohli splnit své šicí sny — ať už jste úplný začátečník, nebo zkušený tvůrce.</p>
            <h3>Jak to začalo?</h3>
            <p>Jmenuji se Narin a šití je součástí mého života od dětství. Vyrůstala jsem v době, kdy nebylo jednoduché pořídit si pěkné oblečení, a tak jsem si od malička šila sama. Postupně se z nutnosti stala vášeň, která mě provází celý život — a nakonec mě dovedla až sem, k otevření tohoto projektu.</p>
            <p>V roce 2014 jsem absolvovala COPG, nejvýznamnější školu módního návrhářství v České republice. Do roku 2016 jsem se stala odbornicí na obsluhu šicích strojů a začala jsem vést školení. V roce 2017 jsem působila jako kostýmní výtvarnice pro televizi Prima, jednu z nejvýznamnějších televizních stanic v České republice.</p>
            <p>Pracovala jsem mnoho let v oblasti filmové a televizní produkce i ve filmových krejčovských dílnách, kde jsem získala spoustu zkušeností i inspirace. Během těchto let ve mně uzrála myšlenka vytvořit místo, kde se o své znalosti a dovednosti mohu podělit s ostatními a pomoci jim objevit radost z vlastní tvorby.</p>
            <p>V současné době vedu vlastní módní ateliér, kde společně se svým zkušeným týmem využívám nejmodernější šicí techniku.</p>
            <h3>Proč právě naše dílna?</h3>
            <p>Věříme, že kreativita patří všem — a právě proto je naše dílna otevřená každému. Pomůžeme vám najít odvahu začít a ukážeme vám, že i vy si dokážete ušít vlastní originální kousky. U nás najdete plně vybavený prostor, podporu i inspiraci, kterou na své cestě potřebujete.</p>
          </div>
        </div>
      </section>}
      {(page === 'home' || page === 'contact') && <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Kontaktujte nás</h2>
        <div className="contact-layout">
          <div className="contact-details">
            <div className="contact-block hours-block">
              <h3>Otevírací doba</h3>
              <ul className="hours-list">
                <li><span>Po</span><span>10:00–17:00</span></li>
                <li><span>Út</span><span>10:00–17:00</span></li>
                <li><span>St</span><span>12:00–19:00</span></li>
                <li><span>Čt</span><span>10:00–17:00</span></li>
                <li><span>Pá</span><span>10:00–16:00</span></li>
              </ul>
            </div>
            <div className="contact-block contact-items">
              <div><h3>Tel. číslo</h3><a href="tel:+420608123354">+420 608 123 354</a></div>
              <div><h3>Email</h3><a href="mailto:narinebarseghyan@seznam.cz">narinebarseghyan@seznam.cz</a></div>
              <div><h3>Najdete nás</h3><address>Evropská 1728/51,<br />160 00 Praha 6 - Dejvice</address></div>
            </div>
          </div>
          <div className="contact-map">
            <iframe title="Mapa ateliéru Narin Dikim v Praze 6" src="https://maps.google.com/maps?q=Evropsk%C3%A1%201728%2F51%2C%20160%2000%20Praha%206%20-%20Dejvice&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            <a className="map-link" href="https://www.google.com/maps/search/?api=1&query=Evropsk%C3%A1%201728%2F51%2C%20160%2000%20Praha%206%20-%20Dejvice" target="_blank" rel="noreferrer">Otevřít v Google Maps <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>}
      {page === 'prices' && <section className="pricing-page" aria-labelledby="prices-title">
        <p className="pricing-eyebrow">Ateliér Narin</p>
        <h1 id="prices-title">Ceník</h1>
        <div className="pricing-list">
          <div className="pricing-row"><span>Zúžení společenských a svatebních šatů</span><strong>600–1 500 Kč</strong></div>
          <div className="pricing-row"><span>Zkrácení společenských a svatebních šatů</span><strong>400–600 Kč</strong></div>
          <div className="pricing-group"><h2>Šaty na míru</h2>
            <div className="pricing-row"><span>Šaty na promoci</span><strong>5 000 Kč</strong></div>
            <div className="pricing-row"><span>Svatební šaty</span><strong>25 000 Kč</strong></div>
            <div className="pricing-row"><span>Večerní šaty nebo župan</span><strong>2 000 Kč</strong></div>
          </div>
        </div>
        <p className="pricing-note"><strong>Upozornění:</strong> Oděvy zhotovené na míru jsou předávány po 3 zkouškách.</p>
      </section>}
      <footer className="site-footer">
        <div className="footer-heading"><span className="footer-brand">Narin Dikim</span><span>Ateliér krejčovství a módního návrhářství</span></div>
        <div className="footer-column"><h3>Otevírací doba</h3><p>Po, Út, Čt: 10:00–17:00<br />St: 12:00–19:00<br />Pá: 10:00–16:00</p></div>
        <div className="footer-column"><h3>Kontakt</h3><a href="tel:+420608123354">+420 608 123 354</a><a href="mailto:narinebarseghyan@seznam.cz">narinebarseghyan@seznam.cz</a></div>
        <div className="footer-column"><h3>Najdete nás</h3><a href="https://www.google.com/maps/search/?api=1&query=Evropsk%C3%A1%201728%2F51%2C%20160%2000%20Praha%206%20-%20Dejvice" target="_blank" rel="noreferrer">Evropská 1728/51,<br />160 00 Praha 6 - Dejvice</a></div>
      </footer>
      {activePhoto && (
        <div className="photo-modal" role="dialog" aria-modal="true" aria-label="Zvětšená fotografie" onClick={() => setActivePhoto(null)}>
          <button className="photo-modal-close" type="button" aria-label="Zavřít fotografii" onClick={() => setActivePhoto(null)}>×</button>
          <img src={activePhoto.src} alt={activePhoto.alt} onClick={(event) => event.stopPropagation()} />
        </div>
      )}
      <div className="scroll-rail" aria-hidden="true">
        <span className="scroll-scissors" style={{ top: `calc(${Math.min(scrollProgress, 1) * 100}% - 15px)` }}>
          <svg viewBox="0 0 24 24" focusable="false">
            <circle cx="7" cy="18" r="3" />
            <circle cx="17" cy="18" r="3" />
            <path d={isScrolling ? 'M9.2 15L2.5 3.5M14.8 15L21.5 3.5' : 'M9.2 15L9.5 3.5M14.8 15L14.5 3.5'} />
            <circle className="scissor-pivot" cx="12" cy="12" r="1.25" />
          </svg>
        </span>
      </div>
    </main>
  )
}
