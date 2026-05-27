precision mediump float;

uniform vec4 uColor;

uniform sampler2D uTexture;
uniform bool uUseTexture;
uniform bool uUseSceneFog;
uniform bool uApplyFog;
uniform vec3 uEyePosition;
uniform float uTime;
uniform bool uUseShadow;
uniform sampler2D uShadowMap;
uniform vec2 uShadowTexelSize;
uniform bool uUseSceneLighting;
uniform int uLightCount;
uniform vec3 uLightPositions[16];
uniform vec3 uLightColors[16];
uniform float uLightRadii[16];
uniform float uLightIntensities[16];

varying vec2 vTexCoord;
varying vec3 vWorldPosition;
varying vec4 vShadowPosition;

float hash(vec2 p) {

    return fract(
        sin(
            dot(
                p,
                vec2(127.1, 311.7)
            )
        ) *
        43758.5453123
    );
}



float noise(vec2 p) {

    vec2 i =
        floor(p);

    vec2 f =
        fract(p);

    vec2 u =
        f * f * (3.0 - 2.0 * f);

    return mix(
        mix(
            hash(i + vec2(0.0, 0.0)),
            hash(i + vec2(1.0, 0.0)),
            u.x
        ),
        mix(
            hash(i + vec2(0.0, 1.0)),
            hash(i + vec2(1.0, 1.0)),
            u.x
        ),
        u.y
    );
}



float fogNoise(vec2 p) {

    float value =
        0.0;

    float amplitude =
        0.5;

    for (int i = 0; i < 4; i++) {

        value +=
            noise(p) * amplitude;

        p =
            p * 2.03 + vec2(13.7, 7.1);

        amplitude *=
            0.5;
    }

    return value;
}



float sampleShadow(vec3 shadowCoord) {

    float bias =
        0.0045;

    float shadowSum =
        0.0;

    for (int x = -1; x <= 1; x++) {

        for (int y = -1; y <= 1; y++) {

            vec2 offset =
                vec2(float(x), float(y)) *
                uShadowTexelSize *
                1.35;

            float closestDepth =
                texture2D(
                    uShadowMap,
                    shadowCoord.xy + offset
                ).r;

            shadowSum +=
                shadowCoord.z - bias > closestDepth ? 0.0 : 1.0;
        }
    }

    float litRatio =
        shadowSum / 9.0;

    return mix(
        0.50,
        1.0,
        litRatio
    );
}



void main() {

    vec4 baseColor = uColor;

    if (uUseTexture) {
        baseColor =
            texture2D(
                uTexture,
                vTexCoord
            );
    }

    if (uUseShadow && uApplyFog) {

        vec3 shadowCoord =
            vShadowPosition.xyz / vShadowPosition.w;

        shadowCoord =
            shadowCoord * 0.5 + 0.5;

        if (
            shadowCoord.x >= 0.0 &&
            shadowCoord.x <= 1.0 &&
            shadowCoord.y >= 0.0 &&
            shadowCoord.y <= 1.0 &&
            shadowCoord.z >= 0.0 &&
            shadowCoord.z <= 1.0
        ) {

            float shadow =
                sampleShadow(shadowCoord);

            baseColor.rgb *=
                shadow;
        }
    }

    if (uUseSceneLighting && uApplyFog) {

        vec3 lightAmount =
            vec3(0.018, 0.024, 0.032);

        for (int i = 0; i < 16; i++) {

            if (i < uLightCount) {

                vec3 toLight =
                    uLightPositions[i] - vWorldPosition;

                float distanceToLight =
                    length(toLight);

                float falloff =
                    1.0 - smoothstep(
                        0.0,
                        uLightRadii[i],
                        distanceToLight
                    );

                falloff *=
                    falloff;

                float groundReach =
                    1.0 - smoothstep(
                        0.0,
                        uLightRadii[i] * 0.50,
                        length(toLight.xz)
                    );

                groundReach *=
                    groundReach;

                float flicker =
                    0.92 +
                    noise(
                        vWorldPosition.xz * 0.18 +
                        vec2(uTime * 1.6, float(i) * 9.1)
                    ) *
                    0.12;

                lightAmount +=
                    uLightColors[i] *
                    max(falloff, groundReach * 0.22) *
                    uLightIntensities[i] *
                    flicker;
            }
        }

        baseColor.rgb *=
            clamp(
                lightAmount,
                vec3(0.0),
                vec3(1.0)
            );
    }

    if (uUseSceneFog && uApplyFog) {

        float fogDepth =
            length(uEyePosition - vWorldPosition);

        float distanceFog =
            smoothstep(11.0, 70.0, fogDepth) * 0.56;

        float groundFog =
            (1.0 - smoothstep(0.45, 5.2, vWorldPosition.y)) * 0.34;

        float rearFog =
            smoothstep(24.0, 54.0, -vWorldPosition.z) * 0.82;

        vec2 drift =
            vec2(uTime * 0.018, -uTime * 0.012);

        float densityNoise =
            fogNoise(vWorldPosition.xz * 0.075 + drift);

        float fineNoise =
            noise(vWorldPosition.xz * 0.23 - drift * 1.7);

        float density =
            0.58 + densityNoise * 0.56 + fineNoise * 0.16;

        float fogAmount =
            clamp(
                (distanceFog * 1.25 + groundFog * 0.55 + rearFog) * density,
                0.0,
                0.96
            );

        float lightMemory =
            clamp(
                length(baseColor.rgb) * 1.8,
                0.0,
                1.0
            );

        vec3 nightFogColor =
            vec3(0.010, 0.018, 0.026);

        vec3 litMistColor =
            vec3(0.11, 0.17, 0.20);

        vec3 fogColor =
            mix(
                nightFogColor,
                litMistColor,
                lightMemory * 0.42
            );

        baseColor.rgb =
            mix(
                baseColor.rgb,
                fogColor,
                fogAmount
            );

        float distanceFade =
            1.0 - smoothstep(
                34.0,
                86.0,
                fogDepth
            ) * 0.72;

        baseColor.rgb *=
            distanceFade;
    }

    gl_FragColor = baseColor;
}
