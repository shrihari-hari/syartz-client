import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import {
  LayoutDashboard, Image, Star, BarChart2,
  LogOut, Plus, Trash2, CheckSquare, Square,
  Flame, AlertCircle, X
} from 'lucide-react'
import { api } from '../utils/api'
import { useFetch } from '../hooks/useFetch'
import './AdminDashboard.css'

const TABS = [
  { id: 'artworks', label: 'Artworks', icon: <Image size={16} /> },
  { id: 'reviews', label: 'Reviews', icon: <Star size={16} /> },
  { id: 'stats', label: 'Stats', icon: <BarChart2 size={16} /> },
]

export default function AdminDashboard() {
  const [tab, setTab] = useState('artworks')
  const navigate = useNavigate()

  function logout() {
    localStorage.removeItem('admin_token')
    navigate('/admin/login')
  }

  return (
    <div className="admin-page page-enter">
      <Helmet><title>Admin Dashboard – Shubham Yannam Art</title></Helmet>

      <div className="admin-sidebar">
        <div className="admin-logo">
          <Flame size={16} strokeWidth={1.5} />
          <span>S.Y<em>artz</em> Admin</span>
        </div>
        <nav className="admin-nav">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`admin-nav-btn ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </nav>
        <button className="admin-logout" onClick={logout}>
          <LogOut size={15} /> Logout
        </button>
      </div>

      <div className="admin-main">
        <div className="admin-topbar">
          <h2 className="admin-section-title">
            {TABS.find(t => t.id === tab)?.icon}
            {TABS.find(t => t.id === tab)?.label}
          </h2>
        </div>
        <div className="admin-content">
          {tab === 'artworks' && <ArtworksTab />}
          {tab === 'reviews' && <ReviewsTab />}
          {tab === 'stats' && <StatsTab />}
        </div>
      </div>
    </div>
  )
}

/* ── ARTWORKS TAB ── */
function ArtworksTab() {
  const { data: artworks, loading, setData } = useFetch('/artworks')
  const [form, setForm] = useState({ title: '', category: 'couple', artType: 'wood-burning', imageUrl: '' })
  const [adding, setAdding] = useState(false)
  const [msg, setMsg] = useState('')

  async function addArtwork() {
    try {
      const created = await api.post('/artworks', form)
      setData(prev => [created, ...(prev || [])])
      setForm({ title: '', category: 'couple', artType: 'wood-burning', imageUrl: '' })
      setAdding(false)
      setMsg('Artwork added!')
      setTimeout(() => setMsg(''), 3000)
    } catch (e) { setMsg('Error: ' + e.message) }
  }

  async function toggleFeatured(id) {
    try {
      const updated = await api.patch(`/artworks/${id}/featured`)
      setData(prev => prev.map(a => a._id === id ? updated : a))
    } catch {}
  }

  async function deleteArtwork(id) {
    if (!confirm('Delete this artwork?')) return
    try {
      await api.delete(`/artworks/${id}`)
      setData(prev => prev.filter(a => a._id !== id))
    } catch {}
  }

  return (
    <div className="tab-content">
      {msg && <div className="admin-msg">{msg}</div>}

      <div className="tab-actions">
        <button className="admin-btn-primary" onClick={() => setAdding(v => !v)}>
          <Plus size={15} /> Add Artwork
        </button>
      </div>

      {adding && (
        <div className="admin-form-card">
          <h4>Add New Artwork</h4>
          <div className="admin-form-grid">
            <div className="field-group">
              <label>Title</label>
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="e.g. ViRosh Wedding Portrait" />
            </div>
            <div className="field-group">
              <label>Category</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                <option value="couple">Couple</option>
                <option value="family">Family</option>
                <option value="single">Single</option>
              </select>
            </div>
            <div className="field-group">
              <label>Art Type</label>
              <select value={form.artType} onChange={e => setForm(f => ({ ...f, artType: e.target.value }))}>
                <option value="wood-burning">Wood Burning</option>
                <option value="thread-art">Thread Art</option>
                <option value="blood-painting">Blood Painting</option>
                <option value="pencil-sketch">Pencil Sketch</option>
              </select>
            </div>
            <div className="field-group" style={{ gridColumn: '1 / -1' }}>
              <label>Image URL</label>
              <input value={form.imageUrl} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} placeholder="https://..." />
            </div>
          </div>
          <div className="admin-form-actions">
            <button className="admin-btn-primary" onClick={addArtwork}>Save Artwork</button>
            <button className="admin-btn-ghost" onClick={() => setAdding(false)}>Cancel</button>
          </div>
        </div>
      )}

      {loading ? <div className="admin-loading">Loading…</div> : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Type</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {(artworks || []).map(art => (
              <tr key={art._id}>
                <td>
                  <div className="table-title">
                    {art.imageUrl && <img src={art.imageUrl} alt="" className="table-thumb" />}
                    {art.title}
                  </div>
                </td>
                <td><span className="badge">{art.category}</span></td>
                <td><span className="badge badge-dim">{art.artType}</span></td>
                <td>
                  <button className="icon-btn" onClick={() => toggleFeatured(art._id)} title="Toggle Featured">
                    {art.featured
                      ? <CheckSquare size={16} style={{ color: 'var(--primary)' }} />
                      : <Square size={16} style={{ color: 'var(--text-3)' }} />}
                  </button>
                </td>
                <td>
                  <button className="icon-btn danger" onClick={() => deleteArtwork(art._id)}>
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

/* ── REVIEWS TAB ── */
function ReviewsTab() {
  const { data, loading, setData } = useFetch('/reviews')
  const reviews = data?.reviews || []
  const [form, setForm] = useState({ name: '', message: '', rating: 5, artType: '' })
  const [adding, setAdding] = useState(false)
  const [msg, setMsg] = useState('')

  async function addReview() {
    try {
      const created = await api.post('/reviews', form)
      setData(prev => ({ ...prev, reviews: [created, ...(prev?.reviews || [])] }))
      setForm({ name: '', message: '', rating: 5, artType: '' })
      setAdding(false)
      setMsg('Review added!')
      setTimeout(() => setMsg(''), 3000)
    } catch (e) { setMsg('Error: ' + e.message) }
  }

  async function toggleTop(id) {
    try {
      const updated = await api.patch(`/reviews/${id}/top`)
      setData(prev => ({ ...prev, reviews: prev.reviews.map(r => r._id === id ? updated : r) }))
    } catch {}
  }

  async function deleteReview(id) {
    if (!confirm('Delete this review?')) return
    try {
      await api.delete(`/reviews/${id}`)
      setData(prev => ({ ...prev, reviews: prev.reviews.filter(r => r._id !== id) }))
    } catch {}
  }

  return (
    <div className="tab-content">
      {msg && <div className="admin-msg">{msg}</div>}

      <div className="tab-actions">
        <button className="admin-btn-primary" onClick={() => setAdding(v => !v)}>
          <Plus size={15} /> Add Review
        </button>
      </div>

      {adding && (
        <div className="admin-form-card">
          <h4>Add New Review</h4>
          <div className="admin-form-grid">
            <div className="field-group">
              <label>Customer Name</label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Name" />
            </div>
            <div className="field-group">
              <label>Rating</label>
              <select value={form.rating} onChange={e => setForm(f => ({ ...f, rating: Number(e.target.value) }))}>
                {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} ★</option>)}
              </select>
            </div>
            <div className="field-group">
              <label>Art Type (optional)</label>
              <input value={form.artType} onChange={e => setForm(f => ({ ...f, artType: e.target.value }))} placeholder="e.g. Wood Burning Art" />
            </div>
            <div className="field-group" style={{ gridColumn: '1 / -1' }}>
              <label>Message</label>
              <textarea
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Customer's review message…"
                rows={3}
              />
            </div>
          </div>
          <div className="admin-form-actions">
            <button className="admin-btn-primary" onClick={addReview}>Save Review</button>
            <button className="admin-btn-ghost" onClick={() => setAdding(false)}>Cancel</button>
          </div>
        </div>
      )}

      {loading ? <div className="admin-loading">Loading…</div> : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Message</th>
              <th>Rating</th>
              <th>Top</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map(r => (
              <tr key={r._id}>
                <td><strong style={{ color: 'var(--text)' }}>{r.name}</strong></td>
                <td><span className="table-excerpt">"{r.message.slice(0, 60)}{r.message.length > 60 ? '…' : ''}"</span></td>
                <td><span style={{ color: 'var(--primary)' }}>{'★'.repeat(r.rating)}</span></td>
                <td>
                  <button className="icon-btn" onClick={() => toggleTop(r._id)}>
                    {r.top
                      ? <CheckSquare size={16} style={{ color: 'var(--primary)' }} />
                      : <Square size={16} style={{ color: 'var(--text-3)' }} />}
                  </button>
                </td>
                <td>
                  <button className="icon-btn danger" onClick={() => deleteReview(r._id)}>
                    <Trash2 size={15} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

/* ── STATS TAB ── */
function StatsTab() {
  const { data: stats, loading, setData } = useFetch('/stats')
  const [form, setForm] = useState(null)
  const [msg, setMsg] = useState('')

  function startEdit() {
    setForm({ ...stats })
  }

  async function saveStats() {
    try {
      const updated = await api.put('/stats', form)
      setData(updated)
      setForm(null)
      setMsg('Stats updated!')
      setTimeout(() => setMsg(''), 3000)
    } catch (e) { setMsg('Error: ' + e.message) }
  }

  if (loading) return <div className="admin-loading">Loading…</div>

  const current = form || stats || {}

  return (
    <div className="tab-content">
      {msg && <div className="admin-msg">{msg}</div>}

      <div className="stats-grid">
        {[
          { key: 'totalOrders', label: 'Total Orders', suffix: '+' },
          { key: 'happyCustomers', label: 'Happy Customers', suffix: '+' },
          { key: 'rating', label: 'Average Rating', suffix: '/5' },
          { key: 'yearsActive', label: 'Years Active', suffix: '' },
        ].map(({ key, label, suffix }) => (
          <div key={key} className="stat-edit-card">
            <label>{label}</label>
            {form ? (
              <input
                type="number"
                step={key === 'rating' ? '0.1' : '1'}
                value={form[key] ?? ''}
                onChange={e => setForm(f => ({ ...f, [key]: Number(e.target.value) }))}
              />
            ) : (
              <span className="stat-display">{current[key]}{suffix}</span>
            )}
          </div>
        ))}
      </div>

      <div className="admin-form-actions" style={{ marginTop: '24px' }}>
        {form ? (
          <>
            <button className="admin-btn-primary" onClick={saveStats}>Save Changes</button>
            <button className="admin-btn-ghost" onClick={() => setForm(null)}>Cancel</button>
          </>
        ) : (
          <button className="admin-btn-primary" onClick={startEdit}>Edit Stats</button>
        )}
      </div>
    </div>
  )
}
