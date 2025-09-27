uniform float uPixelRatio;
uniform float uSize;
uniform float uTime;

attribute float aScale;
attribute float aSpeed;

void main () {

    vec4 modelPosition = modelMatrix * vec4(position,1.0);

    float individualSpeed = aScale * 10.0;
    // rotate offsets by the integrated phase
    float angleY = (uTime * aSpeed * 0.1 + modelPosition.x * 60.0) * individualSpeed;
    float angleX = (uTime * aSpeed * 0.1 + modelPosition.x * 70.0) * individualSpeed;
    float angleZ = (uTime * aSpeed * 0.1 + modelPosition.x * 20.0) * individualSpeed;

    modelPosition.y += sin(angleY)*0.1 * aScale;
    modelPosition.x += sin(angleX)*0.1 * aScale;
    modelPosition.z += sin(angleZ)*0.1 * aScale;
    

    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectionPosition = projectionMatrix * viewPosition;

    gl_Position = projectionPosition;
    gl_PointSize = uSize * aScale * uPixelRatio;
    gl_PointSize *= (1.0 / -viewPosition.z);
}