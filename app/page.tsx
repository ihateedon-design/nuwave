export default function Home() {
  return (
    <div style={{ 
      background: '#000', 
      color: 'white', 
      minHeight: '100vh', 
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <h1 style={{ color: '#00ccff', fontSize: '3rem', marginBottom: '20px' }}>
        Turnt Nuwave
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '40px' }}>
        Choose your experience
      </p>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <a href="/discover" style={{ 
          background: 'linear-gradient(135deg, rgba(0, 204, 255, 0.3), rgba(0, 153, 204, 0.3))',
          border: '1px solid #00ccff',
          borderRadius: '10px',
          padding: '20px',
          color: 'white',
          textDecoration: 'none',
          minWidth: '200px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🎲</div>
          <h3>CSS 3D Experience</h3>
          <p>Original floating cubes</p>
        </a>
        
        <a href="/ionic-discover" style={{ 
          background: 'linear-gradient(135deg, rgba(0, 204, 255, 0.3), rgba(0, 153, 204, 0.3))',
          border: '1px solid #00ccff',
          borderRadius: '10px',
          padding: '20px',
          color: 'white',
          textDecoration: 'none',
          minWidth: '200px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📱</div>
          <h3>Ionic Experience</h3>
          <p>Native mobile components</p>
        </a>
        
        <a href="/explore" style={{ 
          background: 'linear-gradient(135deg, rgba(0, 204, 255, 0.3), rgba(0, 153, 204, 0.3))',
          border: '1px solid #00ccff',
          borderRadius: '10px',
          padding: '20px',
          color: 'white',
          textDecoration: 'none',
          minWidth: '200px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🚀</div>
          <h3>Spline Experience</h3>
          <p>3D graphics</p>
        </a>
      </div>
    </div>
  )
}