import * as THREE from 'three'
import gsap from 'gsap';
import { shaderMaterial } from '@react-three/drei'
import screenFragmentShader from './shaders/screen/fragment.glsl'
import screenVertexShader from './shaders/screen/vertex.glsl'
import { extend, useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { useControls } from 'leva'


const ScreenMaterial = shaderMaterial(
    {
        uTime: 0,
        uColorStart: new THREE.Color('#3dcfff'),
        uColorEnd: new THREE.Color('#e0f9ff'),
        uDistanceToCenter: 1.8,
        uNoiseScale: 4.0,
        uDisplacementScale1: 5.0,
        uDisplacementScale2: 5.0,
        uOutherGlowStrength: 0.8,
        uSharpnessThreshhold: 0.6,
        uBloomBrightness: 6.0,
        uAnimationSpeed1: 0.1,
        uAnimationSpeed2: 0.5,
    },
    screenVertexShader,
    screenFragmentShader
)
extend({ ScreenMaterial })


export default function Screen({ nodes }) {

    const screenMaterial = useRef()
    const isHoveringScreen = useRef(false)

    const {
        screenColorInside,
        screenColorOutside,
        distanceToCenter,
        noiseScale,
        displacementScale1,
        displacementScale2,
        outherGlowStrength,
        sharpnessThreshhold,
        bloomBrightness,
        animationSpeed1,
        animationSpeed2,
        screenBrightnessFrequency
    } = useControls('Screen', {
        screenColorInside: '#394a76',
        screenColorOutside: '#7cb9e5',
        distanceToCenter: { value: 1.6, min: 0, max: 10, step: 0.01 },
        noiseScale: { value: 8.0, min: 0, max: 10, step: 0.01 },
        displacementScale1: { value: 4.0, min: 0, max: 10, step: 0.01 },
        displacementScale2: { value: 5.0, min: 0, max: 10, step: 0.01 },
        outherGlowStrength: { value: 0.7, min: 0, max: 10, step: 0.01 },
        sharpnessThreshhold: { value: 0.6, min: 0, max: 10, step: 0.01 },
        bloomBrightness: { value: 6.0, min: 0, max: 30, step: 0.01 },
        animationSpeed1: { value: 5.0, min: 0, max: 20, step: 0.01 },
        animationSpeed2: { value: 0.5, min: 0, max: 10, step: 0.01 },
        screenBrightnessFrequency: { value: 10, min: 0, max: 30, step: 0.01 },
    })



    useEffect(() => {
        if (!screenMaterial.current) return;

        screenMaterial.current.uniforms.uColorStart.value.set(screenColorInside);
        screenMaterial.current.uniforms.uColorEnd.value.set(screenColorOutside);

        screenMaterial.current.uDistanceToCenter = distanceToCenter;
        screenMaterial.current.uNoiseScale = noiseScale;
        screenMaterial.current.uDisplacementScale1 = displacementScale1;
        screenMaterial.current.displacementScale2 = displacementScale2;
        screenMaterial.current.uOutherGlowStrength = outherGlowStrength;
        screenMaterial.current.uSharpnessThreshhold = sharpnessThreshhold;
        screenMaterial.current.uBloomBrightness = bloomBrightness;
        screenMaterial.current.uAnimationSpeed1 = animationSpeed1;
        screenMaterial.current.uAnimationSpeed2 = animationSpeed2;
    }, [screenColorInside,
        screenColorOutside,
        distanceToCenter,
        noiseScale,
        displacementScale1,
        displacementScale2,
        outherGlowStrength,
        sharpnessThreshhold,
        bloomBrightness,
        animationSpeed1,
        animationSpeed2]);

    // animation refs
    const [isHovering, setIsHovering] = useState(false);
    const targetBrightness = useRef(8); // default base value
    const targetDistanceToCenter = useRef(distanceToCenter); // default base value
    const targetOutherGlowStrength = useRef(outherGlowStrength); // default base value

    useEffect(() => {
        gsap.to(targetBrightness, {
            current: isHovering ? 6 : 2,
            duration: 0.8,
            ease: 'power2.out',
        });

        gsap.to(targetDistanceToCenter, {
            current: isHovering ? 2.5 : 1.6,
            duration: 0.8,
            ease: 'power2.out',
        });

        gsap.to(targetOutherGlowStrength, {
            current: isHovering ? 0.2 : 0.7,
            duration: 0.8,
            ease: 'power2.out',
        });

    }, [isHovering]);

    useFrame((state, delta) => {
        const time = state.clock.getElapsedTime()

        screenMaterial.current.uTime += delta
        screenMaterial.current.uBloomBrightness = (Math.sin(time * 0.5) + Math.sin(time * 3) + Math.sin(time * 0.2) + 3) * targetBrightness.current;
        screenMaterial.current.uDistanceToCenter = targetDistanceToCenter.current;
        screenMaterial.current.outherGlowStrength = targetOutherGlowStrength.current;
    }, [])

    return <mesh
        geometry={nodes.EmissionScreen.geometry}
        position={nodes.EmissionScreen.position}
        rotation={nodes.EmissionScreen.rotation}
        scale={nodes.EmissionScreen.scale}
        onPointerEnter={() => setIsHovering(true)}
        onPointerLeave={() => setIsHovering(false)}
    >
        <screenMaterial ref={screenMaterial} />
    </mesh>;
}