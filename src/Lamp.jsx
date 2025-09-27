import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import { useControls } from 'leva'


export default function Lamp({ nodes }) {

    const { brightness, frequency } = useControls('Lamp', {
        brightness: { value: 1, min: 0, max: 2, step: 0.001 },
        frequency: { value: 8, min: 0, max: 20, step: 0.01 },
    })

    // Lamp Ref
    const refLampBrightness = useRef([6 * brightness, 3 * brightness, 2 * brightness])
    const lampRef = useRef()
    const isHoveringLamp = useRef(false)


    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime()

        // animate flickering lamp
        if (isHoveringLamp.current) {
            const brightnessLamp = (Math.sin(time * 2 * frequency) + Math.sin(time * 5 * frequency) + Math.sin(time * 0.5 * frequency) + 3.6) * 0.2;
            lampRef.current.material.color.setRGB(6 * brightnessLamp, 3 * brightnessLamp, 2 * brightnessLamp)
        }
    })

    return <>
        <mesh
            ref={lampRef}
            geometry={nodes.EmissionLamp.geometry}
            position={nodes.EmissionLamp.position}
            rotation={nodes.EmissionLamp.rotation}
            scale={nodes.EmissionLamp.scale}
            onPointerEnter={() => isHoveringLamp.current = true}
            onPointerLeave={() => {
                isHoveringLamp.current = false;
                lampRef.current.material.color.setRGB(refLampBrightness.current[0], refLampBrightness.current[1], refLampBrightness.current[2])
            }}
        >
            <meshBasicMaterial color={refLampBrightness.current} toneMapped={false} />
        </mesh>


        <mesh
            geometry={nodes.EmissionLightbulb.geometry}
            position={nodes.EmissionLightbulb.position}
            rotation={nodes.EmissionLightbulb.rotation}
            scale={nodes.EmissionLightbulb.scale}
        >
            <meshBasicMaterial color={[6, 3, 2]} toneMapped={false} />
        </mesh>
    </>;
}