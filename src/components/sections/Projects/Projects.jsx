import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-commerce Website',
      description: 'Southern Exposure\'s ecommerce website, built with Haskell and Elm.',
      technologies: ['Haskell', 'Elm', 'Servant', 'Bootstrap4', 'Website', 'Ecommerce', 'Online Store'],
      image: '/Screenshot_26.png',
      github: '#',
      demo: 'https://www.southernexposure.com/'
    },
    {
      id: 2,
      title: 'Enterprise Web Application',
      description: 'A production-ready full-stack web application template optimized for AI-assisted development. Built with Next.js, Tailwind CSS, Clerk Auth, Supabase, and Drizzle ORM, it provides enterprise-grade architecture, type-safe database operations, and modern UI components.',
      technologies: ['TypeScript', 'JavaScript', 'CSS'],
      image: '/Screenshot_27.png',
      github: '#',
      demo: 'https://materializelabs.com/'
    },
    {
      id: 3,
      title: 'CMS & Content Management System',
      description: 'WordPress-like CMS for Next.js websites',
      technologies: ['React', 'Node.js', 'JavaScript', 'Blog', 'GraphQL', 'CMS', 'Ecommerce', 'TypeScript', 'Apollo', 'SSR', 'Next.js', 'Material-UI', 'Headless', 'Storefront', 'Free', 'Shopping', 'Cart'],
      image: '/Screenshot_28.png',
      github: '#',
      demo: 'https://cromwellcms.com/'
    },
    {
      id: 4,
      title: 'Brand Identity & Design System',
      description: 'WordCamp Bordeaux 2019 brand identity & files',
      technologies: ['HTML', 'CSS'],
      image: '/Screenshot_29.png',
      github: '#',
      demo: 'https://bordeaux.wordcamp.org/2019/'
    },
    {
      id: 5,
      title: 'Unity Game',
      description: 'A Cosmic twist on a classic Suika Game',
      technologies: ['Unity','C#'],
      image: '/Screenshot_30.png',
      github: '#',
      demo: 'https://egunan.itch.io/sputnika-game'
    },
    {
      id: 6,
      title: 'Content Strategy & SEO Optimization',
      description: 'Build an SEO-optimized personal blog website using Next.js, Tailwind CSS, and Contentlayer.',
      technologies: ['Blog', 'Markdown', 'Next.js', 'Web Development', 'Website Template', 'Tailwind CSS', 'Next.js Template', 'Next.js Starter', 'Next.js Blog', 'Contentlayer', 'Next.js Starter Blog', 'Contentlayer Next.js', 'Next.js 13'],
      image: '/Screenshot_31.png',
      github: '#',
      demo: 'https://create-blog-with-nextjs.vercel.app/'
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label="Demo"
                  >
                    <FaExternalLinkAlt />
                  </a>
                </div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

