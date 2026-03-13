import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const products = [
  {
    id: 1,
    name: 'ProSuite Core',
    category: 'Starter',
    price: 29,
    badge: 'Popular',
    badgeColor: 'bg-orange-100 text-orange-700',
    description: 'Perfect for individuals and small teams getting started.',
    features: ['5 Projects', '10GB Storage', 'Basic Analytics', 'Email Support', 'API Access'],
    accent: 'from-orange-50 to-amber-50',
    border: 'border-orange-200',
    btn: 'bg-orange-700 hover:bg-orange-800',
    color: '#c2410c',
  },
  {
    id: 2,
    name: 'ProSuite Pro',
    category: 'Professional',
    price: 79,
    badge: 'Best Value',
    badgeColor: 'bg-gray-900 text-white',
    description: 'For growing teams that need more power and collaboration.',
    features: ['Unlimited Projects', '100GB Storage', 'Advanced Analytics', 'Priority Support', 'Custom Integrations', 'Team Collaboration'],
    accent: 'from-gray-900 to-gray-800',
    border: 'border-gray-800',
    btn: 'bg-gray-900 hover:bg-gray-700',
    dark: true,
    color: '#111827',
  },
  {
    id: 3,
    name: 'ProSuite Enterprise',
    category: 'Enterprise',
    price: 199,
    badge: 'Premium',
    badgeColor: 'bg-amber-100 text-amber-800',
    description: 'Full-scale solution for large organizations.',
    features: ['Everything in Pro', '1TB Storage', 'Custom Analytics', 'Dedicated Support', 'SLA Guarantee', 'SSO & Security', 'Custom Contracts'],
    accent: 'from-amber-50 to-orange-50',
    border: 'border-amber-200',
    btn: 'bg-amber-700 hover:bg-amber-800',
    color: '#b45309',
  },
]

const features = [
  { icon: '⚡', title: 'Lightning Fast', desc: 'Optimized performance with sub-100ms response times across all operations.' },
  { icon: '🔒', title: 'Enterprise Security', desc: 'SOC2 Type II certified with end-to-end encryption and SSO support.' },
  { icon: '📊', title: 'Deep Analytics', desc: 'Real-time dashboards with customizable reports and data exports.' },
  { icon: '🔗', title: '200+ Integrations', desc: 'Connect with your existing tools — Slack, Jira, Salesforce and more.' },
  { icon: '🌍', title: 'Global CDN', desc: 'Deployed across 30+ regions for low latency worldwide.' },
  { icon: '🛠️', title: 'Developer API', desc: 'RESTful API with SDKs for JavaScript, Python, Go, and Ruby.' },
]

const testimonials = [
  { name: 'Sarah Chen', role: 'CTO at Nexora', quote: 'ProSuite transformed our workflow. We shipped 3x faster within the first month.', avatar: 'SC' },
  { name: 'Marcus Reid', role: 'Head of Product, Lumio', quote: 'The analytics alone are worth every penny. Finally, clarity on what actually matters.', avatar: 'MR' },
  { name: 'Aisha Patel', role: 'Founder, Stackbloom', quote: 'Switched from 4 different tools to just ProSuite. My team has never been happier.', avatar: 'AP' },
]

