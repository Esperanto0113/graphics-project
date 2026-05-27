export class Door {

    constructor(gl, program, portalProgram) {

        this.gl = gl;

        this.program = program;
        this.portalProgram = portalProgram;



        // =====================
        // Basic Shader Locations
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

        this.uTexture =
            gl.getUniformLocation(
                this.program,
                "uTexture"
            );

        this.uUseFog =
            gl.getUniformLocation(
                this.program,
                "uUseFog"
            );



        // =====================
        // Portal Shader Locations
        // =====================

        this.portalAPosition =
            gl.getAttribLocation(
                this.portalProgram,
                "aPosition"
            );

        this.portalUModel =
            gl.getUniformLocation(
                this.portalProgram,
                "uModel"
            );

        this.portalUView =
            gl.getUniformLocation(
                this.portalProgram,
                "uView"
            );

        this.portalUProjection =
            gl.getUniformLocation(
                this.portalProgram,
                "uProjection"
            );

        this.portalUTime =
            gl.getUniformLocation(
                this.portalProgram,
                "uTime"
            );

        this.portalUColor =
            gl.getUniformLocation(
                this.portalProgram,
                "uColor"
            );

        this.portalUIntensity =
            gl.getUniformLocation(
                this.portalProgram,
                "uIntensity"
            );

        this.portalUAlpha =
            gl.getUniformLocation(
                this.portalProgram,
                "uAlpha"
            );

        this.portalUAuraRadius =
            gl.getUniformLocation(
                this.portalProgram,
                "uAuraRadius"
            );



        // =====================
        // Transform
        // =====================

        this.position = vec3(0, 0, -10);



        // =====================
        // Texture
        // =====================

        this.texture = null;



        // =====================
        // Door Animation State
        // =====================

        this.isOpening = false;
        this.isOpen = false;

        this.openAngle = 0.0;
        this.maxOpenAngle = 90.0;

        this.openSpeed = 1.5;



        // =====================
        // Portal Glow Animation
        // =====================

        this.glowTime = 0.0;
        this.glowSpeed = 0.035;
        this.glowScaleAmount = 0.06;



        // =====================
        // Geometry
        // =====================

        this.panelVertices =
            this.createBoxVertices(
                -1.05, 1.05,
                0.0, 4.05,
                -0.08, 0.08
            );

        this.panelTexCoords =
            this.createBoxTexCoords();



        this.leftFrameVertices =
            this.createBoxVertices(
                -1.30, -1.05,
                0.0, 4.35,
                -0.12, 0.12
            );

        this.rightFrameVertices =
            this.createBoxVertices(
                1.05, 1.30,
                0.0, 4.35,
                -0.12, 0.12
            );

        this.topFrameVertices =
            this.createBoxVertices(
                -1.30, 1.30,
                4.05, 4.35,
                -0.12, 0.12
            );



        this.handleVertices =
            this.createBoxVertices(
                0.72, 0.95,
                1.85, 2.15,
                0.08, 0.22
            );



        this.portalVertices =
            this.createVerticalEllipseVertices(
                0.0,
                2.05,
                -0.20,
                0.95,
                1.90,
                64
            );

        this.portalGlowVertices =
            this.createVerticalEllipseVertices(
                0.0,
                2.05,
                -0.24,
                1.35,
                2.35,
                64
            );

        // 문 밖으로 살짝 흘러나오는 큰 외곽 아우라
        this.outerAuraVertices =
            this.createVerticalEllipseVertices(
                0.0,
                2.05,
                -0.26,
                4.80,
                7.00,
                96
            );

        this.shadowVertices =
            this.createEllipseVertices(
                0.0,
                0.01,
                0.0,
                1.75,
                0.55,
                40
            );



        // =====================
        // Buffers
        // =====================

        this.panelBuffer =
            this.createBuffer(this.panelVertices);

        this.panelTexCoordBuffer =
            this.createBuffer(this.panelTexCoords);



        this.leftFrameBuffer =
            this.createBuffer(this.leftFrameVertices);

        this.rightFrameBuffer =
            this.createBuffer(this.rightFrameVertices);

        this.topFrameBuffer =
            this.createBuffer(this.topFrameVertices);



        this.handleBuffer =
            this.createBuffer(this.handleVertices);

        this.portalBuffer =
            this.createBuffer(this.portalVertices);

        this.portalGlowBuffer =
            this.createBuffer(this.portalGlowVertices);

        this.outerAuraBuffer =
            this.createBuffer(this.outerAuraVertices);

        this.shadowBuffer =
            this.createBuffer(this.shadowVertices);
    }



    // =====================
    // Texture Setter
    // =====================

    setTexture(texture) {

        this.texture = texture;
    }



    // =====================
    // Box Geometry Helper
    // =====================

    createBoxVertices(
        minX, maxX,
        minY, maxY,
        minZ, maxZ
    ) {

        return [

            // Front face
            vec3(minX, minY, maxZ),
            vec3(maxX, minY, maxZ),
            vec3(maxX, maxY, maxZ),

            vec3(minX, minY, maxZ),
            vec3(maxX, maxY, maxZ),
            vec3(minX, maxY, maxZ),



            // Back face
            vec3(maxX, minY, minZ),
            vec3(minX, minY, minZ),
            vec3(minX, maxY, minZ),

            vec3(maxX, minY, minZ),
            vec3(minX, maxY, minZ),
            vec3(maxX, maxY, minZ),



            // Left face
            vec3(minX, minY, minZ),
            vec3(minX, minY, maxZ),
            vec3(minX, maxY, maxZ),

            vec3(minX, minY, minZ),
            vec3(minX, maxY, maxZ),
            vec3(minX, maxY, minZ),



            // Right face
            vec3(maxX, minY, maxZ),
            vec3(maxX, minY, minZ),
            vec3(maxX, maxY, minZ),

            vec3(maxX, minY, maxZ),
            vec3(maxX, maxY, minZ),
            vec3(maxX, maxY, maxZ),



            // Top face
            vec3(minX, maxY, maxZ),
            vec3(maxX, maxY, maxZ),
            vec3(maxX, maxY, minZ),

            vec3(minX, maxY, maxZ),
            vec3(maxX, maxY, minZ),
            vec3(minX, maxY, minZ),



            // Bottom face
            vec3(minX, minY, minZ),
            vec3(maxX, minY, minZ),
            vec3(maxX, minY, maxZ),

            vec3(minX, minY, minZ),
            vec3(maxX, minY, maxZ),
            vec3(minX, minY, maxZ),
        ];
    }



    // =====================
    // Ellipse Geometry Helper
    // 바닥에 누운 타원
    // =====================

    createEllipseVertices(
        centerX,
        y,
        centerZ,
        radiusX,
        radiusZ,
        segments
    ) {

        const vertices = [];

        for (let i = 0; i < segments; i++) {

            const angle1 =
                (i / segments) * Math.PI * 2.0;

            const angle2 =
                ((i + 1) / segments) * Math.PI * 2.0;

            vertices.push(
                vec3(centerX, y, centerZ)
            );

            vertices.push(
                vec3(
                    centerX + Math.cos(angle1) * radiusX,
                    y,
                    centerZ + Math.sin(angle1) * radiusZ
                )
            );

            vertices.push(
                vec3(
                    centerX + Math.cos(angle2) * radiusX,
                    y,
                    centerZ + Math.sin(angle2) * radiusZ
                )
            );
        }

        return vertices;
    }



    // =====================
    // Vertical Ellipse Geometry Helper
    // 문 뒤에 세워진 타원
    // =====================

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



    // =====================
    // Texture Coordinate Helper
    // =====================

    createBoxTexCoords() {

        const faceUV = [

            vec2(0, 0),
            vec2(1, 0),
            vec2(1, 1),

            vec2(0, 0),
            vec2(1, 1),
            vec2(0, 1),
        ];

        let texCoords = [];

        for (let i = 0; i < 6; i++) {
            texCoords = texCoords.concat(faceUV);
        }

        return texCoords;
    }



    // =====================
    // Buffer Helper
    // =====================

    createBuffer(vertices) {

        const gl = this.gl;

        const buffer = gl.createBuffer();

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



    // =====================
    // Animation Control
    // =====================

    open() {

        if (this.isOpen) {
            return;
        }

        this.isOpening = true;
    }



    update() {

        this.glowTime += this.glowSpeed;



        if (!this.isOpening) {
            return;
        }

        this.openAngle += this.openSpeed;

        if (this.openAngle >= this.maxOpenAngle) {
            this.openAngle = this.maxOpenAngle;
            this.isOpening = false;
            this.isOpen = true;
        }
    }



    // =====================
    // Render
    // =====================

    render(viewMatrix, projectionMatrix, time) {

        const frameModelMatrix =
            translate(this.position);

        const panelModelMatrix =
            this.getDoorPanelModelMatrix();

        const portalGlowModelMatrix =
            this.getPortalGlowModelMatrix();



        // 0. 문 아래 그림자
        this.drawPart(
            this.shadowBuffer,
            null,
            this.shadowVertices.length,
            frameModelMatrix,
            vec4(0.78, 0.78, 0.76, 1.0),
            false
        );

        // 0.5 문 밖으로 흘러나오는 약한 외곽 아우라
        this.drawPortalPart(
            this.outerAuraBuffer,
            this.outerAuraVertices.length,
            portalGlowModelMatrix,
            viewMatrix,
            projectionMatrix,
            time,
            vec4(0.38, 0.18, 0.95, 1.0),
            1.45,
            0.45,
            vec2(4.80, 7.00)
        );

        // 1. 문 뒤쪽 아우라
        this.drawPortalPart(
            this.portalGlowBuffer,
            this.portalGlowVertices.length,
            portalGlowModelMatrix,
            viewMatrix,
            projectionMatrix,
            time,
            vec4(0.45, 0.25, 1.00, 1.0),
            1.25,
            0.55,
            vec2(1.35, 2.35)
        );



        // 2. 문 뒤쪽 어두운 포털 중심
        this.drawPortalPart(
            this.portalBuffer,
            this.portalVertices.length,
            frameModelMatrix,
            viewMatrix,
            projectionMatrix,
            time,
            vec4(0.08, 0.02, 0.18, 1.0),
            0.95,
            0.85,
            vec2(0.95, 1.90)
        );



        // 3. 문 본체
        this.drawPart(
            this.panelBuffer,
            this.panelTexCoordBuffer,
            this.panelVertices.length,
            panelModelMatrix,
            vec4(1.0, 1.0, 1.0, 1.0),
            true
        );



        // 4. 문 손잡이
        this.drawPart(
            this.handleBuffer,
            null,
            this.handleVertices.length,
            panelModelMatrix,
            vec4(0.85, 0.65, 0.25, 1.0),
            false
        );



        // 5. 왼쪽 문틀
        this.drawPart(
            this.leftFrameBuffer,
            null,
            this.leftFrameVertices.length,
            frameModelMatrix,
            vec4(0.02, 0.02, 0.02, 1.0),
            false
        );



        // 6. 오른쪽 문틀
        this.drawPart(
            this.rightFrameBuffer,
            null,
            this.rightFrameVertices.length,
            frameModelMatrix,
            vec4(0.02, 0.02, 0.02, 1.0),
            false
        );



        // 7. 위쪽 문틀
        this.drawPart(
            this.topFrameBuffer,
            null,
            this.topFrameVertices.length,
            frameModelMatrix,
            vec4(0.02, 0.02, 0.02, 1.0),
            false
        );
    }



    // =====================
    // Door Panel Matrix
    // =====================

    getDoorPanelModelMatrix() {

        let modelMatrix = mat4();

        modelMatrix = mult(
            translate(this.position),
            modelMatrix
        );

        modelMatrix = mult(
            modelMatrix,
            translate(-1.05, 0.0, 0.0)
        );

        modelMatrix = mult(
            modelMatrix,
            rotateY(-this.openAngle)
        );

        modelMatrix = mult(
            modelMatrix,
            translate(1.05, 0.0, 0.0)
        );

        return modelMatrix;
    }



    // =====================
    // Portal Glow Matrix
    // =====================

    getPortalGlowModelMatrix() {

        const pulse =
            1.0 +
            Math.sin(this.glowTime) *
            this.glowScaleAmount;

        let modelMatrix = mat4();

        modelMatrix = mult(
            translate(this.position),
            modelMatrix
        );

        modelMatrix = mult(
            modelMatrix,
            translate(0.0, 2.05, 0.0)
        );

        modelMatrix = mult(
            modelMatrix,
            scalem(pulse, pulse, 1.0)
        );

        modelMatrix = mult(
            modelMatrix,
            translate(0.0, -2.05, 0.0)
        );

        return modelMatrix;
    }



    // =====================
    // Basic Shader Draw
    // =====================

    drawPart(
        buffer,
        texCoordBuffer,
        vertexCount,
        modelMatrix,
        color,
        useTexture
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



        if (texCoordBuffer && this.aTexCoord !== -1) {

            gl.bindBuffer(
                gl.ARRAY_BUFFER,
                texCoordBuffer
            );

            gl.vertexAttribPointer(
                this.aTexCoord,
                2,
                gl.FLOAT,
                false,
                0,
                0
            );

            gl.enableVertexAttribArray(
                this.aTexCoord
            );
        }
        else if (this.aTexCoord !== -1) {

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

        gl.uniform1i(
            this.uUseFog,
            false
        );

        gl.uniform1i(
            this.uUseTexture,
            useTexture
        );



        if (useTexture && this.texture) {

            gl.activeTexture(gl.TEXTURE0);

            gl.bindTexture(
                gl.TEXTURE_2D,
                this.texture
            );

            gl.uniform1i(
                this.uTexture,
                0
            );
        }



        gl.drawArrays(
            gl.TRIANGLES,
            0,
            vertexCount
        );
    }



    // =====================
    // Portal Shader Draw
    // =====================

    drawPortalPart(
        buffer,
        vertexCount,
        modelMatrix,
        viewMatrix,
        projectionMatrix,
        time,
        color,
        intensity,
        alpha,
        auraRadius
    ) {

        const gl = this.gl;

        gl.useProgram(
            this.portalProgram
        );



        gl.enable(gl.BLEND);

        gl.blendFunc(
            gl.SRC_ALPHA,
            gl.ONE_MINUS_SRC_ALPHA
        );

        gl.depthMask(false);



        gl.bindBuffer(
            gl.ARRAY_BUFFER,
            buffer
        );

        gl.vertexAttribPointer(
            this.portalAPosition,
            3,
            gl.FLOAT,
            false,
            0,
            0
        );

        gl.enableVertexAttribArray(
            this.portalAPosition
        );



        gl.uniformMatrix4fv(
            this.portalUModel,
            false,
            flatten(modelMatrix)
        );

        gl.uniformMatrix4fv(
            this.portalUView,
            false,
            flatten(viewMatrix)
        );

        gl.uniformMatrix4fv(
            this.portalUProjection,
            false,
            flatten(projectionMatrix)
        );

        gl.uniform1f(
            this.portalUTime,
            time
        );

        gl.uniform4fv(
            this.portalUColor,
            flatten(color)
        );

        gl.uniform1f(
            this.portalUIntensity,
            intensity
        );

        gl.uniform1f(
            this.portalUAlpha,
            alpha
        );

        gl.uniform2fv(
            this.portalUAuraRadius,
            flatten(auraRadius)
        );



        gl.drawArrays(
            gl.TRIANGLES,
            0,
            vertexCount
        );



        gl.depthMask(true);

        gl.disable(gl.BLEND);

        gl.useProgram(
            this.program
        );
    }



    // =====================
    // Interaction Helper
    // =====================

    getDistanceTo(point) {

        const dx = this.position[0] - point[0];
        const dz = this.position[2] - point[2];

        return Math.sqrt(
            dx * dx +
            dz * dz
        );
    }
}
