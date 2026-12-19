import { AnimatePresence, motion } from 'framer-motion'
import { Check, ExternalLink, Github, X } from 'lucide-react'
import type { Project } from '../data/portfolio'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
          <motion.section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 22, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} transition={{ duration: 0.22 }}>
            <button className="modal-close icon-button" onClick={onClose} aria-label="Close project details"><X size={19} /></button>
            <p className="eyebrow">PROJECT {project.number} · {project.category.toUpperCase()}</p>
            <h2 id="modal-title">{project.title}</h2>
            <p className="modal-subtitle">{project.subtitle}</p>
            <span className="project-context modal-context">{project.context}</span>
            <p className="modal-description">{project.description}</p>
            <h3>What I worked on</h3>
            <ul className="detail-list">{project.details.map((detail) => <li key={detail}><Check size={16} /> <span>{detail}</span></li>)}</ul>
            <h3>Technology</h3>
            <div className="tag-list modal-tags">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
            {(project.liveUrl || project.repositoryUrl) ? <div className="modal-project-links">
              {project.liveUrl && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={15}/> Live Demo</a>}
              {project.repositoryUrl && <a className="button button-secondary" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer" aria-label={`View source code for ${project.title} on GitHub (opens in a new tab)`}><Github size={15}/> View Source Code</a>}
            </div> : <div className="modal-note"><ExternalLink size={16}/><span>No verified repository or live demo link is available for this project.</span></div>}
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
