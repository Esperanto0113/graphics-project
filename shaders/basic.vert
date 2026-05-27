attribute vec4 aPosition;
attribute vec2 aTexCoord;

uniform mat4 uModel;
uniform mat4 uView;
uniform mat4 uProjection;
uniform mat4 uLightViewProjection;

varying vec2 vTexCoord;
varying vec3 vWorldPosition;
varying vec4 vShadowPosition;

void main() {

    vec4 worldPosition =
        uModel * aPosition;

    vWorldPosition =
        worldPosition.xyz;

    vShadowPosition =
        uLightViewProjection *
        worldPosition;

    vTexCoord =
        aTexCoord;

    gl_Position =
        uProjection *
        uView *
        worldPosition;
}
