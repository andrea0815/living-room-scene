import * as THREE from 'three'
import { shaderMaterial } from '@react-three/drei'
import { extend, useFrame } from '@react-three/fiber'
import { useRef } from 'react'

// Shaders
import lavalampVertexShader from './shaders/lavalamp/vertex.glsl'
import lavalampFragmentShader from './shaders/lavalamp/fragment.glsl'

const LavalampMaterial = shaderMaterial(
    {
        uTime: 0,
        uColorStart: new THREE.Color('#b22fb4'),
        uColorEnd: new THREE.Color('#fd9eff'),
    },
    lavalampVertexShader,
    lavalampFragmentShader
)
extend({ LavalampMaterial })


export default function Lavalamp({ nodes }) {

    const lavalampMaterial = useRef()

    useFrame((state, delta) => {
        lavalampMaterial.current.uTime += delta
    }
    )

    return <mesh
        geometry={nodes.EmissionLavalamp.geometry}
        position={nodes.EmissionLavalamp.position}
        rotation={nodes.EmissionLavalamp.rotation}
        scale={nodes.EmissionLavalamp.scale}
    >
        <lavalampMaterial ref={lavalampMaterial} />
    </mesh>;
}