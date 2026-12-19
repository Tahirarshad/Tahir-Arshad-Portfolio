import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, BriefcaseBusiness, Code2, Download,
  Github, GraduationCap, Layers3, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, Sparkles, X,
} from 'lucide-react'
import { ProjectCard } from './components/ProjectCard'
import { ProjectModal } from './components/ProjectModal'
import { education, experience, navigation, profile, projects, skillGroups, training, type Project } from './data/portfolio'

const filters = ['All', 'Web Development', 'AI / Machine Learning', 'Mobile Development', 'Operating Systems', 'Other'] as const

type Filter = typeof filters[number]

function App() {
  const [activeFilter, setActiveFilter] = useState<Filter>('All')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  const visibleProjects = useMemo(
    () => activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setSelectedProject(null) }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedProject])

  const closeMenu = () => setMenuOpen(false)
  const reveal = prefersReducedMotion ? {} : { initial: { opacity: 0, y: 22 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.6 } }

  return (
    <div className="site-shell">
      <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
      <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
        <div className="container nav-container">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Tahir Arshad home"><span className="brand-mark">TA<span>.</span></span><span className="brand-label">PORTFOLIO</span></a>
          <button className="mobile-menu icon-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={21}/> : <Menu size={21}/>}</button>
          <nav className={`main-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
            {navigation.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
            <div className="nav-social-links" aria-label="Social profiles">
              <a className="social-link" href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)"><Github size={17}/></a>
              <a className="social-link" href={profile.linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)"><Linkedin size={17}/></a>
            </div>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15}/></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <motion.div className="availability" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}><span className="availability-dot"/> OPEN TO OPPORTUNITIES <span className="availability-divider">/</span> PAKISTAN</motion.div>
              <motion.p className="hero-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.07 }}>HELLO, I'M</motion.p>
              <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.13, duration: 0.65 }}>Tahir<br/><span>Arshad.</span></motion.h1>
              <motion.div className="hero-role" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}><span className="role-line"/><span>Full-Stack Developer</span></motion.div>
              <motion.p className="hero-description" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }}>{profile.summary}</motion.p>
              <motion.div className="hero-actions" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
                <a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={17}/></a>
                <a className="button button-secondary" href="/assets/Tahir_Arshad_CV.pdf" download><Download size={16}/> Download CV</a>
              </motion.div>
              <motion.div className="hero-social-links" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.43 }} aria-label="Social profiles">
                <a className="social-link" href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)"><Github size={18}/></a>
                <a className="social-link" href={profile.linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)"><Linkedin size={18}/></a>
              </motion.div>
              <motion.div className="hero-location" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}><MapPin size={14}/>{profile.location}</motion.div>
            </div>
            <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 0.24, duration: 0.8 }}>
              <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>
              <div className="visual-core"><span className="core-initials">TA</span><span className="core-caption">BUILD · LEARN · ITERATE</span></div>
              <div className="floating-card float-code"><Code2 size={17}/><span><b>Full-stack</b><small>Web applications</small></span></div>
              <div className="floating-card float-data"><Layers3 size={17}/><span><b>Problem solver</b><small>From UI to database</small></span></div>
              <div className="visual-coordinate">ISLAMABAD<br/>PAKISTAN</div>
              <div className="visual-index">INDEPENDENT<br/>THINKING / 001</div>
            </motion.div>
          </div>
          <div className="container hero-bottom"><span>SCROLL TO DISCOVER</span><a href="#about" aria-label="Scroll to about section"><ArrowDown size={16}/></a><span className="hero-bottom-line"/></div>
        </section>

        <section className="intro-strip"><div className="container intro-strip-inner"><span className="strip-label">MY APPROACH</span><p>Turning ideas into <em>useful digital experiences</em> — with curiosity, clarity and code.</p><Sparkles size={19}/></div></section>

        <section className="section about-section" id="about">
          <div className="container section-grid">
            <SectionHeading number="01" label="A LITTLE ABOUT ME" title={<>Curious by nature.<br/><span>Developer by choice.</span></>}/>
            <motion.div className="about-content" {...reveal}>
              <p className="about-lead">I enjoy working across the stack — from shaping an interface to connecting the services and data behind it.</p>
              <p className="body-copy">{profile.introduction} I like learning by building, solving practical problems and improving products through thoughtful iteration. Alongside software development, my experience in customer service has strengthened the way I communicate, listen and understand user needs.</p>
              <div className="about-facts">
                <div><span className="fact-number">01</span><span className="fact-label">Frontend & backend</span></div>
                <div><span className="fact-number">02</span><span className="fact-label">Mobile & 3D UI</span></div>
                <div><span className="fact-number">03</span><span className="fact-label">AI & quality workflows</span></div>
              </div>
              <a href="#experience" className="text-link">More about my journey <ArrowDownRight size={16}/></a>
            </motion.div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="container">
            <div className="section-heading-row"><SectionHeading number="02" label="SELECTED WORK" title={<>Things I've <span>built.</span></>}/><p className="section-aside">A selection of academic and practical projects across web, mobile and intelligent systems.</p></div>
            <div className="filter-row" role="group" aria-label="Filter projects">{filters.map((filter) => <button key={filter} className={`filter-button ${activeFilter === filter ? 'filter-active' : ''}`} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
            <motion.div className="projects-grid" layout>
              <AnimatePresence mode="popLayout">{visibleProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={setSelectedProject}/>)}</AnimatePresence>
            </motion.div>
            <p className="projects-footnote"><span className="footnote-dot"/> Only verified project links are shown; other project repositories and demos are not listed.</p>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="container section-grid">
            <SectionHeading number="03" label="WHERE I'VE WORKED" title={<>Experience &<br/><span>education.</span></>}/>
            <div className="timeline-column">
              <motion.div {...reveal}>
                <p className="subsection-label"><BriefcaseBusiness size={15}/> PROFESSIONAL EXPERIENCE</p>
                <div className="timeline">{experience.map((item) => <article className="timeline-item" key={item.company}>
                  <div className="timeline-marker"/><div className="timeline-top"><div><h3>{item.role}</h3><p className="timeline-company">{item.company} <span>·</span> {item.type}</p></div><span className="timeline-period">{item.period}</span></div>
                  <ul className="experience-bullets">{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </article>)}</div>
              </motion.div>
              <motion.div className="education-block" {...reveal}>
                <p className="subsection-label"><GraduationCap size={16}/> EDUCATION</p>
                <div className="education-list">{education.map((item) => <article className="education-item" key={item.institution}><div><h3>{item.institution}</h3><p>{item.qualification}</p></div><span>{item.period}</span></article>)}</div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <div className="section-heading-row"><SectionHeading number="04" label="MY TOOLKIT" title={<>Skills I bring <span>to the table.</span></>}/><p className="section-aside">Technologies and practices I have used across projects, coursework and development work.</p></div>
            <div className="skills-grid">{skillGroups.map((group, index) => <motion.article className="skill-card" key={group.title} {...reveal} transition={{ duration: 0.5, delay: index * 0.07 }}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><p>{group.description}</p><div className="tag-list skill-tags">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></motion.article>)}</div>
            <div className="training-row"><div><p className="eyebrow">CONTINUOUS LEARNING</p><h3>Training & professional development</h3></div><div className="training-list">{training.map((item) => <div key={item.title}><span>{item.title}</span><small>{item.provider}</small></div>)}</div></div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container contact-panel">
            <div className="contact-glow"/>
            <div className="contact-content"><p className="eyebrow">05 / GET IN TOUCH</p><h2>Have a project<br/>or role in <span>mind?</span></h2><p className="contact-copy">I'm interested in full-stack development opportunities and meaningful projects. Reach out and let's start a conversation.</p>
              <a className="button button-primary contact-button" href={`mailto:${profile.email}?subject=Opportunity%20for%20Tahir%20Arshad`}>Start a conversation <ArrowUpRight size={17}/></a>
            </div>
            <div className="contact-details">
              <ContactItem icon={<Mail size={17}/>} label="EMAIL" value={profile.email} href={`mailto:${profile.email}`}/>
              <ContactItem icon={<Phone size={17}/>} label="PHONE" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, '')}`}/>
              <ContactItem icon={<MapPin size={17}/>} label="LOCATION" value={profile.location}/>
              <div className="social-note"><MessageCircle size={16}/><span>For professional enquiries, email is the best way to reach me.</span></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a className="brand" href="#home"><span className="brand-mark">TA<span>.</span></span></a><p>Designed & built with care by Tahir Arshad.</p><div className="footer-social-links" aria-label="Social profiles"><a className="social-link" href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)"><Github size={17}/></a><a className="social-link" href={profile.linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)"><Linkedin size={17}/></a></div><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14}/></a><span className="footer-year">© {new Date().getFullYear()}</span></div></footer>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)}/>
    </div>
  )
}

function SectionHeading({ number, label, title }: { number: string; label: string; title: ReactNode }) {
  return <div className="section-heading"><span className="section-number">{number}</span><p className="eyebrow">{label}</p><h2>{title}</h2></div>
}

function ContactItem({ icon, label, value, href }: { icon: ReactNode; label: string; value: string; href?: string }) {
  const content = <><span className="contact-icon">{icon}</span><span className="contact-text"><small>{label}</small><b>{value}</b></span>{href && <ArrowUpRight className="contact-external" size={15}/>}</>
  return href ? <a className="contact-item" href={href}>{content}</a> : <div className="contact-item">{content}</div>
}

export default App
