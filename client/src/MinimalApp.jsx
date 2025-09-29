import React from 'react'

const MinimalApp = () => {
  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#333', marginBottom: '1rem' }}>
          🎉 React is Working!
        </h1>
        <p style={{ color: '#666' }}>
          The white screen issue should be resolved now.
        </p>
        <p style={{ color: '#666', marginTop: '1rem', fontSize: '14px' }}>
          Server: http://localhost:5173
        </p>
      </div>
    </div>
  )
}

export default MinimalApp