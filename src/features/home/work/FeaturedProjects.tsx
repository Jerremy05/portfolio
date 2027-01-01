import { Link } from 'react-router'
import { ArrowUpRight } from '@phosphor-icons/react'
import { featuredGhlProjects, ghlProjectPath } from '@/content/ghl-projects'

/** Two complete systems lead the work section; the full gallery remains underneath. */
export function FeaturedProjects() {
  return (
    <ul className="featured-projects" aria-label="Featured projects">
      {featuredGhlProjects.map(({ project, image, description }) => (
        <li key={project.id} className="featured-projects__item">
          <Link
            to={ghlProjectPath(project.id)}
            state={{ from: 'featured' }}
            className="featured-projects__card"
          >
            <span className="featured-projects__image">
              {image ? <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /> : null}
            </span>
            <div className="featured-projects__body">
              <span className="featured-projects__industry">{project.industry} · Demo project</span>
              <h3 className="featured-projects__name">{project.name}</h3>
              <span className="featured-projects__subtitle">{project.subtitle}</span>
              <span className="featured-projects__description">{description}</span>
              <span className="featured-projects__stack">{project.tools.slice(0, 4).join(' · ')}</span>
              <span className="featured-projects__footer">
                <span className="featured-projects__action">View case study <ArrowUpRight size={16} weight="bold" aria-hidden /></span>
                <span className="featured-projects__count">{project.workflowCount} connected workflows</span>
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  )
}
