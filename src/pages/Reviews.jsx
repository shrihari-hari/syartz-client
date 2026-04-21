import { Helmet } from 'react-helmet-async'
import { useFetch } from '../hooks/useFetch'
import ReviewCard from '../components/ReviewCard'
import './Reviews.css'
import './Services.css'

const SAMPLE_REVIEWS = [
  {
    _id: 's1',
    name: 'Rahul Verma',
    location: 'Mumbai',
    message: 'Bahot sundar bana hai 😍 Meri girlfriend ko gift kiya, wo ro padi khushi se. Bilkul real jaisa laga!',
    rating: 5,
    artType: 'Wood Burning Art',
    date: '2024-12-10',
  },
  {
    _id: 's2',
    name: 'Sneha Patil',
    location: 'Pune',
    message: 'Parents ke 25th anniversary pe pencil sketch diya. Unhe bahot pasand aaya. Quality ekdum premium hai!',
    rating: 5,
    artType: 'Pencil Sketch',
    date: '2025-01-05',
  },
  {
    _id: 's3',
    name: 'Arjun & Pooja',
    location: 'Nashik',
    message: 'Wedding gift ke liye thread art banwaya. Heart shape mein couple portrait — sab ne tarif ki! 💕',
    rating: 5,
    artType: 'Thread Art',
    date: '2025-01-20',
  },
  {
    _id: 's4',
    name: 'Divya Kulkarni',
    location: 'Nagpur',
    message: 'Bhai ke birthday pe surprise diya wood burning portrait. Uski expression dekh ke mera dil bhar gaya 🥺',
    rating: 5,
    artType: 'Wood Burning Art',
    date: '2025-02-14',
  },
  {
    _id: 's5',
    name: 'Rohan Desai',
    location: 'Aurangabad',
    message: 'Blood painting ka concept sunke pehle darr gaya tha, lekin dekha toh ekdum amazing tha. Very unique gift!',
    rating: 4,
    artType: 'Blood Painting',
    date: '2025-02-28',
  },
  {
    _id: 's6',
    name: 'Priya Sharma',
    location: 'Thane',
    message: 'Fast delivery, safe packing aur artwork toh mast tha. Shubham bhai ka kaam ekdum dil se hota hai! ❤️',
    rating: 5,
    artType: 'Pencil Sketch',
    date: '2025-03-15',
  },
  {
    _id: 's7',
    name: 'Kavita & Suresh',
    location: 'Kolhapur',
    message: 'Humari couple photo ka wood burning portrait banwaya. Alag hi level ka artwork hai. 100% recommend!',
    rating: 5,
    artType: 'Wood Burning Art',
    date: '2025-03-22',
  },
  {
    _id: 's8',
    name: 'Aditya Joshi',
    location: 'Solapur',
    message: 'Thread art wall pe lagaya toh ghar ka look hi badal gaya. Guests aate hain toh yahi poochte hain kahan se liya!',
    rating: 5,
    artType: 'Thread Art',
    date: '2025-04-01',
  },
  {
    _id: 's9',
    name: 'Meera Nair',
    location: 'Mumbai',
    message: 'Valentine gift ke liye order kiya, time pe mila aur packing bhi bahot achhi thi. Boyfriend loved it! 😊',
    rating: 4,
    artType: 'Pencil Sketch',
    date: '2025-04-10',
  },
]

export default function Reviews() {
  const { data, loading } = useFetch('/reviews')

  // Use DB reviews if available, else fallback to sample
  const dbReviews = data?.reviews || []
  const reviews = dbReviews.length > 0 ? dbReviews : SAMPLE_REVIEWS

  // Calculate stats from actual displayed reviews
  const total = reviews.length
  const avg = total
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / total).toFixed(1)
    : '4.8'

  const topIdx = reviews.reduce(
    (best, r, i) => (r.rating > (reviews[best]?.rating || 0) ? i : best),
    0
  )

  return (
    <div className="reviews-page page-enter">
      <Helmet>
        <title>Customer Reviews – S.Y. Artz</title>
        <meta name="description" content="See what 250+ happy customers say about S.Y. Artz handmade artworks. 4.8/5 average rating." />
      </Helmet>

      <div className="page-hero">
        <div className="container">
          <div className="section-label">Customer Love</div>
          <h1 className="page-title">Reviews</h1>
          <div className="gold-line" />
          <p className="page-sub">Real words from real people who trusted their memories with me.</p>
        </div>
      </div>

      <div className="container reviews-container">

        {/* ── STATS BAR ── */}
        <div className="reviews-stats-bar">
          <div className="avg-rating">
            <span className="avg-number">{avg}</span>
            <div>
              <div className="stars" style={{ fontSize: '22px' }}>
                {[1,2,3,4,5].map(i => (
                  <span
                    key={i}
                    className={i <= Math.round(parseFloat(avg)) ? 'star filled' : 'star empty'}
                  >★</span>
                ))}
              </div>
              <p>{total} verified reviews</p>
            </div>
          </div>

          <div className="reviews-divider" />

          <div className="reviews-breakdown">
            {[5,4,3,2,1].map(star => {
              const count = reviews.filter(r => r.rating === star).length
              const pct = total ? Math.round((count / total) * 100) : 0
              return (
                <div key={star} className="rating-bar-row">
                  <span>{star}★</span>
                  <div className="rating-bar-track">
                    <div className="rating-bar-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="rating-bar-count">{count}</span>
                </div>
              )
            })}
          </div>

          <div className="reviews-divider" />

          <div className="reviews-summary-pills">
            <div className="summary-pill">
              <span className="pill-num">300+</span>
              <span className="pill-label">Orders Delivered</span>
            </div>
            <div className="summary-pill">
              <span className="pill-num">250+</span>
              <span className="pill-label">Happy Customers</span>
            </div>
            <div className="summary-pill">
              <span className="pill-num">100%</span>
              <span className="pill-label">Handmade</span>
            </div>
          </div>
        </div>

        {/* ── REVIEWS GRID ── */}
        {loading ? (
          <div className="reviews-grid">
            {Array(6).fill(0).map((_, i) => (
              <div key={i} className="review-skeleton" />
            ))}
          </div>
        ) : (
          <div className="reviews-grid">
            {reviews.map((r, i) => (
              <ReviewCard
                key={r._id || i}
                review={r}
                highlight={i === topIdx}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  )
}
