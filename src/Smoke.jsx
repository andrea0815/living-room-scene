import * as THREE from 'three'
import { shaderMaterial } from '@react-three/drei'
import { extend, useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'

import smokeFragmentShader from './shaders/smoke/fragment.glsl'
import smokeVertexShader from './shaders/smoke/vertex.glsl'

// Smoke Material
const SmokeMaterial = shaderMaterial(
    {
        uTime: 0,
        uPerlinTexture: null,
        uTwist: 1.0,
    },
    smokeVertexShader,
    smokeFragmentShader
)
extend({ SmokeMaterial })


export default function Smoke({ noiseTexture }) {
    const { clock } = useThree()

    // Load textures
    const perlinTexture = noiseTexture;
    perlinTexture.wrapS = THREE.RepeatWrapping
    perlinTexture.wrapT = THREE.RepeatWrapping

    const smokeMaterial = useRef();
    const randomValue = useRef(1.0);
    const hoverTime = useRef(-Infinity); // last time you hovered
    const impulseStrength = 10.3;

    useFrame((state, delta) => {

        const elapsed = state.clock.getElapsedTime();

        // Time since last hover trigger
        const timeSinceHover = elapsed - hoverTime.current;

        // Smooth impulse that fades
        const impulse = Math.exp(-2.0 * timeSinceHover) * impulseStrength * randomValue.current;

        // Total time = base + temporary local offset

        smokeMaterial.current.uTwist = impulse * 0.01 + 0.5;
        smokeMaterial.current.uTime = elapsed - impulse;
    }
    )

    return <mesh
        position={[0.85, 0.9, -0.15]}
        scale={[0.2, 0.6, 0.2]}
        onPointerEnter={() => {
            hoverTime.current = clock.getElapsedTime()
            randomValue.current = Math.random() + 1; // Random value between 0.5 and 1.0
        }}
    >
        <planeGeometry args={[1, 1, 16, 64]} />
        <smokeMaterial
            ref={smokeMaterial}
            uPerlinTexture={perlinTexture}
            transparent
            depthWrite={false}
            side={THREE.DoubleSide}
        />
    </mesh>;
}