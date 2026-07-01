import { useState } from 'react'
import './App.css'
import ClassicCV from './components/classic/ClassicCV'
import ModernPortfolio from './components/modern/ModernPortfolio'

export default function App() {
  const [modern, setModern] = useState(false)

  return (
    <>
      {modern ? <ModernPortfolio /> : <ClassicCV />}

      {/* Floating toggle button */}
      <button
        className={`fab${modern ? ' fab--classic' : ' fab--modern'}`}
        onClick={() => setModern(v => !v)}
        title={modern ? 'Switch to Classic CV' : 'Switch to Modern View'}
      >
        {modern ? (
          <>
            <span className="fab-icon">📄</span>
            <span className="fab-label">Classic</span>
          </>
        ) : (
          <>
            <span className="fab-icon">✦</span>
            <span className="fab-label">Modern</span>
          </>
        )}
      </button>
    </>
  )
}
