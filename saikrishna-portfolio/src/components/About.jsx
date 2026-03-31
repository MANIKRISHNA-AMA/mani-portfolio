import React from 'react'

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          {/* Left text */}
          <div className="fade-up">
            <p className="section-tag">Who I Am</p>
            <h2 className="section-title">
              Building digital{' '}
              <span className="gradient-text">experiences</span>{' '}
              with passion
            </h2>
            <div className="about-text">
              <p>
                Hi! I'm <strong>Ama Saimanikrishna</strong>, a Frontend Developer
                based in India. I specialize in creating{' '}
                <span className="about-highlight">end-to-end web applications</span>{' '}
                that are fast, scalable, and delightful to use.
              </p>
              <p>
                With a strong foundation in both front-end and back-end development,
                I enjoy translating complex problems into clean, intuitive solutions.
                I'm always exploring new technologies and methodologies to grow as
                an engineer.
              </p>
              <p>
                When I'm not coding, you'll find me reading tech blogs, contributing
                to open source, or experimenting with new UI concepts. I believe great
                software is built at the intersection of{' '}
                <span className="about-highlight">engineering excellence</span> and
                thoughtful design.
              </p>
            </div>
            <div className="about-info-grid">
              {[
                { label: 'Name', value: 'Ama Saimanikrishna' },
                { label: 'Location', value: 'Hyderabad, Telangana' },
    { label: 'Experience', value: '4+ Years Professional | 8+ Months IT' },
                { label: 'Availability', value: 'Open to Work' },
                { label: 'Education', value: 'B.Tech CSE' },
                { label: 'Languages', value: 'Telugu, English, Hindi ' },
              ].map((item) => (
                <div className="about-info-item" key={item.label}>
                  <div className="about-info-label">{item.label}</div>
                  <div className="about-info-value">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right cards */}
          <div className="about-cards fade-up">
            {[
              {
                icon: '⚡',
                title: 'Fast & Performant',
                desc: 'I craft optimized applications with clean code, lazy loading, and best-in-class performance techniques.',
              },
              {
                icon: '🎨',
                title: 'Design Sensibility',
                desc: 'Pixel-perfect UIs that are not only beautiful but also accessible, responsive, and user-friendly.',
              },
              {
                icon: '🔧',
                title: 'Frontend Developer',
                desc: 'I specialize in building modern, responsive, and user-friendly interfaces using React.js and related technologies.',
              },
              {
                icon: '🚀',
                title: 'Continuous Learner',
                desc: 'Always upskilling and staying current with evolving tech — because great engineers never stop growing.',
              },
            ].map((card) => (
              <div className="glass-card about-card" key={card.title}>
                <div className="about-card-icon">{card.icon}</div>
                <div>
                  <h3 className="about-card-title">{card.title}</h3>
                  <p className="about-card-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
