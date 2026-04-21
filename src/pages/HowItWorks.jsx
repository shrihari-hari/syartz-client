import { Helmet } from 'react-helmet-async'
import { MessageCircle, Camera, Paintbrush, PackageCheck, ArrowRight } from 'lucide-react'
import { WA_LINK } from '../utils/api'
import './HowItWorks.css'
import './Services.css'

const steps = [
  {
    number: '01',
    icon: <Camera size={32} strokeWidth={1.5} />,
    title: 'Send Your Photo',
    desc: 'Share a clear, high-quality photo on WhatsApp. Couple, family, single — any occasion works. I will guide you if needed.',
    tips: ['Good lighting preferred', 'High resolution image', 'Front-facing or side profile works'],
  },
  {
    number: '02',
    icon: <Paintbrush size={32} strokeWidth={1.5} />,
    title: 'I Create Your Artwork',
    desc: 'Every detail — expressions, lighting, features — is carefully crafted by hand. No shortcuts, no printing. Pure handmade skill with patience.',
    tips: ['100% handmade process', 'Regular progress updates shared', 'Crafted with patience & care'],
  },
  {
    number: '03',
    icon: <PackageCheck size={32} strokeWidth={1.5} />,
    title: 'Delivered to Your Home',
    desc: 'Your framed artwork is securely packed and delivered right to your doorstep across India. Ready to display, gift, or cherish forever.',
    tips: ['Safe premium packaging', 'Pan-India delivery', 'Frame & stand included (where applicable)'],
  },
]

const faqs = [
  { q: 'How long does it take to complete an artwork?', a: 'Typically 5–10 working days depending on the complexity and size. I will confirm the exact timeline when you place your order on WhatsApp.' },
  { q: 'What photo should I send?', a: 'A clear, well-lit, high-resolution photo. Front-facing with good lighting works best. I will guide you on WhatsApp if needed.' },
  { q: 'Do you deliver outside Maharashtra?', a: 'Yes! I deliver pan-India. Delivery charges may vary by location and will be communicated upfront before confirming the order.' },
  { q: 'Can I request a specific size or format?', a: 'Absolutely. Each art type comes in multiple sizes. You can discuss your exact requirement when ordering on WhatsApp.' },
  { q: 'Is payment required in advance?', a: 'Yes, a token advance is required to confirm the order. Full payment is due before dispatch. All details are discussed on WhatsApp.' },
  { q: 'What if I am not satisfied with the result?', a: 'Customer satisfaction is my top priority. I share progress photos before final delivery and make adjustments if needed.' },
]

export default function HowItWorks() {
  return (
    <div className="how-page page-enter">
      <Helmet>
        <title>How It Works – S.Y. Artz</title>
        <meta name="description" content="Simple 3-step process — send your photo, I create your handmade artwork, delivered to your home. Order via WhatsApp." />
      </Helmet>

      <div className="page-hero">
        <div className="container">
          <div className="section-label">Simple Process</div>
          <h1 className="page-title">How It <em>Works</em></h1>
          <div className="gold-line" />
          <p className="page-sub">From your photo to a framed handmade artwork — in 3 simple steps.</p>
        </div>
      </div>

      {/* STEPS */}
      <div className="container how-steps">
        {steps.map((step, i) => (
          <div key={i} className="how-step">
            <div className="step-left">
              <div className="step-number">{step.number}</div>
              {i < steps.length - 1 && <div className="step-connector" />}
            </div>
            <div className="step-body">
              <div className="step-icon">{step.icon}</div>
              <div className="step-content">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                <ul className="step-tips">
                  {step.tips.map((tip, j) => (
                    <li key={j}>
                      <span className="tip-dot" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CTA BAND */}
      <div className="how-cta-band">
        <div className="container how-cta-inner">
          <div>
            <h2>Ready to get started?</h2>
            <p>Send your photo on WhatsApp and let's create something beautiful together.</p>
          </div>
          <a href={WA_LINK()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
            <MessageCircle size={17} /> Start on WhatsApp <ArrowRight size={15} />
          </a>
        </div>
      </div>

      {/* FAQ */}
      <div className="container how-faq">
        <div className="section-label">FAQ</div>
        <h2 className="section-title" style={{ marginBottom: '40px' }}>
          Common <em>Questions</em>
        </h2>
        <div className="faq-list">
          {faqs.map((item, i) => (
            <FAQItem key={i} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </div>
  )
}

function FAQItem({ q, a }) {
  return (
    <details className="faq-item">
      <summary className="faq-q">
        <span>{q}</span>
        <span className="faq-chevron">+</span>
      </summary>
      <p className="faq-a">{a}</p>
    </details>
  )
}
