import { useState } from 'react'
import { Link } from 'react-router-dom'

const features = [
  { icon: '⚡', title: 'Instant Setup', desc: 'Go live in under 2 minutes. No config, no hassle.' },
  { icon: '🔒', title: 'Secure & Private', desc: 'Your data is encrypted and never shared.' },
  { icon: '📊', title: 'Live Analytics', desc: 'Watch your metrics update in real time.' },
  { icon: '🌍', title: 'Global CDN', desc: 'Blazing fast delivery from 30+ locations.' },
  { icon: '🛠️', title: 'Developer API', desc: 'Integrate with any stack in minutes.' },
  { icon: '🤝', title: 'Team Collaboration', desc: 'Invite unlimited members on free plan.' },
]

const testimonials = [
  { name: 'Ali Hassan', role: 'Startup Founder', quote: 'We launched in one day. Unbelievable.', avatar: 'AH' },
  { name: 'Zara Khan', role: 'Full Stack Dev', quote: 'The API is the cleanest I have ever used.', avatar: 'ZK' },
  { name: 'Omar Sheikh', role: 'Product Manager', quote: 'Our whole team switched within a week.', avatar: 'OS' },
]

export default function FreeTrial() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      fontFamily: "'Poppins', sans-serif",
      backgroundImage: 'url("https://i.postimg.cc/RFqSM2rc/bg.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      color: '#fff',
    }}>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.2.0/remixicon.min.css" />
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      
      <div style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.55)',
        zIndex: 0,
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>

       
        <section style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 20px',
          textAlign: 'center',
        }}>
    
          <div style={{
            display: 'inline-block',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '50px',
            padding: '6px 18px',
            fontSize: '12px',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: '28px',
            background: 'rgba(255,255,255,0.08)',
            backdropFilter: 'blur(10px)',
          }}>
            ✦ No Credit Card Required
          </div>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 6vw, 5rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '20px',
            textShadow: '0 4px 30px rgba(0,0,0,0.4)',
          }}>
            Start Building.<br />
            <span style={{ color: '#fbbf24' }}>For Free. Forever.</span>
          </h1>

          <p style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'rgba(255,255,255,0.75)',
            maxWidth: '560px',
            marginBottom: '48px',
            lineHeight: 1.7,
          }}>
            Join 12,000+ teams who launched without spending a single rupee.
            Full access. No hidden fees. Cancel anytime.
          </p>

  
          {!submitted ? (
            <form onSubmit={handleSubmit} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              width: '100%',
              maxWidth: '480px',
            }}>
              <div style={{
                width: '100%',
                background: 'rgba(255,255,255,0.1)',
                border: '2px solid rgba(255,255,255,0.2)',
                backdropFilter: 'blur(13px)',
                borderRadius: '50px',
                display: 'flex',
                overflow: 'hidden',
              }}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    padding: '16px 24px',
                    fontSize: '15px',
                    color: '#fff',
                    fontFamily: 'Poppins, sans-serif',
                  }}
                />
                <button type="submit" style={{
                  background: '#fbbf24',
                  color: '#0a0a0a',
                  border: 'none',
                  padding: '16px 28px',
                  fontWeight: 700,
                  fontSize: '15px',
                  cursor: 'pointer',
                  fontFamily: 'Poppins, sans-serif',
                  whiteSpace: 'nowrap',
                  borderRadius: '0 50px 50px 0',
                }}>
                  Get Started →
                </button>
              </div>
              <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
                🔒 No spam. Unsubscribe anytime.
              </p>
            </form>
          ) : (
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              border: '2px solid rgba(255,255,255,0.25)',
              backdropFilter: 'blur(13px)',
              borderRadius: '16px',
              padding: '28px 40px',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>🎉</div>
              <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '8px' }}>You're in!</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px' }}>
                Check your inbox at <strong>{email}</strong><br />We sent you a magic link.
              </p>
            </div>
          )}

     
          <p style={{ marginTop: '24px', fontSize: '14px', color: 'rgba(255,255,255,0.6)' }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#fbbf24', fontWeight: 600, textDecoration: 'underline' }}>
              Log in
            </Link>
          </p>
        </section>

       
        <section style={{ padding: '80px 20px', textAlign: 'center' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, marginBottom: '12px' }}>
              Everything included. Free.
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '50px', fontSize: '16px' }}>
              No feature gating. No upgrade walls. Just pure value.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}>
              {features.map(f => (
                <div key={f.title} style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(13px)',
                  borderRadius: '16px',
                  padding: '28px 24px',
                  textAlign: 'left',
                  transition: 'transform 0.2s, border-color 0.2s',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-6px)'
                    e.currentTarget.style.borderColor = 'rgba(251,191,36,0.5)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
                  }}
                >
                  <div style={{ fontSize: '32px', marginBottom: '14px' }}>{f.icon}</div>
                  <h3 style={{ fontWeight: 600, fontSize: '17px', marginBottom: '8px' }}>{f.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '14px', lineHeight: 1.6 }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

     
        <section style={{ padding: '60px 20px 80px', textAlign: 'center' }}>
          <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 700, marginBottom: '40px' }}>
              Loved by developers 💛
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
            }}>
              {testimonials.map(t => (
                <div key={t.name} style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(13px)',
                  borderRadius: '16px',
                  padding: '28px 24px',
                  textAlign: 'left',
                }}>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px', lineHeight: 1.7, marginBottom: '20px', fontStyle: 'italic' }}>
                    "{t.quote}"
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '50%',
                      background: '#fbbf24', color: '#0a0a0a',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: '13px', flexShrink: 0,
                    }}>
                      {t.avatar}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '14px' }}>{t.name}</p>
                      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}>{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>


        <section style={{
          padding: '80px 20px',
          textAlign: 'center',
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div style={{
            maxWidth: '600px',
            margin: '0 auto',
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(13px)',
            borderRadius: '24px',
            padding: '50px 40px',
          }}>
            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 700, marginBottom: '14px' }}>
              Ready to launch? 🚀
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', marginBottom: '32px', fontSize: '15px' }}>
              No credit card. No commitment. Just results.
            </p>
            <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/signup" style={{
                background: '#fbbf24',
                color: '#0a0a0a',
                padding: '14px 32px',
                borderRadius: '50px',
                fontWeight: 700,
                fontSize: '15px',
                textDecoration: 'none',
              }}>
                Start for Free →
              </Link>
              <Link to="/product" style={{
                border: '2px solid rgba(255,255,255,0.3)',
                color: '#fff',
                padding: '14px 32px',
                borderRadius: '50px',
                fontWeight: 600,
                fontSize: '15px',
                textDecoration: 'none',
                backdropFilter: 'blur(10px)',
              }}>
                See Pricing
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  )
}