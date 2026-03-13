import { useState } from 'react'

function Login() {
  const [showPassword, setShowPassword] = useState(false)

  const togglePassword = () => {
    setShowPassword(prev => !prev)
  }

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundImage: 'url("https://i.postimg.cc/RFqSM2rc/bg.jpg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      fontFamily: 'Poppins, sans-serif',
    }}>
  
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/remixicon/4.2.0/remixicon.min.css"
      />

      <div style={{
        width: '400px',
        background: 'transparent',
        border: '2px solid rgba(255,255,255,0.2)',
        backdropFilter: 'blur(13px)',
        borderRadius: '12px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        padding: '30px 35px',
        color: '#fff',
      }}>

        <h2 style={{ fontSize: '38px', fontWeight: 700, textAlign: 'center', color: '#fff', marginBottom: '10px' }}>
          Login
        </h2>

 
        <div style={{ position: 'relative', width: '100%', height: '55px', margin: '30px 0' }}>
          <input
            type="text"
            placeholder="Username"
            required
            style={{
              background: 'transparent',
              width: '100%',
              height: '100%',
              border: '2px solid rgba(255,255,255,0.2)',
              borderRadius: '30px',
              padding: '20px 45px 20px 20px',
              fontSize: '16px',
              color: '#fff',
              outline: 'none',
              fontFamily: 'Poppins, sans-serif',
            }}
          />
          <i className="ri-user-fill" style={{
            position: 'absolute', top: '50%', right: '18px',
            transform: 'translateY(-50%)', fontSize: '18px', color: '#fff',
          }} />
        </div>

     
        <div style={{ position: 'relative', width: '100%', height: '55px', margin: '30px 0' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            required
            autoComplete="new-password"
            style={{
              background: 'transparent',
              width: '100%',
              height: '100%',
              border: '2px solid rgba(255,255,255,0.2)',
              borderRadius: '30px',
              padding: '20px 45px 20px 20px',
              fontSize: '16px',
              color: '#fff',
              outline: 'none',
              fontFamily: 'Poppins, sans-serif',
            }}
          />
          <i
            className={showPassword ? 'ri-eye-fill' : 'ri-eye-off-fill'}
            onClick={togglePassword}
            style={{
              position: 'absolute', top: '50%', right: '18px',
              transform: 'translateY(-50%)', fontSize: '18px',
              color: '#fff', cursor: 'pointer',
            }}
          />
        </div>


        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', marginBottom: '16px',
        }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fff', fontSize: '14px' }}>
            <input
              type="checkbox"
              style={{ accentColor: '#fff', width: '15px', height: '15px', cursor: 'pointer' }}
            />
            Remember me
          </label>
          <a href="#" style={{ color: '#fff', fontSize: '14px', textDecoration: 'none' }}
            onMouseEnter={e => e.target.style.textDecoration = 'underline'}
            onMouseLeave={e => e.target.style.textDecoration = 'none'}>
            Forgot Password?
          </a>
        </div>

     
        <button
          type="submit"
          style={{
            display: 'inline-block',
            background: '#fff',
            color: '#0a2862',
            width: '100%',
            borderRadius: '30px',
            fontSize: '16px',
            height: '45px',
            fontWeight: 600,
            textAlign: 'center',
            boxShadow: '0 0 5px rgba(0,0,0,0.1)',
            cursor: 'pointer',
            marginBottom: '30px',
            marginTop: '16px',
            border: 'none',
            fontFamily: 'Poppins, sans-serif',
          }}
        >
          Login
        </button>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
          <a href="#" style={{ color: '#fff', fontSize: '16px', fontWeight: 500, textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <i className="ri-google-fill" style={{ fontSize: '20px', marginRight: '8px' }} />
            Google
          </a>
          <span style={{ color: '#fff' }}>--</span>
          <a href="#" style={{ color: '#fff', fontSize: '16px', fontWeight: 500, textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <i className="ri-facebook-fill" style={{ fontSize: '20px', marginRight: '8px' }} />
            Facebook
          </a>
        </div>

      </div>
    </div>
  )
}

export default Login