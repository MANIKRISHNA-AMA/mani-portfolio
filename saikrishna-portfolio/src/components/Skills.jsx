import React from 'react'

const skillsData = [
  {
    icon: '🌐',
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Redux', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    icon: '⚙️',
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    icon: '🗄️',
    title: 'Database & Cloud',
    skills: ['MySQL','Vercel'],
  },
]

const tools = [
  { icon: '🐙', name: 'Git' },
  { icon: '🔵', name: 'VS Code' },
  { icon: '🧪', name: 'Postman' },
  { icon: '📦', name: 'npm / yarn' },
  { icon: '🎨', name: 'Figma' },
  { icon: '☁️', name: 'GitHub' },
  { icon: '⚡', name: 'Vite' },
]

const Skills = () => (
  <section className="skills" id="skills">
    <div className="container">
      <div className="skills-header fade-up">
        <p className="section-tag">What I Know</p>
        <h2 className="section-title">
          My Technical <span className="gradient-text">Arsenal</span>
        </h2>
        <p className="section-subtitle">
A curated set of frontend skills and tools I use to build responsive, user-friendly interfaces from concept to deployment.        </p>
      </div>

      <div className="skills-categories">
        {skillsData.map((cat, i) => (
          <div className="glass-card skills-category fade-up" key={cat.title} style={{ transitionDelay: `${i * 0.1}s` }}>
            <div className="skills-category-header">
              <div className="skills-category-icon">{cat.icon}</div>
              <h3 className="skills-category-title">{cat.title}</h3>
            </div>
            <div className="skills-list">
              {cat.skills.map((skill) => (
                <span className="skill-tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card skills-tools fade-up" style={{ marginTop: '24px' }}>
        <div className="skills-category-header">
          <div className="skills-category-icon">🛠️</div>
          <h3 className="skills-category-title">Tools & Workflow</h3>
        </div>
        <div className="tools-grid">
          {tools.map((tool) => (
            <div className="tool-item" key={tool.name}>
              <span className="tool-icon">{tool.icon}</span>
              <span className="tool-name">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
)

export default Skills
