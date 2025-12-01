import React from 'react'
import './footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer_links">
        <a href="#privacy" className="footer_link">Privacy policy</a>
        <a href="#terms" className="footer_link">Terms of use</a>
        <a href="#help" className="footer_link">Help center</a>
      </div>

      <div className="footer_social">
        <a href="https://instagram.com" className="footer_social-link">Instagram</a>
        <a href="https://twitter.com" className="footer_social-link">Twitter</a>
        <a href="https://facebook.com" className="footer_social-link">Facebook</a>
      </div>

      <p className="footer_copy">© 2025 MyCourse. All rights reserved.</p>
    </footer>
  )
}

export default Footer
