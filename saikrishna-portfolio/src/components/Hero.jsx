import React, { useState, useEffect, useRef } from 'react'

const roles = [
  'Frontend Developer',
  'React.js Developer',
  'Node.js Developer',
  'React Native Developer',
]

const STARS = Array.from({ length: 100 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  duration: `${2 + Math.random() * 4}s`,
  delay: `${Math.random() * 4}s`,
  size: Math.random() > 0.7 ? 3 : 2,
}))

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    const fullText = roles[roleIndex]
    const speed = isDeleting ? 50 : 80

    timeoutRef.current = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(fullText.slice(0, displayed.length + 1))
        if (displayed.length + 1 === fullText.length) {
          setTimeout(() => setIsDeleting(true), 2000)
        }
      } else {
        setDisplayed(fullText.slice(0, displayed.length - 1))
        if (displayed.length - 1 === 0) {
          setIsDeleting(false)
          setRoleIndex((prev) => (prev + 1) % roles.length)
        }
      }
    }, speed)

    return () => clearTimeout(timeoutRef.current)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section className="hero" id="home">
      {/* Star particles */}
      <div className="stars">
        {STARS.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              top: s.top,
              left: s.left,
              '--duration': s.duration,
              '--delay': s.delay,
              width: s.size,
              height: s.size,
            }}
          />
        ))}
      </div>
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="hero-container">
        {/* Left content */}
        <div className="hero-content">
          <p className="hero-greeting">Hi, I'm</p>
          <h1 className="hero-name">
            <span className="gradient-text">Ama</span>{' '}
            Saimanikrishna
          </h1>
          <div className="hero-role">
            <span>{displayed}</span>
            <span className="typing-cursor" />
          </div>
          <p className="hero-desc">
           I'm a passionate Frontend and React Native Developer focused on building scalable, high-performance web and mobile applications. I combine clean, maintainable code with modern UI design to create seamless digital experiences that deliver real value.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary" id="hero-view-work">
              ✦ View My Work
            </a>
            <a href="#contact" className="btn-outline" id="hero-contact">
              Let's Connect
            </a>
          </div>
          <div className="hero-socials" style={{ marginBottom: '30px' }}>
            <a
              href="https://www.linkedin.com/in/ama-saimanikrishna-4590513ba"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              id="hero-linkedin"
              aria-label="LinkedIn"
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-link"
              id="hero-github"
              aria-label="GitHub"
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://mail.google.com/mail/u/0/#inbox"
              className="hero-social-link"
              id="hero-email"
              aria-label="Email"
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
              </svg>
            </a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
  <span className="hero-stat-number">4.8+</span>
  <span className="hero-stat-label">Years Total Experience</span>
</div>
            <div className="hero-stat">
              <span className="hero-stat-number">5+</span>
              <span className="hero-stat-label">Projects Built</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">5+</span>
              <span className="hero-stat-label">Technologies</span>
            </div>
          </div>
        </div>

        {/* Right — image */}
        <div className="hero-image-wrapper">
          <div className="hero-image-ring hero-image-ring-1" />
          <div className="hero-image-ring hero-image-ring-2" />
          <div className="hero-image-glow" />
          <div className="hero-image-frame">
            <img src="/images/profile.png" alt="Ama Saimanikrishna" />
          </div>
          <div className="hero-badge">
            <div className="hero-badge-dot" />
            Available for work
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
