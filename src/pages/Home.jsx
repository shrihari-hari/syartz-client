import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { MessageCircle, Star, ArrowRight, Flame, Scissors, PenLine, Droplets, CheckCircle, Clock, Package, Shield, ChevronRight } from 'lucide-react'
import { useFetch } from '../hooks/useFetch'
import ReviewCard from '../components/ReviewCard'
import { WA_LINK } from '../utils/api'
import './Home.css'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(entries => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80)
        }
      })
    }, { threshold: 0.1 })
    els.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let current = 0
        const steps = 60
        const increment = target / steps
        const timer = setInterval(() => {
          current += increment
          if (current >= target) { setCount(target); clearInterval(timer) }
          else setCount(Math.floor(current))
        }, 1800 / steps)
      }
    }, { threshold: 0.3 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])
  return <span ref={ref}>{count}{suffix}</span>
}

const artTypes = [
  { icon: <Flame size={26} strokeWidth={1.5}/>, name: 'Wood Burning', desc: 'Hand-burned on natural wood. Rich, rustic, forever.', color: '#ff6b35', bg: '#fff3ee', emoji: '🔥' },
  { icon: <Scissors size={26} strokeWidth={1.5}/>, name: 'Thread Art', desc: 'Nail & thread wall art. Large, vibrant, stunning.', color: '#e8327c', bg: '#fff0f5', emoji: '🧵' },
  { icon: <Droplets size={26} strokeWidth={1.5}/>, name: 'Blood Painting', desc: 'Ultra-rare emotional portrait. One of a kind.', color: '#c62828', bg: '#fff5f5', emoji: '❤️' },
  { icon: <PenLine size={26} strokeWidth={1.5}/>, name: 'Pencil Sketch', desc: 'Photorealistic graphite. Timeless & classic.', color: '#5c3a1e', bg: '#f9f5f1', emoji: '✏️' },
]

const whyUs = [
  { icon: '🎨', title: '100% Handmade', desc: 'No print, no machine. Every stroke is crafted by hand.' },
  { icon: '📸', title: 'From Your Photos', desc: 'Send your photo — I transform it into timeless art.' },
  { icon: '⚡', title: 'Fast Delivery', desc: '5–10 days delivery with secure packaging pan-India.' },
  { icon: '💯', title: '300+ Happy Orders', desc: 'Trusted by 250+ customers with 4.5★ rating.' },
]

const DEMO_REVIEWS = [
  { _id: 'r1', name: 'Priya & Rahul', location: 'Mumbai', message: 'Bahot sundar bana hai 😍 Anniversary gift ke liye order kiya, ekdum real jaisa laga. Highly recommend!', rating: 5, artType: 'Wood Burning Art' },
  { _id: 'r2', name: 'Sneha Patil', location: 'Pune', message: 'Parents ke anniversary pe pencil sketch diya. Unhe bahot pasand aaya. Quality ekdum premium hai!', rating: 5, artType: 'Pencil Sketch' },
  { _id: 'r3', name: 'Arjun Sharma', location: 'Nashik', message: 'Thread art wall pe lagaya toh ghar ka look badal gaya. Guests aate hain toh yahi poochte hain!', rating: 5, artType: 'Thread Art' },
]

