attribute vec4 aPosition;

uniform mat4 uModel;
uniform mat4 uLightViewProjection;

void main() {

    gl_Position =
        uLightViewProjection *
        uModel *
        aPosition;
}
