import React from 'react'

const experiences = [
  {
    icon: '🏥',
    role: 'Healthcare Operations Manager',
    company: 'Apollo Hospitals , Apex Hospitals',
    period: 'Jan 2020 – March 2023',
    type: 'Full-time',
    desc: 'Managed daily hospital operations, ensuring smooth patient care and administrative workflows. Oversaw scheduling, resource allocation, and quality assurance while maintaining compliance with healthcare regulations.',
    tags: ['Operations Management', 'Team Leadership', 'Quality Assurance', 'Process Improvement', 'Healthcare Administration'],
  },
 
 {
  icon: '💻',
  role: 'Frontend Developer (ReactJS & React Native)',
  company: 'Wealth Zone Group AI',
  period: 'April 2025 – Present',
  type: 'Full Time',
  desc: 'Completed intensive frontend development training focusing on ReactJS and React Native. Built responsive web and mobile applications, developed reusable components, integrated REST APIs, and implemented modern UI/UX designs.',
  tags: ['ReactJS', 'React Native', 'JavaScript', 'HTML/CSS', 'REST APIs', 'MySQL'],
},
]

const Experience = () => (
  <section className="experience" id="experience">
    <div className="container">
      <div className="experience-header fade-up">
        <p className="section-tag">My Journey</p>
        <h2 className="section-title">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <p className="section-subtitle">
          A timeline of roles where I've honed my craft and delivered real-world impact.
        </p>
      </div>

      <div className="experience-timeline">
        {experiences.map((exp, i) => (
          <div className="exp-item fade-up" key={exp.role} style={{ transitionDelay: `${i * 0.15}s` }}>
            <div className="exp-dot" />
            <div className="glass-card exp-card">
              <div className="exp-header">
                <div className="exp-company-wrapper">
                  <div className="exp-company-icon">{exp.icon}</div>
                  <div>
                    <div className="exp-role">{exp.role}</div>
                    <div className="exp-company">{exp.company}</div>
                  </div>
                </div>
                <div className="exp-meta">
                  <div className="exp-period">{exp.period}</div>
                  <div className="exp-type">{exp.type}</div>
                </div>
              </div>
              <p className="exp-desc">{exp.desc}</p>
              <div className="exp-tags">
                {exp.tags.map((tag) => (
                  <span className="exp-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Experience
