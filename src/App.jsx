import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, Building2, Check, ChevronRight, Clock3, MapPin, Menu, Plane, ShieldCheck, Sparkles, X } from 'lucide-react'
import './App.css'
import './campaign.css'

gsap.registerPlugin(ScrollTrigger)

const copyrightYear = new Date().getFullYear()
const publicAsset = (path) => new URL(`${import.meta.env.BASE_URL}${path}`, window.location.href).href

const navItems = [['Home', 'home'], ['About', 'about'], ['Services', 'services'], ['Why FG DRIVO', 'why'], ['Our Vision', 'vision'], ['Contact', 'contact']]

const services = [
  { name: 'City Rides', text: 'A modern approach to getting across the city.', icon: MapPin },
  { name: 'Airport Transfers', text: 'Thoughtful mobility for arrivals and departures.', icon: Plane },
  { name: 'Outstation Travel', text: 'A connected experience for journeys beyond the city.', icon: ArrowRight },
  { name: 'Corporate Transportation', text: 'Mobility designed around professional movement.', icon: Building2 },
]

const principles = [
  ['Convenience', 'An experience shaped around the way people move.'],
  ['Reliability', 'A considered and dependable mobility outlook.'],
  ['Safety', 'People-first thinking at every stage of the journey.'],
  ['Accessibility', 'Making better movement easier to imagine and reach.'],
]

function BrandMark({ light = false }) {
  return (
    <img
      className={`brand-mark ${light ? 'brand-mark--light' : ''}`}
      src={publicAsset('images/brand/fg-drivo-logo-transparent.png')}
      alt="FG DRIVO"
      loading="eager"
      decoding="async"
    />
  )
}

function RouteArtwork({ className = '' }) {
  return (
    <svg className={`route-art ${className}`} viewBox="0 0 1000 360" fill="none" aria-hidden="true">
      <path className="route-art__shadow" d="M-30 284 C170 284 170 82 380 82 C540 82 510 250 690 250 C822 250 870 144 1030 144" />
      <path className="route-art__violet" d="M-30 284 C170 284 170 82 380 82 C540 82 510 250 690 250 C822 250 870 144 1030 144" />
      <path className="route-art__yellow" d="M-30 284 C170 284 170 82 380 82 C540 82 510 250 690 250 C822 250 870 144 1030 144" />
      <g className="route-pin route-pin--one"><circle cx="380" cy="82" r="13" /><circle cx="380" cy="82" r="4" /></g>
      <g className="route-pin route-pin--two"><circle cx="690" cy="250" r="13" /><circle cx="690" cy="250" r="4" /></g>
    </svg>
  )
}

function Vehicle() {
  return (
    <img
      className="journey-car__image"
      src={publicAsset('images/car.png')}
      alt=""
      draggable="false"
      decoding="async"
      fetchPriority="high"
    />
  )
}

