'use client'

import Image from 'next/image'
import { ArrowDownRight, ArrowUpRight, Asterisk, Menu } from 'lucide-react'

const portrait = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PhotoshopExtension_Image-UiLitKeyaCcYBK6HVSmCYqtTv3AEuw.png'

const projects = [
  { number: '01', title: 'Interfaces with intent.', type: 'PRODUCT DESIGN · FRONTEND', color: 'lime', detail: 'Thoughtful digital experiences that make complex things feel simple.' },
  { number: '02', title: 'Systems that scale.', type: 'DESIGN SYSTEMS · ENGINEERING', color: 'pink', detail: 'Flexible foundations for teams to build with speed and consistency.' },
  { number: '03', title: 'Web, made memorable.', type: 'CREATIVE DEVELOPMENT · NEXT.JS', color: 'blue', detail: 'Distinctive, accessible websites with a little extra personality.' },
]

const skills = ['React', 'Next.js', 'TypeScript', 'JavaScript', 'UI Engineering', 'Design Systems', 'Accessibility', 'CSS']

export default function Portfolio({ locale }: { locale: string }) {
  const arabic = locale === 'ar-EG'
  const copy = arabic ? {
    available: 'متاح لمشاريع جديدة', intro: 'أصنع تجارب رقمية جريئة، سهلة الاستخدام، ومصممة لتدوم.', work: 'أعمال مختارة', about: 'نبذة عني', skills: 'ما أقدمه', contact: 'لنبنِ شيئًا مميزًا.',
    role: 'مطور واجهات أمامية', location: 'القاهرة، مصر · أعمل عن بُعد', aboutText: 'أحوّل الأفكار المعقدة إلى تجارب رقمية واضحة وسريعة وسهلة الوصول. أمزج بين التفكير التصميمي والتنفيذ الدقيق لبناء منتجات يحب الناس استخدامها.', email: 'راسلني',
  } : {
    available: 'AVAILABLE FOR SELECT PROJECTS', intro: 'I build bold, thoughtful digital experiences that feel as good as they work.', work: 'Selected work', about: 'A little about me', skills: 'Things I bring', contact: 'Let’s make something matter.',
    role: 'FRONTEND DEVELOPER & DIGITAL CRAFTSMAN', location: 'CAIRO, EGYPT · WORKING WORLDWIDE', aboutText: 'I turn complex ideas into clear, fast, and accessible digital experiences. With a sharp eye for design and a deep love of the details, I build products people actually enjoy using.', email: 'SAY HELLO',
  }

  return (
    <div className="portfolio" dir={arabic ? 'rtl' : 'ltr'}>
      <header className="site-nav">
        <a className="wordmark" href="#top" aria-label="Mahmoud Abdelaziz Salama home">MAS<span>®</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#work">{copy.work}</a><a href="#about">{copy.about}</a><a href="#contact">{copy.email} <ArrowUpRight aria-hidden="true" /></a>
        </nav>
        <a className="nav-availability" href="#contact"><span className="status-dot" /> {copy.available}</a>
        <a className="mobile-menu" href="#work" aria-label="Jump to selected work"><Menu aria-hidden="true" /></a>
      </header>

      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-topline"><span>INDEPENDENT DEVELOPER / 2025—26</span><span>CAIRO · EGYPT</span></div>
          <h1 id="hero-title">MAKING<br /><span className="hero-line-two">GOOD <span className="hero-outline">THINGS</span><sup>✳</sup></span><span className="hero-line-three">FOR THE <span className="hero-highlight">WEB.</span></span></h1>
          <div className="hero-bottom">
            <div className="portrait-frame"><Image src={portrait} alt="Portrait of Mahmoud Abdelaziz Salama" fill priority sizes="(max-width: 700px) 45vw, 35vw" /><span className="portrait-label">MAHMOUD<br />ABDELAZIZ SALAMA</span><span className="portrait-index">01 / 04</span></div>
            <div className="hero-note"><span className="eyebrow"><span className="status-dot" /> {copy.available}</span><p>{copy.intro}</p><a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDownRight aria-hidden="true" /></a></div>
          </div>
          <div className="hero-ticker" aria-label="Creative development, user interfaces, and digital products"><span>CREATIVE DEVELOPMENT</span><Asterisk aria-hidden="true" /><span>USER INTERFACES</span><Asterisk aria-hidden="true" /><span>DIGITAL PRODUCTS</span><Asterisk aria-hidden="true" /></div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading"><span className="section-kicker">01 / THE GOOD STUFF</span><h2 id="work-title">{copy.work}<span> (03)</span></h2><p>Ideas to interfaces. Built with care, shipped with purpose.</p></div>
          <div className="project-list">{projects.map((project) => <article className={`project-card project-${project.color}`} key={project.number}><span className="project-number">/{project.number}</span><div className="project-copy"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.detail}</p></div><span className="project-arrow" aria-hidden="true"><ArrowUpRight /></span></article>)}</div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title"><div className="about-stamp"><Asterisk aria-hidden="true" /><span>BUILT<br />WITH<br />PURPOSE</span></div><div className="about-copy"><span className="section-kicker">02 / THE HUMAN BIT</span><h2 id="about-title">{copy.about}<span>.</span></h2><p>{copy.aboutText}</p><div className="about-meta"><span>{copy.role}</span><span>{copy.location}</span></div></div></section>

        <section className="skills-section" aria-labelledby="skills-title"><div className="skills-heading"><span className="section-kicker">03 / THE TOOLKIT</span><h2 id="skills-title">{copy.skills}<span>.</span></h2></div><div className="skill-cloud">{skills.map((skill, i) => <span className={i % 3 === 0 ? 'skill-chip skill-chip-accent' : 'skill-chip'} key={skill}>{skill}</span>)}</div></section>

        <footer className="contact-section" id="contact"><div className="contact-top"><span className="section-kicker">04 / YOUR TURN</span><span>OPEN TO GOOD IDEAS <span className="status-dot" /></span></div><h2>{copy.contact}</h2><a className="contact-link" href="mailto:hello@mahmoudabdelaziz.dev">{copy.email} <ArrowUpRight aria-hidden="true" /></a><div className="footer-bottom"><a className="wordmark" href="#top">MAS<span>®</span></a><span>© 2025 MAHMOUD ABDELAZIZ SALAMA</span><a href="#top">BACK TO THE TOP ↑</a></div></footer>
      </main>
    </div>
  )
}
