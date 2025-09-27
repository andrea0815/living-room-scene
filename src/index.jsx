// index.jsx
import './style.css'
import ReactDOM from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import Experience from './Experience.jsx'
import { Suspense } from 'react'
import { useProgress } from '@react-three/drei'
import { useState, useEffect } from 'react'

const root = ReactDOM.createRoot(document.querySelector('#root'))

function App() {
  const { progress, active } = useProgress()
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    if (!active) {
      const timeout = setTimeout(() => setShowLoader(false), 300) // short delay to prevent flicker
      return () => clearTimeout(timeout)
    }
  }, [active])

  return (
    <>
      {showLoader && (
        <div className="loader">
          <div className="bar">
            <div className="fill" style={{ width: `${progress}%` }} />
          </div>
          <p>{`Loading... ${progress.toFixed(0)}%`}</p>
        </div>
      )}

      <Canvas
        flat
        camera={{ fov: 45, near: 0.1, far: 200, position: [3, 2, -3] }}
      >
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </Canvas>
    </>
  )
}

root.render(<App />)
