attribute vec4 aPosition;

uniform mat4 uModel;
uniform mat4 uView;
uniform mat4 uProjection;

varying vec3 vLocalPosition;

void main() {

    vLocalPosition = aPosition.xyz;

    gl_Position =
        uProjection *
        uView *
        uModel *
        aPosition;
}