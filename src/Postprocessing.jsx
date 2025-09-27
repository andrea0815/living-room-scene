import { EffectComposer, ToneMapping, Vignette, Noise, Bloom, Scanline } from '@react-three/postprocessing'
import { ToneMappingMode, BlendFunction } from 'postprocessing'
import { useFrame } from '@react-three/fiber'
import { useRef, useEffect, use } from 'react';
import { useControls, Leva } from 'leva'
import * as THREE from 'three';

// Effects
import ChromaticAberration from './ChromaticAberration.jsx'

export default function Postprocessing() {

    const chromaticRef = useRef()
    const previousCameraPosition = useRef(new THREE.Vector3())
    const speed = useRef(0)

    useFrame((state, delta) => {

        const time = state.clock.getElapsedTime()

        // get camera speed
        const currentPos = state.camera.position.clone()
        const prevPos = previousCameraPosition.current
        const distance = currentPos.distanceTo(prevPos)
        speed.current = (distance / delta) * 0.8;
        previousCameraPosition.current.copy(currentPos)

        // set chromatic aberration amount based on speed
        chromaticRef.current.setSpeed(speed.current);
    })

    const { RGBAmount, RGBPhase, RGBspeed } = useControls('Chromatic Aberration', {
        RGBAmount: { value: 0.0015, min: 0, max: 0.05, step: 0.001 },
        RGBPhase: { value: 3.0, min: 0, max: 10, step: 0.1 },
        RGBspeed: { value: 0, min: 0, max: 10, step: 0.1 }
    })


    return <EffectComposer multisampling={0}>

        <ChromaticAberration
            ref={chromaticRef}
            amount={RGBAmount}
            phase={RGBPhase}
            speed={RGBspeed}
        />

        <Bloom
            mipmapBlur
            intensity={1}
            luminanceThreshold={0.2}
            luminanceSmoothing={0.1}
        />

        <Vignette
            offset={0.5} // vignette offset
            darkness={0.2} // vignette darkness
            blendFunction={BlendFunction.Normal} // blend function
        />

        <Scanline
            density={0.6}
            blendFunction={BlendFunction.MULTIPLY} // blend mode
            opacity={0.1}
        />

        <Noise
            premultiply // premultiply the noise texture
            opacity={0.9} // opacity of the noise
            blendFunction={BlendFunction.DARKEN} // blend function
        />

        {/* <ToneMapping mode={ToneMappingMode.NORMAL} /> */}


    </EffectComposer>;
}