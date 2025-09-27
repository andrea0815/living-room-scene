uniform float uTime;
uniform vec3 uColorStart;
uniform vec3 uColorEnd;
uniform float uDistanceToCenter;
uniform float uNoiseScale;
uniform float uDisplacementScale1;
uniform float uDisplacementScale2;
uniform float uOutherGlowStrength;
uniform float uSharpnessThreshhold;
uniform float uBloomBrightness;
uniform float uAnimationSpeed1;
uniform float uAnimationSpeed2;

varying vec2 vUv;

#include ../includes/perlin3dNoise.glsl

void main () {

    // Variables
    float distanceToCenter = uDistanceToCenter;
    float noiseScale = uNoiseScale;
    float displacementScale1 = uDisplacementScale1;
    float displacementScale2 = uDisplacementScale2;
    float outherGlowStrength = uOutherGlowStrength;
    float sharpnessThreshhold = uSharpnessThreshhold;
    float bloomBrightness = uBloomBrightness;
    float animationSpeed1 = uAnimationSpeed1;
    float animationSpeed2 = uAnimationSpeed2;

    // displace the uv
    vec2 displacedUv = vUv + vec2(cnoise(vec3(vUv * noiseScale, uTime * animationSpeed1)));
    
    // perlin noise
    float strength = cnoise(vec3(displacedUv * displacementScale1, uTime * animationSpeed2));

    // outer glow
    float outerGlow = distance(vUv, vec2(0.5)) * displacementScale2 - distanceToCenter;
    strength += outerGlow * outherGlowStrength;

    // apply a threshold
    strength += step(-0.5, strength) * sharpnessThreshhold;

    // clamp the value from 0 to 1
    strength = clamp(strength, 0.0, 1.0);

    // final color
    vec3 color = mix(uColorStart, uColorEnd, strength);

    gl_FragColor = vec4(color * bloomBrightness, 1.0);

    #include <colorspace_fragment>
}