uniform float uTime;
uniform vec3 uColorStart;
uniform vec3 uColorEnd;

varying vec2 vUv;

#include ../includes/perlin3dNoise.glsl

void main () {

    // perlin noise
    float strength = cnoise(vec3(vUv * 5.0, uTime * 0.2));


    // apply a threshold
    strength += step(-0.2, strength);

    // clamp the value from 0 to 1
    strength = clamp(strength, 0.0, 1.0);

   // Color
    vec3 color = mix(uColorStart, uColorEnd, strength);

    gl_FragColor = vec4(color * 4.0, 1.0);

    #include <colorspace_fragment>
}