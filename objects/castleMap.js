export class CastleMap {

    constructor(gl, program) {

        this.gl = gl;
        this.program = program;



        // =====================
        // Shader Locations
        // =====================

        this.aPosition =
            gl.getAttribLocation(this.program, "aPosition");

        this.aTexCoord =
            gl.getAttribLocation(this.program, "aTexCoord");

        this.uModel =
            gl.getUniformLocation(this.program, "uModel");

        this.uColor =
            gl.getUniformLocation(this.program, "uColor");

        this.uUseTexture =
            gl.getUniformLocation(this.program, "uUseTexture");

        this.uTexture =
            gl.getUniformLocation(this.program, "uTexture");

        this.uApplyFog =
            gl.getUniformLocation(this.program, "uApplyFog");



        // =====================
        // Interaction State
        // =====================

        this.isEntranceActivated = false;



        // =====================
        // Textures
        // =====================

        this.textures = {
            ground: null,
            rock: null,
            rune: null,
            stone: null,
            roof: null,
            bark: null,
            leaves: null,
        };



        // =====================
        // Base Geometry
        // =====================

        this.groundVertices =
            this.createTerrainVertices(
                -90, 90,
                -90, 45,
                6.0
            );

        this.platformVertices =
            this.createBoxVertices(
                -10, 10,
                0.0, 1.0,
                -35, -18
            );

        this.mainBodyVertices =
            this.createBoxVertices(
                -7.5, 7.5,
                1.0, 8.0,
                -32, -22
            );

        this.mainTowerVertices =
            this.createBoxVertices(
                -2.5, 2.5,
                8.0, 18.0,
                -30.5, -24.5
            );

        this.towerTopVertices =
            this.createBoxVertices(
                -3.2, 3.2,
                18.0, 20.0,
                -31.2, -23.8
            );



        // =====================
        // Tower Module Geometry
        // =====================

        this.towerBodyUnitVertices =
            this.createBoxVertices(
                -0.5, 0.5,
                0.0, 1.0,
                -0.5, 0.5
            );

        this.towerSpireUnitVertices =
            this.createPyramidVertices(
                -0.6, 0.6,
                0.0, 1.0,
                -0.6, 0.6
            );



        // =====================
        // Entrance / Stairs
        // =====================

        this.entranceBlockVertices =
            this.createBoxVertices(
                -2.4, 2.4,
                1.0, 5.0,
                -21.9, -20.6
            );

        this.entranceDoorVertices =
            this.createBoxVertices(
                -1.25, 1.25,
                1.0, 3.8,
                -20.55, -20.45
            );

        this.stair1Vertices =
            this.createBoxVertices(
                -4.2, 4.2,
                0.05, 0.30,
                -18.5, -16.8
            );

        this.stair2Vertices =
            this.createBoxVertices(
                -3.5, 3.5,
                0.30, 0.55,
                -19.2, -17.7
            );

        this.stair3Vertices =
            this.createBoxVertices(
                -2.8, 2.8,
                0.55, 0.80,
                -20.0, -18.6
            );



        // =====================
        // Glow Geometry
        // =====================

        this.glowWindowUnitVertices =
            this.createVerticalPlaneVertices();

        this.magicCoreVertices =
            this.createVerticalEllipseVertices(
                0.0,
                6.2,
                -21.85,
                1.15,
                1.15,
                64
            );

        this.entranceGlowVertices =
            this.createVerticalEllipseVertices(
                0.0,
                4.35,
                -20.40,
                0.65,
                0.35,
                48
            );



        // =====================
        // Forest Geometry
        // =====================

        this.treeTrunkUnitVertices =
            this.createBoxVertices(
                -0.15, 0.15,
                0.0, 1.0,
                -0.15, 0.15
            );

        this.treeLeafUnitVertices =
            this.createPyramidVertices(
                -0.75, 0.75,
                0.0, 1.5,
                -0.75, 0.75
            );



        // =====================
        // Torch Geometry
        // =====================

        this.torchPoleUnitVertices =
            this.createBoxVertices(
                -0.055, 0.055,
                0.0, 1.0,
                -0.055, 0.055
            );

        this.torchHeadUnitVertices =
            this.createBoxVertices(
                -0.22, 0.22,
                0.0, 0.18,
                -0.22, 0.22
            );

        this.torchFlameUnitVertices =
            this.createVerticalEllipseVertices(
                0.0,
                0.0,
                0.0,
                0.35,
                0.65,
                32
            );

        this.torchGroundGlowUnitVertices =
            this.createHorizontalEllipseVertices(
                0.0,
                0.0,
                0.0,
                1.0,
                1.0,
                48
            );

        this.fogPuffUnitVertices =
            this.createVerticalEllipseVertices(
                0.0,
                0.0,
                0.0,
                1.0,
                1.0,
                64
            );



        // =====================
        // Foreground Props Geometry
        // =====================

        this.rockUnitVertices =
            this.createIrregularRockVertices();

        this.runeStoneUnitVertices =
            this.createBoxVertices(
                -0.55, 0.55,
                0.0, 2.8,
                -0.22, 0.22
            );

        this.runeGlowUnitVertices =
            this.createVerticalPlaneVertices();

        this.deadTreeTrunkUnitVertices =
            this.createBoxVertices(
                -0.08, 0.08,
                0.0, 1.0,
                -0.08, 0.08
            );

        this.deadTreeBranchUnitVertices =
            this.createBoxVertices(
                -0.06, 0.06,
                0.0, 1.0,
                -0.06, 0.06
            );



        // =====================
        // Texture Coordinates
        // =====================

        this.planeTexCoords =
            this.createPlaneTexCoords();

        this.groundTexCoords =
            this.createTerrainTexCoords(this.groundVertices);

        this.boxTexCoords =
            this.createBoxTexCoords();

        this.pyramidTexCoords =
            this.createPyramidTexCoords();



        // =====================
        // Buffers
        // =====================

        this.groundBuffer =
            this.createBuffer(this.groundVertices);

        this.platformBuffer =
            this.createBuffer(this.platformVertices);

        this.mainBodyBuffer =
            this.createBuffer(this.mainBodyVertices);

        this.mainTowerBuffer =
            this.createBuffer(this.mainTowerVertices);

        this.towerTopBuffer =
            this.createBuffer(this.towerTopVertices);

        this.towerBodyUnitBuffer =
            this.createBuffer(this.towerBodyUnitVertices);

        this.towerSpireUnitBuffer =
            this.createBuffer(this.towerSpireUnitVertices);

        this.entranceBlockBuffer =
            this.createBuffer(this.entranceBlockVertices);

        this.entranceDoorBuffer =
            this.createBuffer(this.entranceDoorVertices);

        this.stair1Buffer =
            this.createBuffer(this.stair1Vertices);

        this.stair2Buffer =
            this.createBuffer(this.stair2Vertices);

        this.stair3Buffer =
            this.createBuffer(this.stair3Vertices);

        this.glowWindowUnitBuffer =
            this.createBuffer(this.glowWindowUnitVertices);

        this.magicCoreBuffer =
            this.createBuffer(this.magicCoreVertices);

        this.entranceGlowBuffer =
            this.createBuffer(this.entranceGlowVertices);

        this.treeTrunkUnitBuffer =
            this.createBuffer(this.treeTrunkUnitVertices);

        this.treeLeafUnitBuffer =
            this.createBuffer(this.treeLeafUnitVertices);

        this.torchPoleUnitBuffer =
            this.createBuffer(this.torchPoleUnitVertices);

        this.torchHeadUnitBuffer =
            this.createBuffer(this.torchHeadUnitVertices);

        this.torchFlameUnitBuffer =
            this.createBuffer(this.torchFlameUnitVertices);

        this.torchGroundGlowUnitBuffer =
            this.createBuffer(this.torchGroundGlowUnitVertices);

        this.fogPuffUnitBuffer =
            this.createBuffer(this.fogPuffUnitVertices);

        this.rockUnitBuffer =
            this.createBuffer(this.rockUnitVertices);

        this.runeStoneUnitBuffer =
            this.createBuffer(this.runeStoneUnitVertices);

        this.runeGlowUnitBuffer =
            this.createBuffer(this.runeGlowUnitVertices);

        this.deadTreeTrunkUnitBuffer =
            this.createBuffer(this.deadTreeTrunkUnitVertices);

        this.deadTreeBranchUnitBuffer =
            this.createBuffer(this.deadTreeBranchUnitVertices);

        this.planeTexCoordBuffer =
            this.createBuffer(this.planeTexCoords);

        this.groundTexCoordBuffer =
            this.createBuffer(this.groundTexCoords);

        this.boxTexCoordBuffer =
            this.createBuffer(this.boxTexCoords);

        this.rockTexCoordBuffer =
            this.createBuffer(
                this.createRockTexCoords(this.rockUnitVertices)
            );

        this.pyramidTexCoordBuffer =
            this.createBuffer(this.pyramidTexCoords);



        // =====================
        // Generated Scenery
        // =====================

        this.torchLayout =
            this.createTorchLayout();

        this.scenery =
            this.createNaturalScenery();
    }



    // =====================
    // Texture Setter
    // =====================

    setTextures(textures) {

        this.textures.ground = textures.ground || null;
        this.textures.rock = textures.rock || null;
        this.textures.rune = textures.rune || null;
        this.textures.stone = textures.stone || null;
        this.textures.roof = textures.roof || null;
        this.textures.bark = textures.bark || null;
        this.textures.leaves = textures.leaves || null;
    }



    // =====================
    // Animation Helpers
    // =====================

    getGlowPulse(time) {

        return 0.85 + Math.sin(time * 2.2) * 0.15;
    }



    getSceneLights(time = 0.0) {

        const lights = [];

        for (let i = 0; i < this.torchLayout.length; i++) {

            const torch =
                this.torchLayout[i];

            const groundY =
                this.getTerrainHeight(
                    torch[0],
                    torch[1]
                );

            const flicker =
                0.92 + Math.sin(time * 5.0 + i * 1.7) * 0.08;

            lights.push({
                position:
                    vec3(
                        torch[0],
                        groundY + torch[2] + torch[3] * 0.95,
                        torch[1]
                    ),
                color:
                    vec3(0.30, 0.86, 1.0),
                radius:
                    30.4 + torch[3] * 2.2,
                intensity:
                    (0.68 + torch[3] * 0.14) * flicker,
            });
        }

        lights.push({
            position:
                vec3(0.0, 6.2, -21.4),
            color:
                vec3(0.22, 0.76, 1.0),
            radius:
                12.0,
            intensity:
                0.58,
        });

        lights.push({
            position:
                vec3(0.0, 4.35, -19.8),
            color:
                vec3(0.20, 0.88, 1.0),
            radius:
                8.2,
            intensity:
                0.54,
        });

        lights.push({
            position:
                vec3(0.0, 14.8, -24.2),
            color:
                vec3(0.18, 0.62, 1.0),
            radius:
                10.5,
            intensity:
                0.40,
        });

        for (let i = 0; i < this.scenery.runeStones.length; i++) {

            const runeStone =
                this.scenery.runeStones[i];

            lights.push({
                position:
                    vec3(
                        runeStone[0],
                        1.8 * runeStone[2],
                        runeStone[1]
                    ),
                color:
                    vec3(0.18, 0.55, 1.0),
                radius:
                    3.7,
                intensity:
                    0.24,
            });
        }

        return lights.slice(0, 16);
    }



    // =====================
    // Scenery Layout
    // =====================

    createTorchLayout() {

        return [
            [-8.5,  12.0, 3.15, 1.20],
            [ 8.5,  12.0, 3.15, 1.20],

            [-7.2,   5.0, 3.00, 1.10],
            [ 7.2,   5.0, 3.00, 1.10],

            [-6.0,  -2.0, 2.80, 1.00],
            [ 6.0,  -2.0, 2.80, 1.00],

            [-4.6,  -9.0, 2.60, 0.92],
            [ 4.6,  -9.0, 2.60, 0.92],

            [-3.2, -15.0, 2.45, 0.85],
            [ 3.2, -15.0, 2.45, 0.85],
        ];
    }



    createNaturalScenery() {

        const scenery = {
            trees: [],
            rocks: [],
            runeStones: [
                [-11.5,  -7.5, 1.18,  14],
                [ 11.4,  -9.6, 1.14, -13],
                [ -8.4, -18.8, 1.05,  -9],
                [  8.5, -18.0, 1.04,   8],
            ],
            deadTrees: [
                [-15.5,  -5.0, 3.8, 0.75,  18],
                [ 15.5,  -6.7, 4.2, 0.80, -22],
                [-18.5, -24.0, 3.6, 0.70, -12],
                [ 18.8, -25.0, 3.7, 0.72,  14],
                [-24.0, -37.0, 3.9, 0.78,  10],
                [ 24.0, -39.5, 4.1, 0.82, -18],
            ],
        };

        const treeBands = [
            { side: -1, count: 32, minZ: -42, maxZ: 24, minX: 8, maxX: 34 },
            { side:  1, count: 32, minZ: -42, maxZ: 24, minX: 8, maxX: 36 },
            { side: -1, count: 12, minZ: -58, maxZ: -42, minX: 5, maxX: 24 },
            { side:  1, count: 12, minZ: -58, maxZ: -42, minX: 5, maxX: 24 },
        ];

        for (let bandIndex = 0; bandIndex < treeBands.length; bandIndex++) {

            const band =
                treeBands[bandIndex];

            for (let i = 0; i < band.count; i++) {

                const seed =
                    bandIndex * 97 + i * 13;

                const zStep =
                    (band.maxZ - band.minZ) / band.count;

                const z =
                    band.minZ + zStep * (i + 0.35 + this.seededNoise(seed) * 0.7);

                const corridorExtra =
                    Math.max(0.0, 5.5 - Math.abs(z + 7.0) * 0.11);

                const x =
                    band.side * (
                        band.minX +
                        corridorExtra +
                        this.seededNoise(seed + 2.1) * (band.maxX - band.minX)
                    );

                if (!this.isSceneryClear(x, z, 2.0)) {
                    continue;
                }

                const trunkHeight =
                    2.0 + this.seededNoise(seed + 4.3) * 0.9;

                const leafHeight =
                    3.3 + this.seededNoise(seed + 5.7) * 1.2;

                const scaleValue =
                    1.12 + this.seededNoise(seed + 6.5) * 0.55;

                scenery.trees.push([
                    x,
                    z,
                    trunkHeight,
                    leafHeight,
                    scaleValue
                ]);
            }
        }

        for (let i = 0; i < 58; i++) {

            const seed =
                400 + i * 19;

            const side =
                this.seededNoise(seed) < 0.5 ? -1 : 1;

            const z =
                -42.0 + this.seededNoise(seed + 1.4) * 62.0;

            const pathWidth =
                6.0 + Math.max(0.0, 13.5 - Math.abs(z + 10.0) * 0.24);

            const x =
                side * (pathWidth + this.seededNoise(seed + 2.8) * 18.0);

            if (!this.isSceneryClear(x, z, 1.9)) {
                continue;
            }

            const sx =
                0.55 + this.seededNoise(seed + 3.6) * 1.35;

            const sy =
                0.18 + this.seededNoise(seed + 4.2) * 0.50;

            const sz =
                0.45 + this.seededNoise(seed + 5.8) * 0.85;

            scenery.rocks.push([
                x,
                z,
                sx,
                sy,
                sz,
                this.seededNoise(seed + 7.1) * 120.0 - 60.0
            ]);
        }

        return scenery;
    }



    seededNoise(value) {

        const raw =
            Math.sin(value * 12.9898) * 43758.5453;

        return raw - Math.floor(raw);
    }



    isSceneryClear(x, z, radius) {

        if (
            x > -14.0 - radius &&
            x < 14.0 + radius &&
            z > -38.0 - radius &&
            z < -16.0 + radius
        ) {
            return false;
        }

        const pathHalfWidth =
            3.8 + Math.max(0.0, 12.0 - Math.abs(z + 2.0) * 0.22);

        if (
            z > -18.5 - radius &&
            z < 16.5 + radius &&
            Math.abs(x) < pathHalfWidth + radius
        ) {
            return false;
        }

        for (let i = 0; i < this.torchLayout.length; i++) {

            const torch =
                this.torchLayout[i];

            const dx =
                x - torch[0];

            const dz =
                z - torch[1];

            if (Math.sqrt(dx * dx + dz * dz) < 1.6 + radius) {
                return false;
            }
        }

        return true;
    }



    // =====================
    // Geometry Helpers
    // =====================

    createPlaneVertices(minX, maxX, minZ, maxZ) {

        return [
            vec3(minX, 0.0, minZ),
            vec3(maxX, 0.0, minZ),
            vec3(maxX, 0.0, maxZ),

            vec3(minX, 0.0, minZ),
            vec3(maxX, 0.0, maxZ),
            vec3(minX, 0.0, maxZ),
        ];
    }



    createTerrainVertices(minX, maxX, minZ, maxZ, cellSize) {

        const vertices = [];

        for (let x = minX; x < maxX; x += cellSize) {

            for (let z = minZ; z < maxZ; z += cellSize) {

                const nextX =
                    Math.min(x + cellSize, maxX);

                const nextZ =
                    Math.min(z + cellSize, maxZ);

                const p1 =
                    vec3(x, this.getTerrainHeight(x, z), z);

                const p2 =
                    vec3(nextX, this.getTerrainHeight(nextX, z), z);

                const p3 =
                    vec3(nextX, this.getTerrainHeight(nextX, nextZ), nextZ);

                const p4 =
                    vec3(x, this.getTerrainHeight(x, nextZ), nextZ);

                vertices.push(p1);
                vertices.push(p2);
                vertices.push(p3);

                vertices.push(p1);
                vertices.push(p3);
                vertices.push(p4);
            }
        }

        return vertices;
    }



    getTerrainHeight(x, z) {

        const castleFlatten =
            this.smoothRectMask(x, z, -14.0, 14.0, -39.0, -15.5, 8.0);

        const pathFlatten =
            1.0 - this.smoothstep(3.5, 9.0, Math.abs(x));

        const routeRange =
            1.0 - this.smoothstep(16.0, 26.0, Math.abs(z + 1.0));

        const flatten =
            Math.max(
                castleFlatten,
                pathFlatten * routeRange * 0.85
            );

        const broad =
            Math.sin(x * 0.115 + z * 0.047) * 0.18 +
            Math.sin(z * 0.135 - x * 0.031) * 0.13;

        const detail =
            (this.seededNoise(x * 0.37 + z * 0.19) - 0.5) * 0.12;

        return (broad + detail) * (1.0 - flatten);
    }



    smoothRectMask(x, z, minX, maxX, minZ, maxZ, softness) {

        const dx =
            Math.max(minX - x, 0.0, x - maxX);

        const dz =
            Math.max(minZ - z, 0.0, z - maxZ);

        const distance =
            Math.sqrt(dx * dx + dz * dz);

        return 1.0 - this.smoothstep(0.0, softness, distance);
    }



    smoothstep(edge0, edge1, value) {

        const t =
            Math.max(
                0.0,
                Math.min(
                    1.0,
                    (value - edge0) / (edge1 - edge0)
                )
            );

        return t * t * (3.0 - 2.0 * t);
    }



    createBoxVertices(minX, maxX, minY, maxY, minZ, maxZ) {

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



    createPyramidVertices(minX, maxX, baseY, apexY, minZ, maxZ) {

        const centerX =
            (minX + maxX) * 0.5;

        const centerZ =
            (minZ + maxZ) * 0.5;

        const apex =
            vec3(centerX, apexY, centerZ);

        return [
            vec3(minX, baseY, maxZ),
            vec3(maxX, baseY, maxZ),
            apex,

            vec3(maxX, baseY, maxZ),
            vec3(maxX, baseY, minZ),
            apex,

            vec3(maxX, baseY, minZ),
            vec3(minX, baseY, minZ),
            apex,

            vec3(minX, baseY, minZ),
            vec3(minX, baseY, maxZ),
            apex,

            vec3(minX, baseY, minZ),
            vec3(maxX, baseY, minZ),
            vec3(maxX, baseY, maxZ),

            vec3(minX, baseY, minZ),
            vec3(maxX, baseY, maxZ),
            vec3(minX, baseY, maxZ),
        ];
    }



    createVerticalPlaneVertices() {

        return [
            vec3(-0.5, -0.5, 0.0),
            vec3( 0.5, -0.5, 0.0),
            vec3( 0.5,  0.5, 0.0),

            vec3(-0.5, -0.5, 0.0),
            vec3( 0.5,  0.5, 0.0),
            vec3(-0.5,  0.5, 0.0),
        ];
    }



    createVerticalEllipseVertices(centerX, centerY, z, radiusX, radiusY, segments) {

        const vertices = [];

        for (let i = 0; i < segments; i++) {

            const angle1 =
                (i / segments) * Math.PI * 2.0;

            const angle2 =
                ((i + 1) / segments) * Math.PI * 2.0;

            vertices.push(vec3(centerX, centerY, z));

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



    createHorizontalEllipseVertices(centerX, y, centerZ, radiusX, radiusZ, segments) {

        const vertices = [];

        for (let i = 0; i < segments; i++) {

            const angle1 =
                (i / segments) * Math.PI * 2.0;

            const angle2 =
                ((i + 1) / segments) * Math.PI * 2.0;

            vertices.push(vec3(centerX, y, centerZ));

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



    createIrregularRockVertices() {

        const bottom = [
            vec3(-0.58, 0.00,  0.28),
            vec3(-0.30, 0.00,  0.53),
            vec3( 0.18, 0.00,  0.48),
            vec3( 0.54, 0.00,  0.22),
            vec3( 0.47, 0.00, -0.34),
            vec3( 0.02, 0.00, -0.56),
            vec3(-0.46, 0.00, -0.42),
        ];

        const middle = [
            vec3(-0.48, 0.42,  0.23),
            vec3(-0.24, 0.53,  0.42),
            vec3( 0.20, 0.47,  0.39),
            vec3( 0.44, 0.38,  0.16),
            vec3( 0.38, 0.50, -0.27),
            vec3( 0.00, 0.45, -0.45),
            vec3(-0.38, 0.36, -0.32),
        ];

        const top =
            vec3(-0.05, 0.82, -0.03);

        const bottomCenter =
            vec3(0.0, 0.0, 0.0);

        const vertices = [];

        for (let i = 0; i < middle.length; i++) {

            const next =
                (i + 1) % middle.length;

            vertices.push(bottom[i]);
            vertices.push(bottom[next]);
            vertices.push(middle[next]);

            vertices.push(bottom[i]);
            vertices.push(middle[next]);
            vertices.push(middle[i]);

            vertices.push(middle[i]);
            vertices.push(middle[next]);
            vertices.push(top);

            vertices.push(bottomCenter);
            vertices.push(bottom[i]);
            vertices.push(bottom[next]);
        }

        return vertices;
    }



    // =====================
    // Texture Coordinate Helpers
    // =====================

    createPlaneTexCoords() {

        return [
            vec2(0.0, 0.0),
            vec2(1.0, 0.0),
            vec2(1.0, 1.0),

            vec2(0.0, 0.0),
            vec2(1.0, 1.0),
            vec2(0.0, 1.0),
        ];
    }



    createTerrainTexCoords(vertices) {

        const texCoords = [];

        for (let i = 0; i < vertices.length; i++) {

            const vertex =
                vertices[i];

            texCoords.push(
                vec2(
                    (vertex[0] + 90.0) * 0.07,
                    (vertex[2] + 90.0) * 0.07
                )
            );
        }

        return texCoords;
    }



    createBoxTexCoords() {

        const faceUV = [
            vec2(0.0, 0.0),
            vec2(1.0, 0.0),
            vec2(1.0, 1.0),

            vec2(0.0, 0.0),
            vec2(1.0, 1.0),
            vec2(0.0, 1.0),
        ];

        let texCoords = [];

        for (let i = 0; i < 6; i++) {
            texCoords =
                texCoords.concat(faceUV);
        }

        return texCoords;
    }



    createPyramidTexCoords() {

        const sideUV = [
            vec2(0.0, 0.0),
            vec2(1.0, 0.0),
            vec2(0.5, 1.0),
        ];

        const bottomUV = [
            vec2(0.0, 0.0),
            vec2(1.0, 0.0),
            vec2(1.0, 1.0),

            vec2(0.0, 0.0),
            vec2(1.0, 1.0),
            vec2(0.0, 1.0),
        ];

        let texCoords = [];

        for (let i = 0; i < 4; i++) {
            texCoords =
                texCoords.concat(sideUV);
        }

        texCoords =
            texCoords.concat(bottomUV);

        return texCoords;
    }



    createRockTexCoords(vertices) {

        const texCoords = [];

        for (let i = 0; i < vertices.length; i++) {

            const vertex =
                vertices[i];

            texCoords.push(
                vec2(
                    vertex[0] + 0.5,
                    vertex[2] + vertex[1] * 0.35 + 0.5
                )
            );
        }

        return texCoords;
    }



    // =====================
    // Buffer Helper
    // =====================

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



    // =====================
    // Main Render
    // =====================

    render(time = 0.0) {

        const glowPulse =
            this.getGlowPulse(time);

        // Ground
        this.drawTexturedPart(
            this.groundBuffer,
            this.groundTexCoordBuffer,
            this.groundVertices.length,
            mat4(),
            vec4(0.018, 0.026, 0.025, 1.0),
            this.textures.ground,
            true
        );

        // Foreground props
        this.renderForegroundProps(glowPulse);

        // Castle base
        this.drawTexturedPart(
            this.platformBuffer,
            this.boxTexCoordBuffer,
            this.platformVertices.length,
            mat4(),
            vec4(0.15, 0.16, 0.17, 1.0),
            this.textures.stone,
            true
        );

        // Stairs
        this.drawTexturedPart(
            this.stair1Buffer,
            this.boxTexCoordBuffer,
            this.stair1Vertices.length,
            mat4(),
            vec4(0.13, 0.14, 0.15, 1.0),
            this.textures.stone,
            true
        );

        this.drawTexturedPart(
            this.stair2Buffer,
            this.boxTexCoordBuffer,
            this.stair2Vertices.length,
            mat4(),
            vec4(0.15, 0.16, 0.17, 1.0),
            this.textures.stone,
            true
        );

        this.drawTexturedPart(
            this.stair3Buffer,
            this.boxTexCoordBuffer,
            this.stair3Vertices.length,
            mat4(),
            vec4(0.17, 0.18, 0.19, 1.0),
            this.textures.stone,
            true
        );

        // Main body
        this.drawTexturedPart(
            this.mainBodyBuffer,
            this.boxTexCoordBuffer,
            this.mainBodyVertices.length,
            mat4(),
            vec4(0.18, 0.19, 0.20, 1.0),
            this.textures.stone,
            true
        );

        this.drawTexturedPart(
            this.entranceBlockBuffer,
            this.boxTexCoordBuffer,
            this.entranceBlockVertices.length,
            mat4(),
            vec4(0.16, 0.17, 0.18, 1.0),
            this.textures.stone,
            true
        );

        this.drawPart(
            this.entranceDoorBuffer,
            this.entranceDoorVertices.length,
            mat4(),
            vec4(0.010, 0.014, 0.018, 1.0),
            false
        );

        // Core glow
        this.drawGlowPart(
            this.magicCoreBuffer,
            this.magicCoreVertices.length,
            mat4(),
            vec4(
                0.10 * glowPulse,
                0.85 * glowPulse,
                1.0,
                0.82 + glowPulse * 0.12
            )
        );

        const entranceGlowColor =
            this.isEntranceActivated
                ? vec4(0.35, 0.95, 1.0, 0.95)
                : vec4(
                    0.10 * glowPulse,
                    0.85 * glowPulse,
                    1.0,
                    0.68 + glowPulse * 0.10
                );

        this.drawGlowPart(
            this.entranceGlowBuffer,
            this.entranceGlowVertices.length,
            mat4(),
            entranceGlowColor
        );

        // Body windows
        this.renderGlowWindow(-4.8, 5.0, -21.85, 0.55, 1.4, glowPulse);
        this.renderGlowWindow(-3.2, 5.0, -21.85, 0.55, 1.4, glowPulse);
        this.renderGlowWindow( 3.2, 5.0, -21.85, 0.55, 1.4, glowPulse);
        this.renderGlowWindow( 4.8, 5.0, -21.85, 0.55, 1.4, glowPulse);

        // Main tower
        this.drawTexturedPart(
            this.mainTowerBuffer,
            this.boxTexCoordBuffer,
            this.mainTowerVertices.length,
            mat4(),
            vec4(0.19, 0.20, 0.22, 1.0),
            this.textures.stone,
            true
        );

        this.drawTexturedPart(
            this.towerTopBuffer,
            this.boxTexCoordBuffer,
            this.towerTopVertices.length,
            mat4(),
            vec4(0.15, 0.16, 0.18, 1.0),
            this.textures.roof || this.textures.stone,
            true
        );

        this.renderGlowWindow(0.0, 12.0, -24.45, 0.75, 3.0, glowPulse);
        this.renderGlowWindow(0.0, 16.0, -24.45, 0.55, 1.8, glowPulse);

        // Castle detail
        this.renderMainTowerGroups(glowPulse);
        this.renderRoofSpires();

        // Environment
        this.renderForest();

        // Route markers
        this.renderTorchLine(glowPulse);

        this.renderFogVolumes(time);
    }



    renderShadow(shadow) {

        this.drawShadowPart(shadow, this.platformBuffer, this.platformVertices.length, mat4());
        this.drawShadowPart(shadow, this.stair1Buffer, this.stair1Vertices.length, mat4());
        this.drawShadowPart(shadow, this.stair2Buffer, this.stair2Vertices.length, mat4());
        this.drawShadowPart(shadow, this.stair3Buffer, this.stair3Vertices.length, mat4());
        this.drawShadowPart(shadow, this.mainBodyBuffer, this.mainBodyVertices.length, mat4());
        this.drawShadowPart(shadow, this.entranceBlockBuffer, this.entranceBlockVertices.length, mat4());
        this.drawShadowPart(shadow, this.entranceDoorBuffer, this.entranceDoorVertices.length, mat4());
        this.drawShadowPart(shadow, this.mainTowerBuffer, this.mainTowerVertices.length, mat4());
        this.drawShadowPart(shadow, this.towerTopBuffer, this.towerTopVertices.length, mat4());

        this.renderShadowMainTowerGroups(shadow);
        this.renderShadowRoofSpires(shadow);
        this.renderShadowForegroundProps(shadow);
        this.renderShadowForest(shadow);
        this.renderShadowTorchLine(shadow);
    }



    drawShadowPart(shadow, buffer, vertexCount, modelMatrix) {

        const gl = this.gl;

        gl.useProgram(shadow.program);

        gl.bindBuffer(
            gl.ARRAY_BUFFER,
            buffer
        );

        gl.vertexAttribPointer(
            shadow.aPosition,
            3,
            gl.FLOAT,
            false,
            0,
            0
        );

        gl.enableVertexAttribArray(
            shadow.aPosition
        );

        gl.uniformMatrix4fv(
            shadow.uModel,
            false,
            flatten(modelMatrix)
        );

        gl.drawArrays(
            gl.TRIANGLES,
            0,
            vertexCount
        );
    }



    renderShadowTower(shadow, x, z, width, depth, bodyHeight, spireHeight) {

        const baseY =
            1.0;

        const bodyModelMatrix =
            mult(
                translate(x, baseY, z),
                scalem(width, bodyHeight, depth)
            );

        this.drawShadowPart(
            shadow,
            this.towerBodyUnitBuffer,
            this.towerBodyUnitVertices.length,
            bodyModelMatrix
        );

        const spireModelMatrix =
            mult(
                translate(x, baseY + bodyHeight, z),
                scalem(width * 1.25, spireHeight, depth * 1.25)
            );

        this.drawShadowPart(
            shadow,
            this.towerSpireUnitBuffer,
            this.towerSpireUnitVertices.length,
            spireModelMatrix
        );
    }



    renderShadowUpperSpire(shadow, x, baseY, z, width, depth, bodyHeight, spireHeight) {

        const bodyModelMatrix =
            mult(
                translate(x, baseY, z),
                scalem(width, bodyHeight, depth)
            );

        this.drawShadowPart(
            shadow,
            this.towerBodyUnitBuffer,
            this.towerBodyUnitVertices.length,
            bodyModelMatrix
        );

        const spireModelMatrix =
            mult(
                translate(x, baseY + bodyHeight, z),
                scalem(width * 1.20, spireHeight, depth * 1.20)
            );

        this.drawShadowPart(
            shadow,
            this.towerSpireUnitBuffer,
            this.towerSpireUnitVertices.length,
            spireModelMatrix
        );
    }



    renderShadowMainTowerGroups(shadow) {

        this.renderShadowTower(shadow, -8.8, -26.0, 2.2, 2.2, 9.0, 3.2);
        this.renderShadowTower(shadow,  8.8, -26.0, 2.2, 2.2, 9.0, 3.2);
        this.renderShadowTower(shadow, -5.5, -34.0, 2.0, 2.0, 11.5, 4.0);
        this.renderShadowTower(shadow,  5.5, -34.0, 2.0, 2.0, 11.5, 4.0);
        this.renderShadowTower(shadow, -5.5, -20.5, 1.4, 1.4, 6.0, 2.2);
        this.renderShadowTower(shadow,  5.5, -20.5, 1.4, 1.4, 6.0, 2.2);
        this.renderShadowTower(shadow, -9.0, -33.0, 1.4, 1.4, 7.0, 2.6);
        this.renderShadowTower(shadow,  9.0, -33.0, 1.4, 1.4, 7.0, 2.6);

        this.renderShadowUpperSpire(shadow, -4.8, 13.0, -27.5, 0.75, 0.75, 3.0, 2.8);
        this.renderShadowUpperSpire(shadow,  4.8, 13.0, -27.5, 0.75, 0.75, 3.0, 2.8);
    }



    renderShadowRoofSpires(shadow) {

        this.renderShadowUpperSpire(shadow, -6.1, 8.0, -22.4, 0.55, 0.55, 2.3, 2.2);
        this.renderShadowUpperSpire(shadow,  6.1, 8.0, -22.4, 0.55, 0.55, 2.3, 2.2);
        this.renderShadowUpperSpire(shadow, -6.1, 8.0, -31.6, 0.55, 0.55, 2.5, 2.4);
        this.renderShadowUpperSpire(shadow,  6.1, 8.0, -31.6, 0.55, 0.55, 2.5, 2.4);
        this.renderShadowUpperSpire(shadow, 0.0, 20.0, -27.5, 0.75, 0.75, 3.0, 3.2);
        this.renderShadowUpperSpire(shadow, -2.2, 20.0, -24.9, 0.38, 0.38, 1.9, 1.8);
        this.renderShadowUpperSpire(shadow,  2.2, 20.0, -24.9, 0.38, 0.38, 1.9, 1.8);
        this.renderShadowUpperSpire(shadow, -2.2, 20.0, -30.1, 0.38, 0.38, 1.9, 1.8);
        this.renderShadowUpperSpire(shadow,  2.2, 20.0, -30.1, 0.38, 0.38, 1.9, 1.8);
    }



    renderShadowForegroundProps(shadow) {

        for (let i = 0; i < this.scenery.rocks.length; i++) {

            const rock =
                this.scenery.rocks[i];

            let modelMatrix =
                mat4();

            modelMatrix =
                mult(translate(rock[0], 0.0, rock[1]), modelMatrix);

            modelMatrix =
                mult(modelMatrix, rotateY(rock[5]));

            modelMatrix =
                mult(modelMatrix, scalem(rock[2], rock[3], rock[4]));

            this.drawShadowPart(
                shadow,
                this.rockUnitBuffer,
                this.rockUnitVertices.length,
                modelMatrix
            );
        }

        for (let i = 0; i < this.scenery.runeStones.length; i++) {

            const runeStone =
                this.scenery.runeStones[i];

            let modelMatrix =
                mat4();

            modelMatrix =
                mult(translate(runeStone[0], 0.0, runeStone[1]), modelMatrix);

            modelMatrix =
                mult(modelMatrix, rotateY(runeStone[3]));

            modelMatrix =
                mult(modelMatrix, scalem(runeStone[2], runeStone[2], runeStone[2]));

            this.drawShadowPart(
                shadow,
                this.runeStoneUnitBuffer,
                this.runeStoneUnitVertices.length,
                modelMatrix
            );
        }

        for (let i = 0; i < this.scenery.deadTrees.length; i++) {

            const deadTree =
                this.scenery.deadTrees[i];

            this.renderShadowDeadTree(
                shadow,
                deadTree[0],
                deadTree[1],
                deadTree[2],
                deadTree[3],
                deadTree[4]
            );
        }
    }



    renderShadowDeadTree(shadow, x, z, height, scaleValue, rotationYValue) {

        let trunkMatrix =
            mat4();

        trunkMatrix =
            mult(translate(x, 0.0, z), trunkMatrix);

        trunkMatrix =
            mult(trunkMatrix, rotateY(rotationYValue));

        trunkMatrix =
            mult(trunkMatrix, scalem(scaleValue, height, scaleValue));

        this.drawShadowPart(
            shadow,
            this.deadTreeTrunkUnitBuffer,
            this.deadTreeTrunkUnitVertices.length,
            trunkMatrix
        );

        this.renderShadowDeadBranch(shadow, x, z, height, scaleValue, rotationYValue, -1, 35);
        this.renderShadowDeadBranch(shadow, x, z, height, scaleValue, rotationYValue,  1, -35);
    }



    renderShadowDeadBranch(shadow, x, z, height, scaleValue, rotationYValue, side, zRotation) {

        let branchMatrix =
            mat4();

        branchMatrix =
            mult(
                translate(
                    x + side * 0.30 * scaleValue,
                    height * 0.60,
                    z
                ),
                branchMatrix
            );

        branchMatrix =
            mult(branchMatrix, rotateZ(zRotation));

        branchMatrix =
            mult(branchMatrix, rotateY(rotationYValue));

        branchMatrix =
            mult(
                branchMatrix,
                scalem(
                    scaleValue * 0.62,
                    height * 0.34,
                    scaleValue * 0.62
                )
            );

        this.drawShadowPart(
            shadow,
            this.deadTreeBranchUnitBuffer,
            this.deadTreeBranchUnitVertices.length,
            branchMatrix
        );
    }



    renderShadowForest(shadow) {

        for (let i = 0; i < this.scenery.trees.length; i++) {

            const tree =
                this.scenery.trees[i];

            const trunkMatrix =
                mult(
                    translate(tree[0], 0.0, tree[1]),
                    scalem(
                        tree[4] * 0.55,
                        tree[2],
                        tree[4] * 0.55
                    )
                );

            this.drawShadowPart(
                shadow,
                this.treeTrunkUnitBuffer,
                this.treeTrunkUnitVertices.length,
                trunkMatrix
            );

            const leafMatrix =
                mult(
                    translate(tree[0], tree[2], tree[1]),
                    scalem(tree[4], tree[3], tree[4])
                );

            this.drawShadowPart(
                shadow,
                this.treeLeafUnitBuffer,
                this.treeLeafUnitVertices.length,
                leafMatrix
            );
        }
    }



    renderShadowTorchLine(shadow) {

        for (let i = 0; i < this.torchLayout.length; i++) {

            const torch =
                this.torchLayout[i];

            const groundY =
                this.getTerrainHeight(torch[0], torch[1]);

            const baseMatrix =
                mult(
                    translate(torch[0], groundY, torch[1]),
                    scalem(
                        torch[3] * 2.2,
                        torch[3] * 0.28,
                        torch[3] * 2.2
                    )
                );

            this.drawShadowPart(
                shadow,
                this.torchHeadUnitBuffer,
                this.torchHeadUnitVertices.length,
                baseMatrix
            );

            const poleMatrix =
                mult(
                    translate(torch[0], groundY + torch[3] * 0.15, torch[1]),
                    scalem(torch[3], torch[2], torch[3])
                );

            this.drawShadowPart(
                shadow,
                this.torchPoleUnitBuffer,
                this.torchPoleUnitVertices.length,
                poleMatrix
            );

            const headMatrix =
                mult(
                    translate(torch[0], groundY + torch[2] + torch[3] * 0.15, torch[1]),
                    scalem(
                        torch[3] * 1.35,
                        torch[3] * 1.05,
                        torch[3] * 1.35
                    )
                );

            this.drawShadowPart(
                shadow,
                this.torchHeadUnitBuffer,
                this.torchHeadUnitVertices.length,
                headMatrix
            );
        }
    }



    // =====================
    // Tower Render
    // =====================

    renderTower(x, z, width, depth, bodyHeight, spireHeight, bodyColor, spireColor) {

        const baseY = 1.0;

        const bodyModelMatrix =
            mult(
                translate(x, baseY, z),
                scalem(width, bodyHeight, depth)
            );

        this.drawTexturedPart(
            this.towerBodyUnitBuffer,
            this.boxTexCoordBuffer,
            this.towerBodyUnitVertices.length,
            bodyModelMatrix,
            bodyColor,
            this.textures.stone,
            true
        );

        const spireModelMatrix =
            mult(
                translate(x, baseY + bodyHeight, z),
                scalem(width * 1.25, spireHeight, depth * 1.25)
            );

        this.drawTexturedPart(
            this.towerSpireUnitBuffer,
            this.pyramidTexCoordBuffer,
            this.towerSpireUnitVertices.length,
            spireModelMatrix,
            spireColor,
            this.textures.roof,
            true
        );
    }



    renderUpperSpire(x, baseY, z, width, depth, bodyHeight, spireHeight, bodyColor, spireColor) {

        const bodyModelMatrix =
            mult(
                translate(x, baseY, z),
                scalem(width, bodyHeight, depth)
            );

        this.drawTexturedPart(
            this.towerBodyUnitBuffer,
            this.boxTexCoordBuffer,
            this.towerBodyUnitVertices.length,
            bodyModelMatrix,
            bodyColor,
            this.textures.stone,
            true
        );

        const spireModelMatrix =
            mult(
                translate(x, baseY + bodyHeight, z),
                scalem(width * 1.20, spireHeight, depth * 1.20)
            );

        this.drawTexturedPart(
            this.towerSpireUnitBuffer,
            this.pyramidTexCoordBuffer,
            this.towerSpireUnitVertices.length,
            spireModelMatrix,
            spireColor,
            this.textures.roof,
            true
        );
    }



    renderMainTowerGroups(glowPulse = 1.0) {

        const bodyColor =
            vec4(0.17, 0.18, 0.19, 1.0);

        const darkBodyColor =
            vec4(0.14, 0.15, 0.17, 1.0);

        const roofColor =
            vec4(0.08, 0.10, 0.14, 1.0);

        // Side towers
        this.renderTower(-8.8, -26.0, 2.2, 2.2, 9.0, 3.2, bodyColor, roofColor);
        this.renderTower( 8.8, -26.0, 2.2, 2.2, 9.0, 3.2, bodyColor, roofColor);

        // Rear tall towers
        this.renderTower(-5.5, -34.0, 2.0, 2.0, 11.5, 4.0, darkBodyColor, roofColor);
        this.renderTower( 5.5, -34.0, 2.0, 2.0, 11.5, 4.0, darkBodyColor, roofColor);

        // Front small towers
        this.renderTower(-5.5, -20.5, 1.4, 1.4, 6.0, 2.2, bodyColor, roofColor);
        this.renderTower( 5.5, -20.5, 1.4, 1.4, 6.0, 2.2, bodyColor, roofColor);

        // Rear fill towers
        this.renderTower(-10.5, -38.5, 1.8, 1.8, 9.5, 3.5, darkBodyColor, roofColor);
        this.renderTower( 10.5, -38.5, 1.8, 1.8, 9.5, 3.5, darkBodyColor, roofColor);
        this.renderTower(-15.5, -41.8, 1.5, 1.5, 8.4, 3.1, darkBodyColor, roofColor);
        this.renderTower( 15.5, -41.8, 1.5, 1.5, 8.4, 3.1, darkBodyColor, roofColor);
        this.renderTower(-20.5, -45.0, 1.25, 1.25, 7.5, 2.8, darkBodyColor, roofColor);
        this.renderTower( 20.5, -45.0, 1.25, 1.25, 7.5, 2.8, darkBodyColor, roofColor);

        // Tower windows
        this.renderGlowWindow(-8.8, 7.0, -23.75, 0.45, 1.6, glowPulse);
        this.renderGlowWindow( 8.8, 7.0, -23.75, 0.45, 1.6, glowPulse);
        this.renderGlowWindow(-5.5, 4.5, -19.15, 0.35, 1.1, glowPulse);
        this.renderGlowWindow( 5.5, 4.5, -19.15, 0.35, 1.1, glowPulse);
    }



    renderRoofSpires() {

        const bodyColor =
            vec4(0.13, 0.14, 0.16, 1.0);

        const roofColor =
            vec4(0.07, 0.09, 0.13, 1.0);

        // Main body roof spires
        this.renderUpperSpire(-6.1, 8.0, -22.4, 0.55, 0.55, 2.3, 2.2, bodyColor, roofColor);
        this.renderUpperSpire( 6.1, 8.0, -22.4, 0.55, 0.55, 2.3, 2.2, bodyColor, roofColor);
        this.renderUpperSpire(-6.1, 8.0, -31.6, 0.55, 0.55, 2.5, 2.4, bodyColor, roofColor);
        this.renderUpperSpire( 6.1, 8.0, -31.6, 0.55, 0.55, 2.5, 2.4, bodyColor, roofColor);

        // Main tower top
        this.renderUpperSpire(0.0, 20.0, -27.5, 0.75, 0.75, 3.0, 3.2, bodyColor, roofColor);
        this.renderUpperSpire(-2.2, 20.0, -24.9, 0.38, 0.38, 1.9, 1.8, bodyColor, roofColor);
        this.renderUpperSpire( 2.2, 20.0, -24.9, 0.38, 0.38, 1.9, 1.8, bodyColor, roofColor);
        this.renderUpperSpire(-2.2, 20.0, -30.1, 0.38, 0.38, 1.9, 1.8, bodyColor, roofColor);
        this.renderUpperSpire( 2.2, 20.0, -30.1, 0.38, 0.38, 1.9, 1.8, bodyColor, roofColor);
    }



    // =====================
    // Glow Window Render
    // =====================

    renderGlowWindow(x, y, z, width, height, glowPulse) {

        const modelMatrix =
            mult(
                translate(x, y, z),
                scalem(width, height, 1.0)
            );

        this.drawGlowPart(
            this.glowWindowUnitBuffer,
            this.glowWindowUnitVertices.length,
            modelMatrix,
            vec4(
                0.10 * glowPulse,
                0.78 * glowPulse,
                1.0,
                0.68 + glowPulse * 0.12
            )
        );
    }



    // =====================
    // Torch Render
    // =====================

    renderTorch(x, z, height, scaleValue, glowPulse) {

        const groundY =
            this.getTerrainHeight(x, z);

        // Base
        const baseMatrix =
            mult(
                translate(x, groundY, z),
                scalem(
                    scaleValue * 2.2,
                    scaleValue * 0.28,
                    scaleValue * 2.2
                )
            );

        this.drawPart(
            this.torchHeadUnitBuffer,
            this.torchHeadUnitVertices.length,
            baseMatrix,
            vec4(0.035, 0.035, 0.042, 1.0),
            true
        );

        // Pole
        const poleMatrix =
            mult(
                translate(x, groundY + scaleValue * 0.15, z),
                scalem(scaleValue, height, scaleValue)
            );

        this.drawPart(
            this.torchPoleUnitBuffer,
            this.torchPoleUnitVertices.length,
            poleMatrix,
            vec4(0.020, 0.020, 0.026, 1.0),
            true
        );

        // Head
        const headMatrix =
            mult(
                translate(x, groundY + height + scaleValue * 0.15, z),
                scalem(
                    scaleValue * 1.35,
                    scaleValue * 1.05,
                    scaleValue * 1.35
                )
            );

        this.drawPart(
            this.torchHeadUnitBuffer,
            this.torchHeadUnitVertices.length,
            headMatrix,
            vec4(0.030, 0.032, 0.040, 1.0),
            true
        );

        // Outer aura
        const auraMatrix =
            mult(
                translate(x, groundY + height + scaleValue * 1.05, z - 0.06),
                scalem(
                    scaleValue * 1.15,
                    scaleValue * 1.30,
                    1.0
                )
            );

        this.drawGlowPart(
            this.torchFlameUnitBuffer,
            this.torchFlameUnitVertices.length,
            auraMatrix,
            vec4(
                0.05 * glowPulse,
                0.55 * glowPulse,
                1.0,
                0.23 + glowPulse * 0.12
            )
        );

        // Inner flame
        const flameMatrix =
            mult(
                translate(x, groundY + height + scaleValue * 1.02, z - 0.08),
                scalem(
                    scaleValue * 0.62,
                    scaleValue * 0.86,
                    1.0
                )
            );

        this.drawGlowPart(
            this.torchFlameUnitBuffer,
            this.torchFlameUnitVertices.length,
            flameMatrix,
            vec4(
                0.45 * glowPulse,
                1.00 * glowPulse,
                1.0,
                0.86 + glowPulse * 0.12
            )
        );
    }



    renderTorchLine(glowPulse = 1.0) {

        for (let i = 0; i < this.torchLayout.length; i++) {

            const torch =
                this.torchLayout[i];

            this.renderTorch(
                torch[0],
                torch[1],
                torch[2],
                torch[3],
                glowPulse
            );
        }
    }



    // =====================
    // Foreground Props
    // =====================

    renderRock(x, z, sx, sy, sz, rotationYValue) {

        let modelMatrix = mat4();

        modelMatrix =
            mult(translate(x, 0.0, z), modelMatrix);

        modelMatrix =
            mult(modelMatrix, rotateY(rotationYValue));

        modelMatrix =
            mult(modelMatrix, scalem(sx, sy, sz));

        this.drawTexturedPart(
            this.rockUnitBuffer,
            this.rockTexCoordBuffer,
            this.rockUnitVertices.length,
            modelMatrix,
            vec4(0.13, 0.14, 0.14, 1.0),
            this.textures.rock || this.textures.stone,
            true
        );
    }



    renderRuneStone(x, z, scaleValue, rotationYValue, glowPulse) {

        let stoneMatrix = mat4();

        stoneMatrix =
            mult(translate(x, 0.0, z), stoneMatrix);

        stoneMatrix =
            mult(stoneMatrix, rotateY(rotationYValue));

        stoneMatrix =
            mult(stoneMatrix, scalem(scaleValue, scaleValue, scaleValue));

        this.drawTexturedPart(
            this.runeStoneUnitBuffer,
            this.boxTexCoordBuffer,
            this.runeStoneUnitVertices.length,
            stoneMatrix,
            vec4(0.10, 0.12, 0.13, 1.0),
            this.textures.stone,
            true
        );

        let glowMatrix = mat4();

        glowMatrix =
            mult(
                translate(
                    x,
                    1.55 * scaleValue,
                    z + 0.24 * scaleValue
                ),
                glowMatrix
            );

        glowMatrix =
            mult(glowMatrix, rotateY(rotationYValue));

        glowMatrix =
            mult(glowMatrix, rotateY(180));

        glowMatrix =
            mult(
                glowMatrix,
                scalem(
                    0.95 * scaleValue,
                    1.85 * scaleValue,
                    1.0
                )
            );

        this.drawGlowPart(
            this.runeGlowUnitBuffer,
            this.runeGlowUnitVertices.length,
            glowMatrix,
            vec4(
                0.05 * glowPulse,
                0.42 * glowPulse,
                1.0,
                0.13 + glowPulse * 0.09
            )
        );

        let runeMatrix = mat4();

        runeMatrix =
            mult(
                translate(
                    x,
                    1.55 * scaleValue,
                    z + 0.255 * scaleValue
                ),
                runeMatrix
            );

        runeMatrix =
            mult(runeMatrix, rotateY(rotationYValue));

        runeMatrix =
            mult(runeMatrix, rotateY(180));

        runeMatrix =
            mult(
                runeMatrix,
                scalem(
                    0.72 * scaleValue,
                    1.42 * scaleValue,
                    1.0
                )
            );

        if (this.textures.rune) {
            this.drawTexturedBlendPart(
                this.runeGlowUnitBuffer,
                this.planeTexCoordBuffer,
                this.runeGlowUnitVertices.length,
                runeMatrix,
                vec4(0.70, 0.90, 1.0, 0.90),
                this.textures.rune,
                false
            );
        }
    }



    renderDeadTree(x, z, height, scaleValue, rotationYValue) {

        let trunkMatrix = mat4();

        trunkMatrix =
            mult(translate(x, 0.0, z), trunkMatrix);

        trunkMatrix =
            mult(trunkMatrix, rotateY(rotationYValue));

        trunkMatrix =
            mult(trunkMatrix, scalem(scaleValue, height, scaleValue));

        this.drawPart(
            this.deadTreeTrunkUnitBuffer,
            this.deadTreeTrunkUnitVertices.length,
            trunkMatrix,
            vec4(0.050, 0.035, 0.025, 1.0),
            true
        );

        this.renderDeadBranch(x, z, height, scaleValue, rotationYValue, -1, 35);
        this.renderDeadBranch(x, z, height, scaleValue, rotationYValue,  1, -35);
    }



    renderDeadBranch(x, z, height, scaleValue, rotationYValue, side, zRotation) {

        let branchMatrix = mat4();

        branchMatrix =
            mult(
                translate(
                    x + side * 0.30 * scaleValue,
                    height * 0.60,
                    z
                ),
                branchMatrix
            );

        branchMatrix =
            mult(branchMatrix, rotateZ(zRotation));

        branchMatrix =
            mult(branchMatrix, rotateY(rotationYValue));

        branchMatrix =
            mult(
                branchMatrix,
                scalem(
                    scaleValue * 0.62,
                    height * 0.34,
                    scaleValue * 0.62
                )
            );

        this.drawPart(
            this.deadTreeBranchUnitBuffer,
            this.deadTreeBranchUnitVertices.length,
            branchMatrix,
            vec4(0.050, 0.035, 0.025, 1.0),
            true
        );
    }



    renderForegroundProps(glowPulse = 1.0) {

        for (let i = 0; i < this.scenery.rocks.length; i++) {

            const rock =
                this.scenery.rocks[i];

            this.renderRock(
                rock[0],
                rock[1],
                rock[2],
                rock[3],
                rock[4],
                rock[5]
            );
        }

        for (let i = 0; i < this.scenery.runeStones.length; i++) {

            const runeStone =
                this.scenery.runeStones[i];

            this.renderRuneStone(
                runeStone[0],
                runeStone[1],
                runeStone[2],
                runeStone[3],
                glowPulse
            );
        }

        for (let i = 0; i < this.scenery.deadTrees.length; i++) {

            const deadTree =
                this.scenery.deadTrees[i];

            this.renderDeadTree(
                deadTree[0],
                deadTree[1],
                deadTree[2],
                deadTree[3],
                deadTree[4]
            );
        }
    }



    // =====================
    // Forest
    // =====================

    renderTree(x, z, trunkHeight, leafHeight, scaleValue) {

        const trunkMatrix =
            mult(
                translate(x, 0.0, z),
                scalem(
                    scaleValue * 0.55,
                    trunkHeight,
                    scaleValue * 0.55
                )
            );

        this.drawTexturedPart(
            this.treeTrunkUnitBuffer,
            this.boxTexCoordBuffer,
            this.treeTrunkUnitVertices.length,
            trunkMatrix,
            vec4(0.075, 0.045, 0.028, 1.0),
            this.textures.bark,
            true
        );

        const leafMatrix =
            mult(
                translate(x, trunkHeight, z),
                scalem(scaleValue, leafHeight, scaleValue)
            );

        this.drawTexturedPart(
            this.treeLeafUnitBuffer,
            this.pyramidTexCoordBuffer,
            this.treeLeafUnitVertices.length,
            leafMatrix,
            vec4(0.018, 0.045, 0.038, 1.0),
            this.textures.leaves,
            true
        );
    }



    renderForest() {

        for (let i = 0; i < this.scenery.trees.length; i++) {

            const tree =
                this.scenery.trees[i];

            this.renderTree(
                tree[0],
                tree[1],
                tree[2],
                tree[3],
                tree[4]
            );
        }
    }



    // =====================
    // Local Fog Volumes
    // =====================

    renderFogVolumes(time = 0.0) {

        const puffs = [
            [ 0.0,  1.10, -15.5, 11.5, 2.6,  -4.0, 0.085],
            [-7.8,  1.05, -20.0,  8.6, 2.3,  16.0, 0.070],
            [ 7.8,  1.00, -20.8,  8.8, 2.4, -15.0, 0.070],
            [-2.5,  1.25, -27.5, 13.5, 3.0,   8.0, 0.090],
            [ 3.0,  1.35, -31.0, 15.0, 3.3, -10.0, 0.105],
            [ 0.0,  6.00, -38.0, 28.0, 9.0,   0.0, 0.115],
            [-9.5,  5.30, -43.0, 19.0, 8.2,  12.0, 0.105],
            [10.5,  5.70, -45.0, 20.0, 8.7, -13.0, 0.105],
            [ 0.0, 10.80, -48.0, 52.0, 3.3,   0.0, 0.078],
            [-18.0, 10.30, -50.5, 34.0, 3.0,  10.0, 0.064],
            [18.0, 10.45, -51.5, 36.0, 3.0, -10.0, 0.064],
        ];

        for (let i = 0; i < puffs.length; i++) {

            const puff =
                puffs[i];

            const drift =
                Math.sin(time * 0.22 + i * 1.7) * 0.35;

            const breathe =
                1.0 + Math.sin(time * 0.18 + i) * 0.035;

            this.renderFogPuff(
                puff[0] + drift,
                puff[1],
                puff[2],
                puff[3] * breathe,
                puff[4] * breathe,
                puff[5],
                vec4(0.88, 0.94, 1.0, puff[6])
            );
        }
    }



    renderFogPuff(x, y, z, width, height, rotationYValue, color) {

        let modelMatrix =
            mat4();

        modelMatrix =
            mult(translate(x, y, z), modelMatrix);

        modelMatrix =
            mult(modelMatrix, rotateY(rotationYValue));

        modelMatrix =
            mult(modelMatrix, scalem(width, height, 1.0));

        this.drawBlendPart(
            this.fogPuffUnitBuffer,
            this.fogPuffUnitVertices.length,
            modelMatrix,
            color
        );
    }



    // =====================
    // Draw Helpers
    // =====================

    setObjectFog(enabled) {

        if (this.uApplyFog) {
            this.gl.uniform1i(
                this.uApplyFog,
                enabled
            );
        }
    }



    drawPart(buffer, vertexCount, modelMatrix, color, applyFog = true) {

        const gl = this.gl;

        gl.useProgram(this.program);

        this.setObjectFog(applyFog);

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

        gl.vertexAttribPointer(
            this.aPosition,
            3,
            gl.FLOAT,
            false,
            0,
            0
        );

        gl.enableVertexAttribArray(this.aPosition);

        if (this.aTexCoord !== -1) {
            gl.disableVertexAttribArray(this.aTexCoord);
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
            gl.uniform1i(this.uUseTexture, false);
        }

        gl.drawArrays(
            gl.TRIANGLES,
            0,
            vertexCount
        );
    }



    drawTexturedPart(
        buffer,
        texCoordBuffer,
        vertexCount,
        modelMatrix,
        fallbackColor,
        texture,
        applyFog = true
    ) {

        const gl = this.gl;

        if (!texture) {

            this.drawPart(
                buffer,
                vertexCount,
                modelMatrix,
                fallbackColor,
                applyFog
            );

            return;
        }

        gl.useProgram(this.program);

        this.setObjectFog(applyFog);

        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

        gl.vertexAttribPointer(
            this.aPosition,
            3,
            gl.FLOAT,
            false,
            0,
            0
        );

        gl.enableVertexAttribArray(this.aPosition);

        if (this.aTexCoord !== -1) {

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

            gl.enableVertexAttribArray(this.aTexCoord);
        }

        gl.uniformMatrix4fv(
            this.uModel,
            false,
            flatten(modelMatrix)
        );

        gl.uniform4fv(
            this.uColor,
            flatten(fallbackColor)
        );

        if (this.uUseTexture) {
            gl.uniform1i(this.uUseTexture, true);
        }

        gl.activeTexture(gl.TEXTURE0);

        gl.bindTexture(
            gl.TEXTURE_2D,
            texture
        );

        if (this.uTexture) {
            gl.uniform1i(this.uTexture, 0);
        }

        gl.drawArrays(
            gl.TRIANGLES,
            0,
            vertexCount
        );
    }



    drawGlowPart(buffer, vertexCount, modelMatrix, color) {

        const gl = this.gl;

        gl.useProgram(this.program);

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
            color,
            false
        );

        gl.depthMask(true);

        gl.disable(gl.BLEND);
    }



    drawBlendPart(buffer, vertexCount, modelMatrix, color) {

        const gl = this.gl;

        gl.useProgram(this.program);

        gl.enable(gl.BLEND);

        gl.blendFunc(
            gl.SRC_ALPHA,
            gl.ONE_MINUS_SRC_ALPHA
        );

        gl.depthMask(false);

        this.drawPart(
            buffer,
            vertexCount,
            modelMatrix,
            color,
            false
        );

        gl.depthMask(true);

        gl.disable(gl.BLEND);
    }



    drawTexturedBlendPart(
        buffer,
        texCoordBuffer,
        vertexCount,
        modelMatrix,
        fallbackColor,
        texture,
        applyFog = true
    ) {

        const gl = this.gl;

        gl.useProgram(this.program);

        gl.enable(gl.BLEND);

        gl.blendFunc(
            gl.SRC_ALPHA,
            gl.ONE_MINUS_SRC_ALPHA
        );

        gl.depthMask(false);

        this.drawTexturedPart(
            buffer,
            texCoordBuffer,
            vertexCount,
            modelMatrix,
            fallbackColor,
            texture,
            applyFog
        );

        gl.depthMask(true);

        gl.disable(gl.BLEND);
    }



    // =====================
    // Entrance Interaction
    // =====================

    getEntranceDistanceTo(point) {

        const entranceX = 0.0;
        const entranceZ = -20.5;

        const dx =
            entranceX - point[0];

        const dz =
            entranceZ - point[2];

        return Math.sqrt(
            dx * dx +
            dz * dz
        );
    }



    activateEntrance() {

        if (this.isEntranceActivated) {
            return;
        }

        this.isEntranceActivated = true;

        console.log("Castle entrance interaction triggered");
    }
}
