import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, ChevronRight, Github } from 'lucide-react'
import type { Project } from '../data/portfolio'

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (project: Project) => void
}

export const ProjectCard = forwardRef<HTMLElement, ProjectCardProps>(function ProjectCard({ project, index, onOpen }, ref) {
  const Icon = project.icon

  return (
    <motion.article
      ref={ref}
      className={`project-card ${project.featured ? 'project-card-featured' : ''}`}
      layout
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay: Math.min(index * 0.055, 0.22) }}
      whileHover={{ y: -5 }}
    >
      <button className="project-open" onClick={() => onOpen(project)} aria-label={`View ${project.title} details`}>
        <div className={`project-art art-${project.visual}`}>
          <div className="art-topline"><span>{project.number} / SELECTED WORK</span><ArrowUpRight size={17} /></div>
          <div className="art-center">
            {project.visual !== 'bankers' && <div className="art-icon"><Icon size={28} strokeWidth={1.5} /></div>}
            {project.visual === 'dashboard' && <DashboardPreview />}
            {project.visual === 'solar' && <SolarPreview />}
            {project.visual === 'bankers' && <img className="bankers-preview" src="/assets/bankers-algorithm-dashboard.png" alt="Banker's Algorithm Simulator dashboard showing available resources, safe state, and safe sequence" />}
            {project.visual === 'jersey' && <JerseyPreview />}
            {project.visual === 'mobile' && <MobilePreview />}
            {project.visual === 'support' && <SupportPreview />}
            {project.visual === 'code' && <CodePreview />}
          </div>
          <div className="art-caption">{project.category.toUpperCase()}</div>
        </div>
        <div className="project-card-body">
          <div className="project-title-row">
            <div>
              <p className="eyebrow">{project.subtitle}</p>
              <h3>{project.title}</h3>
            </div>
            <span className="project-arrow"><ChevronRight size={18} /></span>
          </div>
          <span className="project-context">{project.context}</span>
          <p className="project-description">{project.description}</p>
          <div className="tag-list">{(project.showAllTechnologies ? project.technologies : project.technologies.slice(0, 4)).map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
        </div>
      </button>
      {(project.liveUrl || project.repositoryUrl) && <div className="project-card-actions">
        {project.liveUrl && <a className="button button-primary project-link-button" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo for ${project.title} (opens in a new tab)`}>Live Demo <ArrowUpRight size={15}/></a>}
        {project.repositoryUrl && <a className="button button-secondary project-link-button" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`View source code for ${project.title} on GitHub (opens in a new tab)`}><Github size={15}/> View Source Code</a>}
      </div>}
    </motion.article>
  )
})

function DashboardPreview() {
  return <div className="mini-dashboard"><div className="mini-sidebar"/><div className="mini-main"><div className="mini-heading"/><div className="mini-stats"><i/><i/><i/></div><div className="mini-chart"><b/><b/><b/><b/><b/><b/><b/></div><div className="mini-rows"><i/><i/><i/></div></div></div>
}
function SolarPreview() {
  return <div className="solar-chart"><div className="solar-grid"/><svg viewBox="0 0 250 100" role="img" aria-label="Abstract time-series chart"><path d="M5 78 C28 75 27 60 50 63 S77 37 99 49 S126 22 150 38 S180 30 198 18 S224 26 245 7"/><path className="solar-line-two" d="M5 87 C30 83 36 75 53 77 S82 65 99 70 S125 53 148 61 S176 46 197 50 S227 39 245 33"/></svg></div>
}
function JerseyPreview() {
  return <div className="jersey-shape"><div className="jersey-neck"/><span>AA</span><i/></div>
}
function MobilePreview() {
  return <div className="phone-preview"><div className="phone-speaker"/><div className="phone-avatar"/><div className="phone-lines"><i/><i/><i/></div><div className="phone-button"/></div>
}
function SupportPreview() {
  return <div className="chat-preview"><div className="chat-bubble left"/><div className="chat-bubble right"/><div className="chat-bubble left short"/><div className="chat-input"/></div>
}
function CodePreview() {
  return <div className="code-preview"><span><i/> const project = {'{'}</span><span>  build: <b>'useful'</b>,</span><span>  learn: <b>true</b>,</span><span>{'}'}</span></div>
}
