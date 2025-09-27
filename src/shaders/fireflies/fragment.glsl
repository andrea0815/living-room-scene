void main () {

    float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
    float strength = 1.0 - step(0.5, distanceToCenter);
    

    gl_FragColor = vec4(0.4, 0.3, 0.4, strength);
}