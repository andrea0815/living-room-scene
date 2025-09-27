// src/PostFX/ChromaticAberrationEffect.js
import { Effect, BlendFunction } from 'postprocessing'
import { Uniform } from 'three'


const fragmentShader = /* glsl */`
  uniform float uTime;     
  uniform float uAmount; 
  uniform float uPhase;
  uniform float uSpeed;

  void mainImage(
    const in vec4 inputColor,
    const in vec2 uv,
    out     vec4 outputColor
  ) {
    // Make a rotating offset vector
    float angle = (sin(uTime * uPhase) + sin(uTime * 2.3 * uPhase) + sin(uTime * 5.0 * uPhase)) + 0.5 + uSpeed;
    vec2 off = vec2(angle * uAmount , 0.0);

    // Sample red shifted forward, blue backward, leave green in place
    float r = texture2D(inputBuffer, uv + off).r;
    float g = texture2D(inputBuffer, uv      ).g;
    float b = texture2D(inputBuffer, uv - off).b;

    outputColor = vec4(r, g, b, 1.0);
  }
`

export default class ChromaticAberrationEffect extends Effect {
  constructor({ amount = 0.002, phase = 3.0, speed=0 } = {}) {
    super(
      'ChromaticAberrationEffect',
      fragmentShader,
      {
        blendFunction: BlendFunction.NORMAL,  // use alpha-blend
        uniforms: new Map([
          ['uTime',   new Uniform(0)],
          ['uAmount', new Uniform(amount)],
          ['uPhase', new Uniform(phase)],
          ['uSpeed', new Uniform(speed)],
        ])
      }
    )
  }

  update(renderer, inputBuffer, deltaTime) {
    // advance time
    this.uniforms.get('uTime').value += deltaTime
  }

  setSpeed(v) {
    this.uniforms.get('uSpeed').value = v
    return this
  }

}
