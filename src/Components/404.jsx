import { useNavigate } from 'react-router-dom'

function NotFound() {
  const navigate = useNavigate()

  return (
    <div style={{
      background: 'linear-gradient(-45deg, #fff300, #efe400)',
      position: 'fixed',
      left: 0,
      top: 0,
      width: '100%',
      height: '100%',
      lineHeight: '1.5em',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <div style={{
        fontSize: '30px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        fontFamily: 'Tahoma, sans-serif',
        color: '#000',
      }}>
        <img
          src="https://cdn.rawgit.com/ahmedhosna95/upload/1731955f/sad404.svg"
          alt="404"
          style={{  height: '320px' }}
        />

        <span style={{ position: 'relative', fontSize: '3.3em', fontWeight: 900, marginBottom: '50px' }}>
          404 PAGE
        </span>

        <p style={{ fontSize: '19px', margin: '5px 0px' }}>
          The page you were looking for could not be found
        </p>

        <p style={{ fontSize: '15px' }}>
          ... Back to previous page
        </p>

   <button
          onClick={() => navigate(-1)}
          style={{
            background: '#fff',
            color: '#000',
            fontSize: '30px',
            textDecoration: 'none',
            margin: '1em auto 0',
            padding: '.7em 2em',
            borderRadius: '500px',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 20px 70px 4px rgba(0,0,0,0.1), inset 7px 33px 0 0px #fff300',
            fontWeight: 900,
            transition: 'all 300ms ease',
          }}
          onMouseEnter={e => {
            e.target.style.transform = 'translateY(-13px)'
            e.target.style.boxShadow = '0 35px 90px 4px rgba(0,0,0,0.3), inset 0px 0 0 3px #000'
          }}
          onMouseLeave={e => {
            e.target.style.transform = 'translateY(0)'
            e.target.style.boxShadow = '0 20px 70px 4px rgba(0,0,0,0.1), inset 7px 33px 0 0px #fff300'
          }}
        >
          ← Back to previous page
        </button>
      </div>
    </div>
  )
}

export default NotFound