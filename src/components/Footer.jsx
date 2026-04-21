import { Link } from 'react-router-dom'
import { Instagram, Youtube, MessageCircle, Flame } from 'lucide-react'
import { WA_LINK } from '../utils/api'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon"><Flame size={16} strokeWidth={2}/></div>
              <span>S.Y<em>artz</em></span>
            </div>
            <p className="footer-tagline">"Real Emotions. Handmade Forever."</p>
            <div className="footer-socials">
              <a href="https://instagram.com/s.y_artz" target="_blank" rel="noopener noreferrer"><Instagram size={16} strokeWidth={1.5}/></a>
              <a href="https://youtube.com/@s.y_artz" target="_blank" rel="noopener noreferrer"><Youtube size={16} strokeWidth={1.5}/></a>
              <a href={WA_LINK()} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} strokeWidth={1.5}/></a>
            </div>
          </div>
          <div className="footer-col">
            <h4>Pages</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/reviews">Reviews</Link></li>
              <li><Link to="/how-it-works">How It Works</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Art Services</h4>
            <ul>
              <li><Link to="/services">Wood Burning Art</Link></li>
              <li><Link to="/services">Thread Art</Link></li>
              <li><Link to="/services">Blood Painting</Link></li>
              <li><Link to="/services">Pencil Sketch</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Order Now</h4>
            <p style={{fontSize:'13px',marginBottom:'16px',color:'rgba(255,255,255,0.5)'}}>All orders via WhatsApp. Message us to get started.</p>
            <a href={WA_LINK()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{fontSize:'12px',padding:'11px 20px'}}>
              <MessageCircle size={14}/> Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Shubham Yannam Art. All rights reserved.</p>
          <p>Handcrafted with ❤️ in Maharashtra, India</p>
        </div>
      </div>
    </footer>
  )
}
