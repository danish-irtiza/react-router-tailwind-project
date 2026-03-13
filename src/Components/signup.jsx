import { useState } from 'react'

function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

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
          Sign Up
        </h2>


        <div style={{ position: 'relative', width: '100%', height: '55px', margin: '25px 0' }}>
          <input
            type="text"
            placeholder="Username"
            required
            style={inputStyle}
          />
          <i className="ri-user-fill" style={iconStyle} />
        </div>

        <div style={{ position: 'relative', width: '100%', height: '55px', margin: '25px 0' }}>
          <input
            type="email"
            placeholder="Email"
            required
            style={inputStyle}
          />
          <i className="ri-mail-fill" style={iconStyle} />
        </div>

     
        <div style={{ position: 'relative', width: '100%', height: '55px', margin: '25px 0' }}>
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            required
            autoComplete="new-password"
            style={inputStyle}
          />
          <i
            className={showPassword ? 'ri-eye-fill' : 'ri-eye-off-fill'}
            onClick={() => setShowPassword(prev => !prev)}
            style={{ ...iconStyle, cursor: 'pointer' }}
          />
        </div>

   
        <div style={{ position: 'relative', width: '100%', height: '55px', margin: '25px 0' }}>
          <input
            type={showConfirm ? 'text' : 'password'}
            placeholder="Confirm Password"
            required
            autoComplete="new-password"
            style={inputStyle}
          />
          <i
            className={showConfirm ? 'ri-eye-fill' : 'ri-eye-off-fill'}
            onClick={() => setShowConfirm(prev => !prev)}
            style={{ ...iconStyle, cursor: 'pointer' }}
          />
        </div>


        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <input
            type="checkbox"
            required
            style={{ accentColor: '#fff', width: '15px', height: '15px', cursor: 'pointer' }}
          />
          <label style={{ color: '#fff', fontSize: '13px' }}>
            I agree to the{' '}
            <a href="#" style={{ color: '#fff', textDecoration: 'underline' }}>Terms & Conditions</a>
          </label>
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
            marginBottom: '20px',
            marginTop: '8px',
            border: 'none',
            fontFamily: 'Poppins, sans-serif',
          }}
        >
          Create Account
        </button>

      
        <p style={{ textAlign: 'center', color: '#fff', fontSize: '14px', marginBottom: '20px' }}>
          Already have an account?{' '}
          <a href="/login" style={{ color: '#fff', fontWeight: 600, textDecoration: 'underline' }}>
            Login
          </a>
        </p>


        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
          <a href="#" style={socialStyle}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
            <i className="ri-google-fill" style={{ fontSize: '20px', marginRight: '8px' }} />
            Google
          </a>
          <span style={{ color: '#fff' }}>--</span>
          <a href="#" style={socialStyle}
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

const inputStyle = {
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
}

const iconStyle = {
  position: 'absolute',
  top: '50%',
  right: '18px',
  transform: 'translateY(-50%)',
  fontSize: '18px',
  color: '#fff',
}

const socialStyle = {
  color: '#fff',
  fontSize: '16px',
  fontWeight: 500,
  textDecoration: 'none',
}

export default Signup