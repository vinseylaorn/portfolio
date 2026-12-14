import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Nav } from '../../../components/Controls'
import ProjectGallery from '../../../components/ProjectGallery'
import { basePath, projects } from '../../../data'
import { absoluteUrl } from '../../../site'

type ProjectPageProps = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject({ params }: ProjectPageProps) {
  const { slug } = await params
  return projects.find((project) => project.slug === slug) ?? notFound()
}

export async function generateMetadata(props: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(props)
  const url = absoluteUrl('projects/' + project.slug + '/')
  const images = [absoluteUrl('images/' + project.group + '/' + project.group + '1.webp')]
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: 'article', title: project.name, description: project.summary, url, images },
    twitter: { card: 'summary_large_image', title: project.name, description: project.summary, images },
  }
}

export default async function CaseStudy(props: ProjectPageProps) {
  const project = await getProject(props)
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav caseStudy />
      <main id="main" className="wrap case-study">
        <a className="text-link" href={basePath + '/#projects'}>
          <ArrowLeft size={16} /> All projects
        </a>
        <div className="case-intro">
          <span className="mono-label">{project.category} / Case study</span>
          <h1>{project.name}</h1>
          <p className="lead">{project.summary}</p>
        </div>
        <dl className="case-facts">
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Technology stack</dt>
            <dd>{project.tech.join(' · ')}</dd>
          </div>
          {project.status && (
            <div>
              <dt>Status</dt>
              <dd className="status">{project.status}</dd>
            </div>
          )}
        </dl>
        <ProjectGallery group={project.group} fullWidth />
        <div className="case-details">
          <section>
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <h2>The solution</h2>
            <p>{project.solution}</p>
          </section>
          <section>
            <h2>My responsibilities</h2>
            <ul>
              {project.work.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>Key features</h2>
            <ul>
              {project.features.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2>System architecture</h2>
            <p>{project.architecture}</p>
          </section>
          <section>
            <h2>{project.group === 'portfolio' ? 'Content storage' : 'Database design'}</h2>
            <p>{project.data}</p>
          </section>
          {project.deployment && (
            <section>
              <h2>Deployment workflow</h2>
              <p>{project.deployment}</p>
            </section>
          )}
          <section>
            <h2>Engineering takeaway</h2>
            <p>{project.takeaway}</p>
          </section>
          {project.repo && (
            <section>
              <h2>Project links</h2>
              <div className="project-links">
                <a href={project.repo}>GitHub repository</a>
                {project.demo && <a href={project.demo.href}>{project.demo.label}</a>}
              </div>
            </section>
          )}
        </div>
        <a className="button secondary" href={basePath + '/#projects'}>
          <ArrowLeft /> Back to featured projects
        </a>
      </main>
    </>
  )
}
