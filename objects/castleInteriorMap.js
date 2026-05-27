export class CastleInteriorMap {

    constructor(gl, program) {

        this.gl = gl;
        this.program = program;



        // =====================
        // Shader Locations
        // =====================

        this.aPosition =
            gl.getAttribLocation(
                this.program,
                "aPosition"
            );

        this.aTexCoord =
            gl.getAttribLocation(
                this.program,
                "aTexCoord"
            );

        this.uModel =
            gl.getUniformLocation(
                this.program,
                "uModel"
            );

        this.uColor =
            gl.getUniformLocation(
                this.program,
                "uColor"
            );

        this.uUseTexture =
            gl.getUniformLocation(
                this.program,
                "uUseTexture"
            );

        this.uUseFog =
            gl.getUniformLocation(
                this.program,
                "uUseFog"
            );



        // =====================
        // Geometry
        // =====================

        this.floorVertices =
            this.createPlaneVertices(
                -12, 12,
                -18, 8
            );

        this.backWallVertices =
            this.createBoxVertices(
                -12, 12,
                0.0, 10.0,
                -18.2, -18.0
            );

        this.leftWallVertices =
            this.createBoxVertices(
                -12.2, -12.0,
                0.0, 10.0,
                -18, 8
            );

        this.rightWallVertices =
            this.createBoxVertices(
                12.0, 12.2,
                0.0, 10.0,
                -18, 8
            );

        this.centerGlowVertices =
            this.createVerticalEllipseVertices(
                0.0,
                4.8,
                -17.8,
                1.4,
                2.2,
                64
            );



        // =====================
        // Buffers
        // =====================

        this.floorBuffer =
            this.createBuffer(this.floorVertices);

        this.backWallBuffer =
            this.createBuffer(this.backWallVertices);

        this.leftWallBuffer =
            this.createBuffer(this.leftWallVertices);

        this.rightWallBuffer =
            this.createBuffer(this.rightWallVertices);

        this.centerGlowBuffer =
            this.createBuffer(this.centerGlowVertices);
    }



    createPlaneVertices(
        minX,
        maxX,
        minZ,
        maxZ
    ) {

        return [

            vec3(minX, 0.0, minZ),
            vec3(maxX, 0.0, minZ),
            vec3(maxX, 0.0, maxZ),

            vec3(minX, 0.0, minZ),
            vec3(maxX, 0.0, maxZ),
            vec3(minX, 0.0, maxZ),
        ];
    }



    createBoxVertices(
        minX,
        maxX,
        minY,
        maxY,
        minZ,
        maxZ
    ) {

        return [

            // Front
            vec3(minX, minY, maxZ),
            vec3(maxX, minY, maxZ),
            vec3(maxX, maxY, maxZ),

            vec3(minX, minY, maxZ),
            vec3(maxX, maxY, maxZ),
            vec3(minX, maxY, maxZ),

            // Back
            vec3(maxX, minY, minZ),
            vec3(minX, minY, minZ),
            vec3(minX, maxY, minZ),

            vec3(maxX, minY, minZ),
            vec3(minX, maxY, minZ),
            vec3(maxX, maxY, minZ),

            // Left
            vec3(minX, minY, minZ),
            vec3(minX, minY, maxZ),
            vec3(minX, maxY, maxZ),

            vec3(minX, minY, minZ),
            vec3(minX, maxY, maxZ),
            vec3(minX, maxY, minZ),

            // Right
            vec3(maxX, minY, maxZ),
            vec3(maxX, minY, minZ),
            vec3(maxX, maxY, minZ),

            vec3(maxX, minY, maxZ),
            vec3(maxX, maxY, minZ),
            vec3(maxX, maxY, maxZ),

            // Top
            vec3(minX, maxY, maxZ),
            vec3(maxX, maxY, maxZ),
            vec3(maxX, maxY, minZ),

            vec3(minX, maxY, maxZ),
            vec3(maxX, maxY, minZ),
            vec3(minX, maxY, minZ),

            // Bottom
            vec3(minX, minY, minZ),
            vec3(maxX, minY, minZ),
            vec3(maxX, minY, maxZ),

            vec3(minX, minY, minZ),
            vec3(maxX, minY, maxZ),
            vec3(minX, minY, maxZ),
        ];
    }



    createVerticalEllipseVertices(
        centerX,
        centerY,
        z,
        radiusX,
        radiusY,
        segments
    ) {

        const vertices = [];

        for (let i = 0; i < segments; i++) {

            const angle1 =
                (i / segments) * Math.PI * 2.0;

            const angle2 =
                ((i + 1) / segments) * Math.PI * 2.0;

            vertices.push(
                vec3(centerX, centerY, z)
            );

            vertices.push(
                vec3(
                    centerX + Math.cos(angle1) * radiusX,
                    centerY + Math.sin(angle1) * radiusY,
                    z
                )
            );

            vertices.push(
                vec3(
                    centerX + Math.cos(angle2) * radiusX,
                    centerY + Math.sin(angle2) * radiusY,
                    z
                )
            );
        }

        return vertices;
    }



    createBuffer(vertices) {

        const gl = this.gl;

        const buffer =
            gl.createBuffer();

        gl.bindBuffer(
            gl.ARRAY_BUFFER,
            buffer
        );

        gl.bufferData(
            gl.ARRAY_BUFFER,
            flatten(vertices),
            gl.STATIC_DRAW
        );

        return buffer;
    }



    render() {

        this.drawPart(
            this.floorBuffer,
            this.floorVertices.length,
            mat4(),
            vec4(0.025, 0.027, 0.030, 1.0)
        );

        this.drawPart(
            this.backWallBuffer,
            this.backWallVertices.length,
            mat4(),
            vec4(0.055, 0.052, 0.060, 1.0)
        );

        this.drawPart(
            this.leftWallBuffer,
            this.leftWallVertices.length,
            mat4(),
            vec4(0.045, 0.043, 0.050, 1.0)
        );

        this.drawPart(
            this.rightWallBuffer,
            this.rightWallVertices.length,
            mat4(),
            vec4(0.045, 0.043, 0.050, 1.0)
        );

        this.drawGlowPart(
            this.centerGlowBuffer,
            this.centerGlowVertices.length,
            mat4(),
            vec4(0.08, 0.70, 1.0, 0.80)
        );
    }



    drawPart(
        buffer,
        vertexCount,
        modelMatrix,
        color
    ) {

        const gl = this.gl;

        gl.useProgram(
            this.program
        );

        gl.bindBuffer(
            gl.ARRAY_BUFFER,
            buffer
        );

        gl.vertexAttribPointer(
            this.aPosition,
            3,
            gl.FLOAT,
            false,
            0,
            0
        );

        gl.enableVertexAttribArray(
            this.aPosition
        );

        if (this.aTexCoord !== -1) {
            gl.disableVertexAttribArray(
                this.aTexCoord
            );
        }

        gl.uniformMatrix4fv(
            this.uModel,
            false,
            flatten(modelMatrix)
        );

        gl.uniform4fv(
            this.uColor,
            flatten(color)
        );

        if (this.uUseTexture) {
            gl.uniform1i(
                this.uUseTexture,
                false
            );
        }

        if (this.uUseFog) {
            gl.uniform1i(
                this.uUseFog,
                false
            );
        }

        gl.drawArrays(
            gl.TRIANGLES,
            0,
            vertexCount
        );
    }



    drawGlowPart(
        buffer,
        vertexCount,
        modelMatrix,
        color
    ) {

        const gl = this.gl;

        gl.enable(gl.BLEND);

        gl.blendFunc(
            gl.SRC_ALPHA,
            gl.ONE
        );

        gl.depthMask(false);

        this.drawPart(
            buffer,
            vertexCount,
            modelMatrix,
            color
        );

        gl.depthMask(true);

        gl.disable(gl.BLEND);
    }
}