export default function Product() {
  const [billing, setBilling] = useState('monthly')
  const [showVideo, setShowVideo] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const navigate = useNavigate()

  const handleGetStarted = (plan) => {
    setSelectedPlan(plan)
    setEmail('')
    setSubmitted(false)
  }

  const handleModalSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => {
        setSelectedPlan(null)
        navigate('/signup')
      }, 1500)
    }
  }

  const finalPrice = (price) => billing === 'yearly' ? Math.round(price * 0.8) : price

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Georgia', serif" }}>


      {showVideo && (
        <div onClick={() => setShowVideo(false)} style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 99999,
        }}>
          <div onClick={e => e.stopPropagation()} style={{ position: 'relative', display: 'inline-block' }}>
            <button onClick={() => setShowVideo(false)} style={{
              position: 'absolute', top: '-44px', right: 0,
              background: 'rgba(255,255,255,0.15)',
              border: '1px solid rgba(255,255,255,0.3)',
              color: '#fff', fontSize: '20px', cursor: 'pointer',
              width: '36px', height: '36px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              zIndex: 100000,
            }}>✕</button>
            <iframe
              width="850" height="478"
              src="https://www.youtube.com/embed/Cz52m0vRggk?autoplay=1"
              allowFullScreen
              style={{ borderRadius: '12px', display: 'block' }}
            />
          </div>
        </div>
      )}


      {selectedPlan && (
        <div onClick={() => setSelectedPlan(null)} style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.75)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 99999, padding: '20px',
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: '#fff', borderRadius: '20px',
            width: '100%', maxWidth: '460px',
            overflow: 'hidden',
            boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
          }}>
            {/* Header */}
            <div style={{ background: selectedPlan.color, padding: '24px 28px', position: 'relative' }}>
              <button onClick={() => setSelectedPlan(null)} style={{
                position: 'absolute', top: '16px', right: '16px',
                background: 'rgba(255,255,255,0.2)', border: 'none',
                color: '#fff', fontSize: '18px', width: '32px', height: '32px',
                borderRadius: '50%', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>✕</button>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '6px' }}>
                {selectedPlan.category}
              </p>
              <h2 style={{ color: '#fff', fontSize: '24px', fontWeight: 700, marginBottom: '6px' }}>
                🎉 {selectedPlan.name}
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '28px', fontWeight: 800 }}>
                ${finalPrice(selectedPlan.price)}
                <span style={{ fontSize: '14px', fontWeight: 400 }}>/mo</span>
                {billing === 'yearly' && (
                  <span style={{ fontSize: '12px', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '20px', marginLeft: '10px' }}>
                    20% OFF
                  </span>
                )}
              </p>
            </div>

      
            <div style={{ padding: '24px 28px' }}>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>
                What's included
              </p>
              <ul style={{ marginBottom: '24px' }}>
                {selectedPlan.features.map(feat => (
                  <li key={feat} style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    fontSize: '14px', color: '#374151', marginBottom: '8px',
                  }}>
                    <span style={{ color: selectedPlan.color, fontWeight: 700 }}>✓</span>
                    {feat}
                  </li>
                ))}
              </ul>

              {!submitted ? (
                <>
                  <p style={{ fontSize: '13px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>
                    Enter your email to start
                  </p>
                  <form onSubmit={handleModalSubmit}>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      required
                      style={{
                        width: '100%', padding: '12px 16px',
                        border: '2px solid #e5e7eb', borderRadius: '10px',
                        fontSize: '15px', outline: 'none',
                        marginBottom: '12px', boxSizing: 'border-box',
                        fontFamily: 'Georgia, serif',
                      }}
                      onFocus={e => e.target.style.borderColor = selectedPlan.color}
                      onBlur={e => e.target.style.borderColor = '#e5e7eb'}
                    />
                    <button type="submit" style={{
                      width: '100%', padding: '13px',
                      background: selectedPlan.color,
                      color: '#fff', border: 'none',
                      borderRadius: '10px', fontSize: '15px',
                      fontWeight: 700, cursor: 'pointer',
                      fontFamily: 'Georgia, serif',
                      marginBottom: '12px',
                    }}>
                      Start Free Trial →
                    </button>
                  </form>
                  <p style={{ textAlign: 'center', fontSize: '13px', color: '#9ca3af' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: selectedPlan.color, fontWeight: 600 }}
                      onClick={() => setSelectedPlan(null)}>
                      Login
                    </Link>
                  </p>
                  <p style={{ textAlign: 'center', fontSize: '12px', color: '#9ca3af', marginTop: '10px' }}>
                    🔒 No credit card required
                  </p>
                </>
              ) : (
                <div style={{ textAlign: 'center', padding: '20px 0' }}>
                  <div style={{ fontSize: '48px', marginBottom: '12px' }}>✅</div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', marginBottom: '6px' }}>You're in!</h3>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>Redirecting to signup...</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}


      <section className="relative px-6 py-24 overflow-hidden text-white bg-gray-950">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #f97316 0%, transparent 50%), radial-gradient(circle at 80% 20%, #fb923c 0%, transparent 40%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-block px-3 py-1 mb-4 font-mono text-sm tracking-widest text-orange-400 uppercase border border-orange-800 rounded-full">
            Trusted by 12,000+ teams
          </span>
          <h1 className="mb-6 text-5xl font-bold leading-tight md:text-6xl">
            Tools that scale <br />
            <span className="text-orange-400">with your ambition</span>
          </h1>
          <p className="max-w-2xl mx-auto mb-10 text-xl text-gray-400">
            One platform for project management, analytics, and team collaboration. Stop switching tabs. Start shipping.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/free-trial" className="px-8 py-3 font-medium text-white transition-all bg-orange-600 rounded-lg hover:bg-orange-700">
              Start Free Trial
            </Link>
            <button onClick={() => setShowVideo(true)} className="px-8 py-3 font-medium text-gray-300 transition-all border border-gray-600 rounded-lg hover:border-gray-400">
              Watch Demo ▶
            </button>
          </div>
        </div>
      </section>


      <section className="px-6 py-10 bg-orange-700">
        <div className="grid max-w-screen-xl grid-cols-2 gap-8 mx-auto text-center text-white md:grid-cols-4">
          {[['12K+', 'Active Teams'], ['99.9%', 'Uptime SLA'], ['200+', 'Integrations'], ['4.9★', 'Avg Rating']].map(([val, label]) => (
            <div key={label}>
              <div className="text-3xl font-bold">{val}</div>
              <div className="mt-1 text-sm text-orange-200">{label}</div>
            </div>
          ))}
        </div>
      </section>


      <section className="px-6 py-20 bg-gray-50">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">Everything you need</h2>
            <p className="text-lg text-gray-500">Built for modern teams. Designed for scale.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="p-6 transition-shadow bg-white border border-gray-100 shadow-sm rounded-xl hover:shadow-md">
                <div className="mb-3 text-3xl">{f.icon}</div>
                <h3 className="mb-1 text-lg font-semibold text-gray-900">{f.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="px-6 py-20 bg-white">
        <div className="max-w-screen-xl mx-auto">
          <div className="mb-10 text-center">
            <h2 className="mb-3 text-3xl font-bold text-gray-900 md:text-4xl">Simple, honest pricing</h2>
            <p className="mb-6 text-lg text-gray-500">No hidden fees. Cancel anytime.</p>
            <div className="inline-flex items-center gap-1 p-1 bg-gray-100 rounded-full">
              <button onClick={() => setBilling('monthly')}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${billing === 'monthly' ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}>
                Monthly
              </button>
              <button onClick={() => setBilling('yearly')}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${billing === 'yearly' ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}>
                Yearly <span className="font-semibold text-orange-600">−20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {products.map((p) => (
              <div key={p.id} className={`rounded-2xl border-2 ${p.border} overflow-hidden flex flex-col transition-transform hover:-translate-y-1`}>
                <div className={`bg-gradient-to-br ${p.accent} p-6 ${p.dark ? 'text-white' : 'text-gray-900'}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className={`text-xs uppercase tracking-widest font-mono mb-1 ${p.dark ? 'text-gray-400' : 'text-gray-500'}`}>{p.category}</p>
                      <h3 className="text-xl font-bold">{p.name}</h3>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${p.badgeColor}`}>{p.badge}</span>
                  </div>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold">${finalPrice(p.price)}</span>
                    <span className={`text-sm mb-1 ${p.dark ? 'text-gray-400' : 'text-gray-500'}`}>/mo</span>
                  </div>
                  <p className={`text-sm mt-2 ${p.dark ? 'text-gray-300' : 'text-gray-600'}`}>{p.description}</p>
                </div>
                <div className="flex-1 p-6 bg-white">
                  <ul className="space-y-3">
                    {p.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="font-bold text-orange-600">✓</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="px-6 pb-6 bg-white">
                  <button onClick={() => handleGetStarted(p)}
                    className={`w-full ${p.btn} text-white py-3 rounded-lg font-medium transition-all`}>
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="px-6 py-20 text-white bg-gray-950">
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">Loved by builders</h2>
            <p className="text-gray-400">Real teams. Real results.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="p-6 bg-gray-900 border border-gray-800 rounded-xl">
                <p className="mb-6 text-sm leading-relaxed text-gray-300">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 text-sm font-bold bg-orange-700 rounded-full">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20 text-center text-white bg-orange-700">
        <h2 className="mb-4 text-3xl font-bold md:text-4xl">Ready to get started?</h2>
        <p className="mb-8 text-lg text-orange-100">Join 12,000+ teams already using ProSuite.</p>
        <Link to="/free-trial" className="px-10 py-3 font-semibold text-orange-700 transition-all bg-white rounded-lg hover:bg-orange-50">
          Start Free — No Credit Card Needed
        </Link>
      </section>

    </div>
  )
}