function App() {
  const rootRef = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const desktop = window.matchMedia('(min-width: 761px)').matches
    const ctx = gsap.context(() => {
      if (!reduced) {
        gsap.to('.global-route__yellow', { strokeDashoffset: -900, duration: 7, repeat: -1, ease: 'none' })
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
        intro
          .from('.nav__brand .brand-mark', { y: -18, opacity: 0, duration: .7 })
          .from('.hero__eyebrow', { y: 24, opacity: 0, duration: .6 }, '-=.32')
          .from('.hero__title .hero__line', { y: 50, opacity: 0, duration: .8, stagger: .16 }, '-=.28')
          .from('.hero__copy', { y: 22, opacity: 0, duration: .65 }, '-=.35')
          .from('.hero__actions', { y: 20, opacity: 0, duration: .6 }, '-=.28')
        gsap.to('.hero__background', {
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: 1 }
        })
        gsap.utils.toArray('[data-reveal]').forEach((element) => gsap.from(element, { y: 50, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } }))
        gsap.fromTo('.service-card',
          { y: 55, scale: .98 },
          {
            y: 0,
            scale: 1,
            stagger: .12,
            duration: .75,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: { trigger: '.services__grid', start: 'top 95%', once: true }
          }
        )

        if (desktop) {
          gsap.fromTo('.journey-car',
            { x: '105vw', y: '58vh', scale: .68, autoAlpha: 0 },
            { x: '-5vw', y: '40vh', scale: .68, autoAlpha: 1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#about', start: 'top 80%', end: 'top 30%', scrub: 1 } }
          )
          gsap.fromTo('.journey-car',
            { x: '-5vw', y: '40vh', scale: .68, autoAlpha: 1 },
            { x: '45vw', y: '66vh', scale: .56, autoAlpha: 1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#services', start: 'top 75%', end: 'bottom 20%', scrub: 1 } }
          )
          const journey = gsap.timeline({ scrollTrigger: { trigger: '#journey', start: 'top top', end: '+=180%', pin: true, scrub: 1, invalidateOnRefresh: true } })
          journey.to('.journey__route-progress', { strokeDashoffset: 0, ease: 'none' })
          gsap.fromTo('.journey-car',
            { x: '45vw', y: '60vh', scale: .54, autoAlpha: 1 },
            { x: '60vw', y: '54vh', scale: .5, autoAlpha: 1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#journey', start: 'top top', end: '+=180%', scrub: 1 } }
          )
          gsap.to('.journey-car', { x: '66vw', y: '52vh', scale: .7, ease: 'none', scrollTrigger: { trigger: '#why', start: 'top 70%', end: 'bottom 40%', scrub: 1 } })
          gsap.to('.journey-car', { x: '108vw', y: '36vh', scale: .48, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '#vision', start: 'top top', end: '+=150%', pin: true, scrub: 1 } })
          gsap.fromTo('.journey-car',
            { x: '105vw', y: '65vh', scale: .52, autoAlpha: 0 },
            { x: '50vw', y: '62vh', scale: .7, autoAlpha: 1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#launch', start: 'top 80%', end: 'bottom 25%', scrub: 1 } }
          )
        }

        gsap.timeline({ scrollTrigger: { trigger: '#launch', start: 'top 72%', once: true } })
          .from('.launch__route', { scaleX: .2, opacity: 0, duration: 1, ease: 'power3.out' })
          .from('.launch__logo, .launch__title, .launch__copy', { y: 40, opacity: 0, scale: .96, stagger: .18, duration: 1, ease: 'power3.out' }, '.4')
        if (!desktop) {
          gsap.fromTo('.journey-car',
            { x: '20vw', y: '57vh', scale: .42, autoAlpha: 1 },
            { x: '44vw', y: '56vh', scale: .39, autoAlpha: 1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#journey', start: 'top 80%', end: 'bottom 30%', scrub: 1 } }
          )
          gsap.to('.journey-car', { x: '94vw', y: '65vh', scale: .36, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '#why', start: 'top 75%', end: 'bottom 30%', scrub: 1 } })
          gsap.fromTo('.journey-car',
            { x: '85vw', y: '68vh', scale: .58, autoAlpha: 0 },
            { x: '-30vw', y: '68vh', scale: .58, autoAlpha: 1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#about', start: 'top 80%', end: 'bottom 30%', scrub: 1 } }
          )
          gsap.to('.journey-car', { x: '96vw', y: '62vh', scale: .44, autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '#services', start: 'top 70%', end: 'bottom 30%', scrub: 1 } })
          gsap.fromTo('.journey-car',
            { x: '85vw', y: '68vh', scale: .4, autoAlpha: 0 },
            { x: '50vw', y: '64vh', scale: .4, autoAlpha: 1, ease: 'none', immediateRender: false, scrollTrigger: { trigger: '#launch', start: 'top 75%', end: 'bottom 25%', scrub: 1 } }
          )
        }
        gsap.set('.journey-car', { autoAlpha: 0, x: 0, y: 0, scale: 1 })
      }
    }, rootRef)
    return () => ctx.revert()
  }, [])

  const scrollTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    if (!data.get('name') || !data.get('phone') || !data.get('email') || !data.get('message')) {
      setFormStatus('Please complete every field.')
      return
    }
    setFormStatus('Thank you. This demo form is ready for a real submission integration.')
    event.currentTarget.reset()
  }

  return (
    <div ref={rootRef} className="site">
      <div className="journey-car" aria-hidden="true"><Vehicle /></div>
      <svg className="global-route" viewBox="0 0 200 1000" preserveAspectRatio="none" aria-hidden="true">
        <path d="M100 -20 C40 140 160 220 96 360 C24 510 172 620 100 790 C48 920 126 1000 100 1060" />
        <path className="global-route__yellow" d="M100 -20 C40 140 160 220 96 360 C24 510 172 620 100 790 C48 920 126 1000 100 1060" />
      </svg>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <button className="nav__brand" onClick={() => scrollTo('home')} aria-label="Go to home"><BrandMark /></button>
        <nav className={`nav__links ${menuOpen ? 'nav__links--open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}
          <button className="nav__mobile-contact" onClick={() => scrollTo('contact')}>Get in Touch</button>
        </nav>
        <button className="nav__cta" onClick={() => scrollTo('contact')}>Get in Touch <ArrowRight size={16} /></button>
        <button className="nav__menu" onClick={() => setMenuOpen(v => !v)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section id="home" className="hero">
          <div
            className="hero__background"
            style={{ '--hero-background': `url("${publicAsset('images/landing_page_background1.png')}")` }}
            aria-hidden="true"
          />
          <div className="hero__content">
            <p className="hero__eyebrow"><span /> A FU-GLIDE TRANSPORT SERVICE</p>
            <h1 className="hero__title"><span className="hero__line">YOUR JOURNEY.</span><span className="hero__line">OUR RESPONSIBILITY.</span></h1>
            <p className="hero__copy">A smarter, more convenient way to move. Discover the FG DRIVO transportation experience.</p>
            <div className="hero__actions">
              <button className="button button--primary" onClick={() => scrollTo('services')}>EXPLORE FG DRIVO <ArrowRight size={18} /></button>
              <button className="button button--text" onClick={() => scrollTo('about')}>ABOUT OUR SERVICE <ChevronRight size={18} /></button>
            </div>
          </div>
          <button className="hero__scroll" onClick={() => scrollTo('about')} aria-label="Scroll to about section"><span>Discover</span><ArrowDown size={16} /></button>
        </section>

        <section id="about" className="intro section">
          <div className="section-index">01 / INTRODUCTION</div>
          <div className="intro__visual">
            <div className="intro__arch" />
            <div className="intro__badge"><Sparkles size={20} /><span>Move<br />Forward</span></div>
          </div>
          <div className="intro__content" data-reveal>
            <p className="kicker">A new perspective</p><h2>MORE THAN<br /><em>JUST A RIDE.</em></h2>
            <p className="intro__lead">FG DRIVO represents a forward-looking approach to transportation, bringing a fresh perspective to how people connect with their destinations.</p>
            <div className="intro__note"><span className="intro__note-line" /><p>Mobility designed around people, possibilities and the journey ahead.</p></div>
          </div>
        </section>

        <section id="services" className="services section">
          <div className="section-index">02 / SERVICES</div>
          <div className="services__heading" data-reveal><p className="kicker">Our mobility vision</p><h2>WHEREVER LIFE<br /><em>TAKES YOU.</em></h2></div>
          <div className="services__grid">
            {services.map((service, index) => {
              const Icon = service.icon
              return <article className={`service-card service-card--${index + 1}`} key={service.name}>
                <div className="service-card__number">0{index + 1}</div><div className="service-card__visual"><Icon size={54} strokeWidth={1.35} /><div className="service-card__route" /></div>
                <div className="service-card__copy"><h3>{service.name}</h3><p>{service.text}</p></div><ArrowRight className="service-card__arrow" size={22} />
              </article>
            })}
          </div>
        </section>

        <section id="journey" className="journey section">
          <div className="journey__heading" data-reveal><p className="kicker">How it works</p><h2>YOUR JOURNEY,<br /><em>MADE SIMPLE.</em></h2></div>
          <svg className="journey__route" viewBox="0 0 1000 220" preserveAspectRatio="none" aria-hidden="true">
            <path className="journey__route-base" d="M30 150 C200 150 210 70 390 70 C570 70 580 150 720 150 C830 150 870 70 970 70" />
            <path className="journey__route-progress" d="M30 150 C200 150 210 70 390 70 C570 70 580 150 720 150 C830 150 870 70 970 70" />
          </svg>
          <div className="journey__steps">
            {[['01', 'Choose', 'your destination'], ['02', 'Connect', 'with FG DRIVO'], ['03', 'Begin', 'your journey'], ['04', 'Reach', 'your destination']].map(([number, title, text]) =>
              <div className="journey__step" key={number}><span className="journey__pin"><span>{number}</span></span><h3>{title}</h3><p>{text}</p></div>)}
          </div>
        </section>

        <section id="why" className="why section">
          <div className="section-index">03 / WHY FG DRIVO</div>
          <div className="why__heading" data-reveal><p className="kicker">Our principles</p><h2>DRIVEN BY A<br /><em>BETTER EXPERIENCE.</em></h2></div>
          <div className="why__grid">
            {principles.map(([title, text], index) => <article className="principle" key={title} data-reveal>
              <span className="principle__number">0{index + 1}</span><div className="principle__icon">{index === 0 ? <Clock3 /> : index === 1 ? <Check /> : index === 2 ? <ShieldCheck /> : <MapPin />}</div>
              <h3>{title}</h3><p>{text}</p>
            </article>)}
          </div>
        </section>

        <section id="vision" className="vision section">
          <div className="vision__top"><p className="kicker kicker--light">Our vision</p><h2>REIMAGINING<br />THE WAY WE <em>MOVE.</em></h2></div>
          <div className="vision__orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="vision__statement"><p>Our vision is to contribute to a smarter, more connected transportation experience—bringing people, destinations and opportunities closer together.</p></div>
        </section>

        <section id="connection" className="connection section">
          <div className="connection__heading" data-reveal><p className="kicker">The FG DRIVO network</p><h2>AN INITIATIVE<br /><em>BY FU-GLIDE.</em></h2></div>
          <div className="connection__brands" data-reveal>
            <div className="connection__brand connection__brand--fuglide"><img className="fuglide-logo" src={publicAsset('images/brand/fuglide_logo.png')} alt="FU-GLIDE" loading="lazy" decoding="async" /><small>Innovation Intelligence Network</small></div>
            <div className="connection__line"><span className="connection__dot" /></div><div className="connection__brand connection__brand--drivo"><BrandMark /><small>Mobility initiative</small></div>
          </div>
          <p className="connection__copy" data-reveal>FG DRIVO is a mobility initiative under FU-GLIDE Innovation Intelligence Network, reflecting a commitment to innovative ideas and meaningful opportunities.</p>
          <a className="text-link" href="https://fuglide.com/" target="_blank" rel="noreferrer">Visit FU-GLIDE <ArrowRight size={17} /></a>
        </section>

        <section id="launch" className="launch section">
          <div className="launch__route" aria-hidden="true"><RouteArtwork /></div>
          <div className="launch__content"><p className="launch__logo">FG DRIVO</p><h2 className="launch__title">THE JOURNEY<br /><em>BEGINS.</em></h2><p className="launch__copy">Introducing FG DRIVO.</p></div>
        </section>

        <section id="contact" className="contact section">
          <div className="contact__heading" data-reveal><p className="kicker">Get in touch</p><h2>LET'S MOVE<br /><em>FORWARD.</em></h2></div>
          <div className="contact__grid">
            <div className="contact__details" data-reveal>
              <div><span>Email</span><a href="mailto:fuglide@gmail.com">fuglide@gmail.com</a></div><div><span>Phone</span><a href="tel:+917550065583">+91 7550 065 583</a></div>
              <div><span>Location</span><p>RMV complex , Palani Road , Dindigul</p></div>
              <div className="contact__social"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="LinkedIn">LI</a><a href="#" aria-label="Facebook">FB</a></div>
            </div>
            <form className="contact__form" onSubmit={handleSubmit} data-reveal noValidate>
              <label><span>Name</span><input name="name" type="text" placeholder="Your name" /></label>
              <label><span>Phone number</span><input name="phone" type="tel" placeholder="Contact number" /></label>
              <label><span>Email address</span><input name="email" type="email" placeholder="you@example.com" /></label>
              <label><span>Message</span><textarea name="message" rows="3" placeholder="How can we move forward?" /></label>
              <button className="button button--primary" type="submit">Send enquiry <ArrowRight size={18} /></button>
              {formStatus && <p className="form-status" role="status">{formStatus}</p>}
            </form>
          </div>
        </section>
        +      </main>

      <footer className="footer">
        <div className="footer__main"><div className="footer__brand"><BrandMark light /><p>FG DRIVO – A mobility initiative by FU-GLIDE Innovation Intelligence Network.</p></div>
          <nav aria-label="Footer navigation">{navItems.map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}</nav>
          <div className="footer__contact"><a href="mailto:hello@fgdrivo.com">fuglide@gmail.com</a><a href="tel:+917550065583">+91 7550 065 583</a></div>
        </div>
        <div className="footer__bottom"><p>© {copyrightYear} FG DRIVO. All rights reserved.</p><p>Under <strong>FU-GLIDE Innovation Intelligence Network</strong></p></div>
      </footer>
      <button className={`back-to-top ${scrolled ? 'back-to-top--visible' : ''}`} onClick={() => scrollTo('home')} aria-label="Back to top"><ArrowDown size={18} /></button>
    </div>
  )
}

export default App
