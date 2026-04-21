import { Helmet } from 'react-helmet-async'
import { useFetch } from '../hooks/useFetch'
import ServiceCard from '../components/ServiceCard'
import './Services.css'

const FALLBACK_SERVICES = [
  { _id: '1', name: 'Wood Burning Art', slug: 'wood-burning', emoji: '🔥', description: 'Handmade portrait burned onto natural wood using a pyrography machine. Rich, rustic, long-lasting finish with deep tonal contrast.', sizes: ['A4', 'A3', 'A2', '8×8 inch', '10×10 inch', '12×12 inch'], shapes: ['Circle', 'Rectangle'], includes: 'Frame + Stand', bestFor: 'Couples & Single Portraits', startingPrice: 999 },
  { _id: '2', name: 'Thread Art', slug: 'thread-art', emoji: '🧵', description: 'Modern decorative nail & thread artwork on a wooden base. Large format, vibrant color, wall-ready display piece.', sizes: ['2×2 ft', '2.5×2.5 ft', '3×3 ft'], shapes: ['Circle', 'Square', 'Heart'], includes: 'No Frame (ready to hang)', bestFor: 'Couples & Single, Wall Décor', startingPrice: 1499 },
  { _id: '3', name: 'Blood Painting', slug: 'blood-painting', emoji: '❤️', description: 'Ultra-rare portrait painted using blood as the medium. Symbolizes deep emotion, sacrifice, and an unbreakable bond.', sizes: ['A4', 'A3', 'A2'], shapes: [], includes: 'Frame', bestFor: 'Deeply Personal Gifting', startingPrice: 1999 },
  { _id: '4', name: 'Pencil Sketch', slug: 'pencil-sketch', emoji: '✏️', description: 'Realistic graphite pencil sketch with fine shading and true-to-life detailing. Classic and timeless.', sizes: ['A4', 'A3', 'A2'], shapes: [], includes: 'Frame', bestFor: 'All — Couples, Family, Single', startingPrice: 599 },
]

export default function Services() {
  const { data, loading } = useFetch('/services')
  const services = (data?.length ? data : FALLBACK_SERVICES)

  return (
    <div className="services-page page-enter">
      <Helmet>
        <title>Art Services – Shubham Yannam Art</title>
        <meta name="description" content="Custom handmade artworks — wood burning, thread art, blood painting, pencil sketch. Starting from ₹599. Order via WhatsApp." />
      </Helmet>

      <div className="page-hero">
        <div className="container">
          <div className="section-label">What I Offer</div>
          <h1 className="page-title">Art Services</h1>
          <div className="gold-line" />
          <p className="page-sub">Every piece is 100% handmade from your photo — no print, no shortcut, no machine art.</p>
        </div>
      </div>

      <div className="container services-grid">
        {loading
          ? Array(4).fill(0).map((_, i) => <div key={i} className="service-skeleton" />)
          : services.map(s => <ServiceCard key={s._id} service={s} />)
        }
      </div>

      <div className="services-note container">
        <div className="note-box">
          <span>📌</span>
          <div>
            <strong>All artworks are 100% handmade</strong>
            <p>No printing, no digital shortcuts. Every stroke is crafted with patience, skill, and care from the photo you share.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