export default function Home() {
  useReveal()
  const { data: stats } = useFetch('/stats')
  const { data: reviewData } = useFetch('/reviews?top=true')
  const { data: artworks } = useFetch('/artworks?featured=true')
  const reviews = reviewData?.reviews?.slice(0, 3) || DEMO_REVIEWS

  const [heroText, setHeroText] = useState(0)
  const heroTexts = ['Memories', 'Emotions', 'Stories', 'Love']
  useEffect(() => {
    const t = setInterval(() => setHeroText(i => (i + 1) % heroTexts.length), 2500)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="home page-enter">
      <Helmet>
        <title>S.Y. Artz – Custom Handmade Artworks | Wood Burning, Thread Art</title>
      </Helmet>

      {/* HERO */}
      <section className="hero">
        <div className="hero-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
          <div className="shape shape-4" />
        </div>
        <div className="container hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot" />
              🎨 Limited Slots Available This Month
            </div>
            <h1 className="hero-title">
              Turning Your<br/>
              <span className="hero-word-swap">
                <span key={heroText} className="swap-word">{heroTexts[heroText]}</span>
              </span>
              <br/>Into Handmade Art
            </h1>
            <p className="hero-sub">
              100% handmade custom portraits from your photos. Wood burning, thread art, blood painting & pencil sketches — crafted with love, delivered to your door.
            </p>
            <div className="hero-trust">
              {['100% Handmade', 'No Machine', 'Pan-India Delivery', '4.5★ Rated'].map(t => (
                <span key={t} className="trust-pill">
                  <CheckCircle size={13}/> {t}
                </span>
              ))}
            </div>
            <div className="hero-actions">
              <a href={WA_LINK()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp hero-btn">
                <MessageCircle size={20}/> Order on WhatsApp
              </a>
              <Link to="/gallery" className="btn-outline">
                View Gallery <ArrowRight size={16}/>
              </Link>
            </div>
            <p className="hero-price">Starting from <strong>₹599</strong> · Free delivery above ₹1499</p>
          </div>
          <div className="hero-visual">
            <div className="hero-card-stack">
              <div className="art-preview-card card-back">
                <div className="art-preview-inner">
                  <span>🧵</span>
                  <p>Thread Art</p>
                </div>
              </div>
              <div className="art-preview-card card-front">
                <div className="art-preview-inner">
                  <span>🔥</span>
                  <p>Wood Burning</p>
                </div>
                <div className="card-badge">Most Popular</div>
              </div>
            </div>
            <div className="hero-stats-float">
              <div className="stat-float">
                <strong><AnimatedCounter target={stats?.totalOrders || 300} suffix="+"/></strong>
                <span>Orders</span>
              </div>
              <div className="stat-float-divider"/>
              <div className="stat-float">
                <strong>4.5★</strong>
                <span>Rating</span>
              </div>
              <div className="stat-float-divider"/>
              <div className="stat-float">
                <strong><AnimatedCounter target={stats?.happyCustomers || 250} suffix="+"/></strong>
                <span>Happy Customers</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ART TYPES */}
      <section className="section art-section">
        <div className="container">
          <div style={{textAlign:'center', marginBottom:'48px'}}>
            <div className="section-label" style={{margin:'0 auto 16px'}}>What I Create</div>
            <h2 className="section-title">Four Art Forms.<br/><em>Infinite Emotions.</em></h2>
          </div>
          <div className="art-grid">
            {artTypes.map((art, i) => (
              <Link to="/services" key={i} className="art-card reveal" style={{'--delay': `${i * 0.1}s`}}>
                <div className="art-icon" style={{background: art.bg, color: art.color}}>
                  {art.icon}
                </div>
                <div className="art-emoji">{art.emoji}</div>
                <h3>{art.name}</h3>
                <p>{art.desc}</p>
                <span className="art-link" style={{color: art.color}}>
                  Explore <ChevronRight size={14}/>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      {artworks?.length > 0 && (
        <section className="section gallery-preview-section">
          <div className="container">
            <div style={{textAlign:'center', marginBottom:'48px'}}>
              <div className="section-label" style={{margin:'0 auto 16px'}}>Featured Works</div>
              <h2 className="section-title">From My <em>Studio</em></h2>
            </div>
            <div className="home-gallery">
              {artworks.slice(0, 6).map((art, i) => (
                <div key={art._id} className={`home-gallery-item reveal gi-${i}`}>
                  <img src={art.imageUrl} alt={art.title} loading="lazy"/>
                  <div className="gallery-hover">
                    <span className="gh-title">{art.title}</span>
                    <span className="gh-cat">{art.category}</span>
                    <a href={WA_LINK(art.title)} target="_blank" rel="noopener noreferrer" className="gh-btn">
                      Order Similar
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div style={{textAlign:'center', marginTop:'40px'}}>
              <Link to="/gallery" className="btn-outline">Full Gallery <ArrowRight size={15}/></Link>
            </div>
          </div>
        </section>
      )}

      {/* WHY CHOOSE US */}
      <section className="section why-section">
        <div className="container">
          <div style={{textAlign:'center', marginBottom:'48px'}}>
            <div className="section-label" style={{margin:'0 auto 16px'}}>Why S.Y. Artz</div>
            <h2 className="section-title">Crafted with <em>Passion</em>,<br/>Delivered with <em>Love</em></h2>
          </div>
          <div className="why-grid">
            {whyUs.map((item, i) => (
              <div key={i} className="why-card reveal">
                <div className="why-emoji">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section how-band">
        <div className="container">
          <div style={{textAlign:'center', marginBottom:'48px'}}>
            <div className="section-label" style={{margin:'0 auto 16px'}}>Simple Process</div>
            <h2 className="section-title">3 Steps to Your <em>Dream Artwork</em></h2>
          </div>
          <div className="steps-row">
            {[
              { step:'01', icon:<MessageCircle size={28} strokeWidth={1.5}/>, title:'Send Your Photo', desc:'Share a clear photo on WhatsApp. Any occasion — couple, family, solo.' },
              { step:'02', icon:<Flame size={28} strokeWidth={1.5}/>, title:'I Craft It By Hand', desc:'I create your artwork with 100% handmade precision. Progress updates sent.' },
              { step:'03', icon:<Package size={28} strokeWidth={1.5}/>, title:'Delivered to Your Door', desc:'Safely packed, framed where applicable. Pan-India delivery.' },
            ].map((s, i) => (
              <div key={i} className="step-card reveal">
                <div className="step-num">{s.step}</div>
                <div className="step-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
          <div style={{textAlign:'center', marginTop:'40px'}}>
            <Link to="/how-it-works" className="btn-outline">Learn More <ArrowRight size={15}/></Link>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section reviews-section">
        <div className="container">
          <div style={{textAlign:'center', marginBottom:'48px'}}>
            <div className="section-label" style={{margin:'0 auto 16px'}}>Customer Stories</div>
            <h2 className="section-title">Memories They'll <em>Cherish Forever</em></h2>
          </div>
          <div className="home-reviews-grid">
            {reviews.map((r, i) => (
              <ReviewCard key={r._id || i} review={r} highlight={i === 0}/>
            ))}
          </div>
          <div style={{textAlign:'center', marginTop:'40px'}}>
            <Link to="/reviews" className="btn-outline">All Reviews <ArrowRight size={15}/></Link>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="container">
          <div className="cta-content">
            <div className="cta-emoji">🎁</div>
            <h2>Perfect Gift for Every Occasion</h2>
            <p>Birthdays · Anniversaries · Weddings · Valentine's · Mother's Day</p>
            <div className="cta-pricing">
              <span>Starting from</span>
              <strong>₹599</strong>
              <span>· Free delivery on orders above ₹1499</span>
            </div>
            <a href={WA_LINK()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp" style={{fontSize:'16px', padding:'17px 40px'}}>
              <MessageCircle size={20}/> Order on WhatsApp Now
            </a>
            <p className="cta-handles">
              📸 <a href="https://instagram.com/s.y_artz" target="_blank" rel="noopener noreferrer">@s.y_artz</a> · 6K+ Instagram · 20K+ YouTube
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
