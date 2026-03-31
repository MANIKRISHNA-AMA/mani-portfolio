import React from 'react'

const projects = [
  {
    num: '01',
    image: '/images/project_travel.png',
    title: 'ACT Travel Company',
    desc: 'A comprehensive travel booking and management platform with intelligent routing and dynamic pricing. Built to handle high-concurrency traffic with seamless user experiences.',
    tech: ['React.js', 'MySQL'],
    github: '#',
    demo: 'https://acttravelcompany.online',
  },
  {
    num: '02',
    image: '/images/project_hotel.png',
    title: 'Ganesh Rest House',
    desc: 'Modern hospitality management system featuring real-time room availability, automated billing, and an intuitive guest booking interface.',
    tech: ['React.js', 'Tailwind CSS'],
    github: '#',
    demo: 'https://ganeshresthouse.online',
  },
  {
    num: '03',
    image: '/images/project_exam.png',
    title: 'WZG AI Exam Platform',
    desc: 'An AI-driven online examination platform that utilizes machine learning for automated grading, proctoring, and personalized learning paths.',
    tech: ['React.js'],
    github: '#',
    demo: 'https://wzgaiexam.online',
  },
  {
  num: '04',
  image: '/images/wzg.png',
  title: 'Wealth Zone Group AI Mobile App',
  desc: 'Currently developing a cross-platform mobile application for Wealth Zone Group AI featuring modern UI, real-time data integration, user authentication, and scalable architecture for seamless mobile experiences.',
  tech: ['React Native', 'REST APIs', 'JavaScript'],
  github: '#',
  demo: '#',
},
]

const Projects = () => (
  <section className="projects" id="projects">
    <div className="container">
      <div className="projects-header fade-up">
        <p className="section-tag">What I've Built</p>
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle" style={{ margin: '0 auto' }}>
          A selection of real-world projects showcasing full-stack development — from design to live deployment.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((p, i) => (
          <div
            className={`glass-card project-item fade-up ${i % 2 !== 0 ? 'project-item--reverse' : ''}`}
            key={p.num}
            style={{ transitionDelay: `${i * 0.1}s` }}
          >
            {/* Image side */}
            <div className="project-item-image">
              <div className="project-item-image-wrapper">
                <img src={p.image} alt={p.title} />
                <div className="project-item-overlay">
                  <a
                    href={p.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-item-preview-btn"
                    id={`project-preview-${p.num}`}
                  >
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>
                    </svg>
                    Live Preview
                  </a>
                </div>
              </div>
            </div>

            {/* Content side */}
            <div className="project-item-content">
              <div className="project-number">PROJECT {p.num}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="project-tech">
                {p.tech.map((t) => (
                  <span className="project-tech-tag" key={t}>{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a
                  href={p.github}
                  className="project-link"
                  id={`project-github-${p.num}`}
                  aria-label="Source Code"
                >
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                  </svg>
                  Source Code
                </a>
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary project-live-btn"
                  id={`project-demo-${p.num}`}
                >
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>
                  </svg>
                  Live View
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Projects
