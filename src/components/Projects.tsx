'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import ProjectGallery from './ProjectGallery'
import { basePath, featuredProjects } from '../data'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const matching = featuredProjects.filter(
    (project) => filter === 'All' || project.categories.includes(filter),
  )

  return (
    <>
      <div className="filters" role="group" aria-label="Filter featured projects">
        {['All', 'Full-Stack', 'Frontend', 'Backend', 'Integration', 'Deployment'].map((category) => (
          <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>
            {category}
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">
        {matching.length} projects shown
      </span>
      <div className="project-grid">
        {matching.map((project) => (
          <article
            id={project.slug}
            className={
              'project-card' + ('group' in project && project.group === 'portfolio' ? ' portfolio-card' : '')
            }
            key={project.slug}
          >
            {'group' in project && <ProjectGallery group={project.group} />}
            <div className="project-copy">
              <div className="project-meta">
                <span>{project.category}</span>
                {project.status && <span className="status">{project.status}</span>}
              </div>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <div className="tags">
                {project.tech.map((tool) => (
                  <span key={tool}>{tool}</span>
                ))}
              </div>
              {project.repo && (
                <div className="project-links">
                  <a href={project.repo}>GitHub repository</a>
                  {project.demo && <a href={project.demo.href}>{project.demo.label}</a>}
                </div>
              )}
              <div className="project-bottom">
                <span>{project.role}</span>
                {'group' in project && (
                  <a
                    href={basePath + '/projects/' + project.slug + '/'}
                    aria-label={'View case study for ' + project.name}
                  >
                    View case study <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
