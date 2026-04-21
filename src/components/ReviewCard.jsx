import './ReviewCard.css'

function Stars({ rating }) {
  return (
    <div className="stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(i => (
        <span key={i} className={i <= rating ? 'star filled' : 'star empty'}>★</span>
      ))}
    </div>
  )
}

function Avatar({ name }) {
  const initials = name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  const colors = [
    '#ff6b35', '#e8327c', '#ffb830', '#00bfa5',
    '#7c4dff', '#0288d1', '#43a047', '#f4511e'
  ]
  const color = colors[name.charCodeAt(0) % colors.length]

  return (
    <div className="review-avatar" style={{ background: color }}>
      {initials}
    </div>
  )
}

export default function ReviewCard({ review, highlight }) {
  const { name, message, rating, artType, location, image, date } = review

  const dateStr = date
    ? new Date(date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : ''

  return (
    <div className={`review-card ${highlight ? 'highlight' : ''}`}>
      {highlight && <span className="review-badge">❤️ Most Loved</span>}

      {/* Top row — avatar + name + stars */}
      <div className="review-top">
        <div className="review-left">
          {image
            ? <img src={image} alt={name} className="review-img" />
            : <Avatar name={name} />
          }
          <div className="review-meta">
            <span className="review-name">{name}</span>
            {location && <span className="review-location">📍 {location}</span>}
          </div>
        </div>
        <Stars rating={rating} />
      </div>

      {/* Message */}
      <p className="review-message">"{message}"</p>

      {/* Footer */}
      <div className="review-footer">
        {artType && (
          <span className="review-art-type">🎨 {artType}</span>
        )}
        {dateStr && <span className="review-date">{dateStr}</span>}
      </div>
    </div>
  )
}
