uniform float uTime;
uniform sampler2D uPerlinTexture;

varying vec2 vUv;

void main() {
    // scale and animate
    vec2 smokeUv = vUv;
    smokeUv.x *= 0.5;
    smokeUv.y *= 0.3;
    smokeUv.y -= uTime * 0.02;

    // Smoke
    float smoke = texture(uPerlinTexture, smokeUv).r;

    // remap 
    smoke = smoothstep(0.4, 1.0, smoke);

    // Edges
    // smoke = 1.0;

    smoke *= smoothstep(0.0, 0.2, vUv.x);
    smoke *= smoothstep(1.0, 0.8, vUv.x);
    smoke *= smoothstep(1.0, 0.5, vUv.y);
    smoke *= smoothstep(0.2, 0.5, vUv.y);

    // strength
    float strength = 0.4;
    smoke *= strength;

    // Final color
    gl_FragColor = vec4(1.0, 1.0, 1.0, smoke);    
    // gl_FragColor = vec4(1.5, 1.2, 1.2, 1.0);    
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}