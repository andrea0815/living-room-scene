import * as THREE from 'three'
import { useControls, Leva } from 'leva'
import { Perf } from 'r3f-perf'
import { GradientTexture, useGLTF, OrbitControls, useTexture, Center } from '@react-three/drei'

// Components
import Fireflies from './Fireflies.jsx'
import Smoke from './Smoke.jsx'
import Screen from './Screen.jsx'
import Postprocessing from './Postprocessing.jsx'
import Lavalamp from './Lavalamp.jsx'
import Lamp from './Lamp.jsx'

export default function Experience() {

    const { nodes } = useGLTF('./livingRoom/television-sceneMerged2.glb')

    const perlinTexture = useTexture('./perlin.png')
    const bakedTexture = useTexture('./livingRoom/baked.jpg')
    bakedTexture.flipY = false;

    const { backgroundColor1, backgroundColor2 } = useControls('Background', {
        backgroundColor1: '#390352',
        backgroundColor2: '#000000',
    })

    return <>

        <Leva hidden />
        {/* <Perf position='top-left' /> */}
        <OrbitControls makeDefault maxPolarAngle={Math.PI / 2} maxDistance={5} enablePan={false} />

        <Postprocessing />

        <Center>

            {/* Screen */}
            <Screen nodes={nodes} />

            {/* Fireflies */}
            <Fireflies />

            {/* Smoke */}
            <Smoke noiseTexture={perlinTexture} />

            {/* Lavalamp */}
            <Lavalamp nodes={nodes} />

            {/* Lamp */}
            <Lamp nodes={nodes} />

            {/* Base Geometry */}
            <mesh geometry={nodes.baked.geometry}
                position={nodes.baked.position}
                rotation={nodes.baked.rotation}
                scale={nodes.baked.scale}>
                <meshBasicMaterial map={bakedTexture} />
            </mesh>

            {/* Background Sphere */}
            <mesh position-y={1.0} scale={100}>
                <sphereGeometry />
                <meshBasicMaterial side={THREE.DoubleSide}>
                    <GradientTexture stops={[0, 1]} // As many stops as you want
                        colors={[backgroundColor1, backgroundColor2]} // Colors need to match the number of stops
                        size={1024} // Size is optional, default = 1024
                    />
                </meshBasicMaterial>
            </mesh>

        </Center>

    </>
}