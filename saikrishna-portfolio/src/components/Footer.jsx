import React from 'react'

const Footer = () => {
  const navLinks = ['Home', 'About', 'Skills', 'Experience', 'Projects', 'Contact']
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <a href="#home" className="footer-logo">
            &lt;<span>A.SAIKRISHNA</span>/&gt;
          </a>
          <ul className="footer-links">
            {navLinks.map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`}>{link}</a>
              </li>
            ))}
          </ul>
          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/ama-saimanikrishna-4590513ba"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
              id="footer-linkedin"
              aria-label="LinkedIn"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social"
              id="footer-github"
              aria-label="GitHub"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
            <a
              href="https://mail.google.com/mail/u/0/#inbox"
              className="footer-social"
              id="footer-email"
              aria-label="Email"
            >
              <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
              </svg>
            </a>
            <a href="https://wa.me/917730876262"
               className="footer-social"
               id="footer-whatsapp"
               aria-label="WhatsApp"
               target="_blank"
               rel="noopener noreferrer"
            >
  <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.01 0C5.38 0 .01 5.37 0 12c0 2.11.55 4.17 1.6 6L0 24l6.17-1.62A11.95 11.95 0 0 0 12.01 24C18.64 24 24 18.63 24 12c0-3.2-1.25-6.21-3.48-8.52zM12.01 22c-1.83 0-3.63-.5-5.2-1.44l-.37-.22-3.66.96.98-3.57-.24-.37A9.94 9.94 0 0 1 2.01 12c0-5.52 4.49-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.5-7.5c-.3-.15-1.76-.87-2.03-.97-.27-.1-.46-.15-.66.15s-.76.97-.93 1.17c-.17.2-.34.22-.64.07-.3-.15-1.28-.47-2.44-1.49-.9-.8-1.51-1.79-1.68-2.09-.17-.3-.02-.46.13-.61.14-.14.3-.34.45-.51.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.07-.15-.66-1.59-.91-2.18-.24-.58-.48-.5-.66-.51-.17-.01-.37-.01-.57-.01s-.52.07-.8.37c-.27.3-1.05 1.02-1.05 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.11 3.22 5.11 4.52.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.28.17-1.41-.08-.13-.27-.2-.57-.35z"/>
  </svg>
</a>
          </div>
        </div>
        <div className="footer-divider" />
        <div className="footer-bottom">
         <p className="footer-copy">
  © {currentYear}{' '}
  <a href="#home">
    <span className="footer-text">Designed & Built with </span>
    <span className="footer-heart"> ♥ </span>
    <span className="footer-text">by </span>
    <span className="footer-text1"> Ama Saimanikrishna</span>
  </a>. All rights reserved.
</p>
         
          <a href="#home" className="back-to-top" id="footer-back-to-top">
            <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M18 15l-6-6-6 6"/>
            </svg>
            Back to Top
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
