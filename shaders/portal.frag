precision mediump float;

uniform float uTime;
uniform vec4 uColor;
uniform float uIntensity;
uniform float uAlpha;
uniform vec2 uAuraRadius;

varying vec3 vLocalPosition;

void main() {

    // portal은 문 중앙을 기준으로 한 세로 타원 형태로 처리한다.
    float x = vLocalPosition.x / uAuraRadius.x;
    float y = (vLocalPosition.y - 2.05) / uAuraRadius.y;

    float dist = length(vec2(x, y));

    // 중심은 진하고, 바깥으로 갈수록 부드럽게 사라짐
    float aura = 1.0 - smoothstep(0.25, 1.0, dist);

    // 시간에 따른 아주 약한 흔들림
    float pulse =
        0.85 +
        0.15 * sin(uTime * 2.5 + dist * 8.0);

    // 가장자리 노이즈 느낌
    float edgeWave =
    0.12 * sin(uTime * 3.2 + vLocalPosition.y * 5.0) * sin(uTime * 2.1 + vLocalPosition.x * 7.0);

    aura += edgeWave * smoothstep(0.35, 1.0, dist);

    aura = clamp(aura, 0.0, 1.0);

    vec3 finalColor =
        uColor.rgb * uIntensity * pulse;

    float finalAlpha =
        aura * uAlpha;

    gl_FragColor =
        vec4(finalColor, finalAlpha);
}
