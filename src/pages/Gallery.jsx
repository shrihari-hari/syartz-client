import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { useFetch } from '../hooks/useFetch'
import './Gallery.css'
import './Services.css'

const FILTERS = ['all', 'couple', 'family', 'single']

const PLACEHOLDER_ARTWORKS = Array(9).fill(0).map((_, i) => ({
  _id: `ph-${i}`,
  title: ['Wood Portrait', 'Thread Heart', 'Pencil Sketch', 'Blood Painting', 'Family Portrait', 'Couple Art', 'Single Portrait', 'Wood Circle', 'Thread Square'][i % 9],
  category: ['couple', 'family', 'single'][i % 3],
  artType: ['wood-burning', 'thread-art', 'pencil-sketch', 'blood-painting'][i % 4],
  imageUrl: '',
}))

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const { data: artworks, loading } = useFetch('/artworks')

  const list = (artworks?.length ? artworks : PLACEHOLDER_ARTWORKS)
    .filter(a => filter === 'all' || a.category === filter)

  return (
    <div className="gallery-page page-enter">
      <Helmet>
        <title>Gallery – Shubham Yannam Art</title>
        <meta name="description" content="Browse completed handmade artworks — couples, families, and individual portraits in wood burning, thread art, and more." />
      </Helmet>

      <div className="page-hero">
        <div className="container">
          <div className="section-label">Completed Works</div>
          <h1 className="page-title">Gallery</h1>
          <div className="gold-line" />
          <p className="page-sub">Every piece here was someone's memory — now preserved in handmade art forever.</p>
        </div>
      </div>

      <div className="container gallery-container">
        <div className="gallery-filters">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="gallery-grid">
            {Array(9).fill(0).map((_, i) => <div key={i} className="gallery-skeleton" />)}
          </div>
        ) : list.length === 0 ? (
          <div className="gallery-empty">
            <p>No artworks yet in this category.</p>
          </div>
        ) : (
          <div className="gallery-grid">
            {list.map((art, i) => (
              <div key={art._id} className="gallery-card">
                {art.imageUrl ? (
                  <img src={art.imageUrl} alt={art.title} loading="lazy" />
                ) : (
                  <div className="gallery-placeholder">
                    <span>{art.artType?.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join(' ')}</span>
                  </div>
                )}
                <div className="gallery-info">
                  <span className="gallery-title">{art.title}</span>
                  <span className="gallery-cat">{art.category}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
