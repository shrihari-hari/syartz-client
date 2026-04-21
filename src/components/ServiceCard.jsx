import { MessageCircle } from 'lucide-react'
import { WA_LINK } from '../utils/api'
import './ServiceCard.css'

export default function ServiceCard({ service }) {
  const { name, emoji, description, sizes, shapes, includes, bestFor, startingPrice } = service

  return (
    <div className="service-card">
      <div className="service-card-header">
        <span className="service-emoji">{emoji}</span>
        <h3>{name}</h3>
      </div>

      <p className="service-desc">{description}</p>

      <div className="service-details">
        {sizes?.length > 0 && (
          <div className="service-detail-row">
            <span className="detail-label">Sizes</span>
            <span className="detail-value">{sizes.join(' · ')}</span>
          </div>
        )}
        {shapes?.length > 0 && (
          <div className="service-detail-row">
            <span className="detail-label">Shapes</span>
            <span className="detail-value">{shapes.join(' · ')}</span>
          </div>
        )}
        {includes && (
          <div className="service-detail-row">
            <span className="detail-label">Includes</span>
            <span className="detail-value">{includes}</span>
          </div>
        )}
        {bestFor && (
          <div className="service-detail-row">
            <span className="detail-label">Best For</span>
            <span className="detail-value">{bestFor}</span>
          </div>
        )}
      </div>

      <div className="service-card-footer">
        <div className="service-price">
          <span className="price-label">Starting from</span>
          <span className="price-value">₹{startingPrice?.toLocaleString('en-IN')}</span>
        </div>
        <a
          href={WA_LINK(name)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
          style={{ fontSize: '11px', padding: '11px 20px' }}
        >
          <MessageCircle size={14} /> Order Now
        </a>
      </div>
    </div>
  )
}
