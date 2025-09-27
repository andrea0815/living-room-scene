import * as THREE from 'three'
import { useRef, useMemo } from 'react'
import { extend, useFrame } from '@react-three/fiber'
import { shaderMaterial } from '@react-three/drei'

// Your custom shaders
import firefliesVertexShader from './shaders/fireflies/vertex.glsl'
import firefliesFragmentShader from './shaders/fireflies/fragment.glsl'

const FirefliesMaterial = shaderMaterial(
  {
    uTime: 0,
    uPixelRatio: Math.min(window.devicePixelRatio, 2),
    uSize: 5,
    uSpeed: 1,
  },
  firefliesVertexShader,
  firefliesFragmentShader
)
extend({ FirefliesMaterial })


export default function Fireflies() {

  const materialRef = useRef()

  const prevMouse = useRef(new THREE.Vector2())

  const phase = useRef(0)
  const smoothedSpeed = useRef(1)     // start at your base speed
  const smoothingTime = 0.5;

  const firefliesGeometry = useMemo(() => {
    const count = 200
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const speed = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions.set(
        [
          Math.random() * 2.5 - 1.25,
          Math.random() * 2.5 - 0.5,
          Math.random() * 2.5 - 1.25,
        ],
        i * 3
      )
      scales[i] = Math.random() + 0.2
      speed[i] = Math.random()
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geometry.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1))

    return geometry
  }, [])

  // ⏱ Animate time uniform
  useFrame((state, delta) => {

      // 1) Compute raw mouse speed (normalized units per second)
    const curr = new THREE.Vector2(state.pointer.x, state.pointer.y)
    const dist     = curr.distanceTo(prevMouse.current)
    const rawSpeed = dist / delta
    prevMouse.current.copy(curr)

    // target value of speed
    const target = 1 + rawSpeed * 5;

    // make smoothingTime time-based for all devces
    const alpha = delta / (smoothingTime + delta)
    smoothedSpeed.current += (target - smoothedSpeed.current) * alpha

    // 4) **Integrate** smoothedSpeed into your phase
    phase.current += smoothedSpeed.current * delta

    // 5) Push that phase into the shader (instead of getElapsedTime)
    materialRef.current.uTime = phase.current
  })

  return (
    <points geometry={firefliesGeometry}>
      <firefliesMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending} // optional: more glowy but heavier
      />
    </points>
  )
}