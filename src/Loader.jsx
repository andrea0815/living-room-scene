import { Html, useProgress } from '@react-three/drei'
import { useEffect, useState } from 'react'

export default function Loader() {
  const { progress } = useProgress()
  const [mounted, setMounted] = useState(false)

  // Wait one frame to avoid triggering updates during render
  useEffect(() => {
    requestAnimationFrame(() => setMounted(true))
  }, [])

  if (!mounted) return null

  return (
    <Html fullscreen>
      <div style={{
        width: '100vw',
        height: '100vh',
        background: '#07020a',
        color: 'ivory',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 16,
        fontFamily: 'Roboto',
        fontWeight: 200,
        letterSpacing: 0.2,
      }}>
        Loading… {progress.toFixed(0)}%
      </div>
    </Html>
  )
}
