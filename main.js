import { Camera } from "./js/camera.js";
import { Door } from "./objects/door.js";
import { CastleMap } from "./objects/castleMap.js";
import { CastleInteriorMap } from "./objects/castleInteriorMap.js";

import {
    Textures,
    loadAllTextures
} from "./js/textureManager.js";



// =========================
// Canvas / UI
// =========================

const canvas =
    document.getElementById("gl-canvas");

const debugInfo =
    document.getElementById("debug-info");

const interactionPrompt =
    document.getElementById("interaction-prompt");

const fadeOverlay =
    document.getElementById("fade-overlay");

let showDebugInfo =
    true;



// =========================
// WebGL Context
// =========================

const gl =
    canvas.getContext("webgl");

if (!gl) {
    alert("WebGL not supported");
}



// =========================
// Canvas Size / Viewport
// =========================

canvas.width =
    window.innerWidth;

canvas.height =
    window.innerHeight;

gl.viewport(
    0,
    0,
    canvas.width,
    canvas.height
);



// =========================
// WebGL Settings
// =========================

gl.enable(gl.DEPTH_TEST);



// =========================
// Shader Programs
// =========================

const program =
    initShaders(
        gl,
        "shaders/basic.vert",
        "shaders/basic.frag"
    );

const portalProgram =
    initShaders(
        gl,
        "shaders/portal.vert",
        "shaders/portal.frag"
    );

const shadowProgram =
    initShaders(
        gl,
        "shaders/shadow.vert",
        "shaders/shadow.frag"
    );

gl.useProgram(program);



// =========================
// Textures
// =========================

loadAllTextures(gl);



// =========================
// White Void Floor Geometry
// =========================

const floorVertices = [

    vec3(-50, 0, -50),
    vec3( 50, 0, -50),
    vec3( 50, 0,  50),

    vec3(-50, 0, -50),
    vec3( 50, 0,  50),
    vec3(-50, 0,  50),
];

const floorBuffer =
    gl.createBuffer();

gl.bindBuffer(
    gl.ARRAY_BUFFER,
    floorBuffer
);

gl.bufferData(
    gl.ARRAY_BUFFER,
    flatten(floorVertices),
    gl.STATIC_DRAW
);



// =========================
// Basic Shader Locations
// =========================

const aPosition =
    gl.getAttribLocation(
        program,
        "aPosition"
    );

const aTexCoord =
    gl.getAttribLocation(
        program,
        "aTexCoord"
    );

const uModel =
    gl.getUniformLocation(
        program,
        "uModel"
    );

const uView =
    gl.getUniformLocation(
        program,
        "uView"
    );

const uProjection =
    gl.getUniformLocation(
        program,
        "uProjection"
    );

const uColor =
    gl.getUniformLocation(
        program,
        "uColor"
    );

const uUseTexture =
    gl.getUniformLocation(
        program,
        "uUseTexture"
    );

const uUseSceneFog =
    gl.getUniformLocation(
        program,
        "uUseSceneFog"
    );

const uEyePosition =
    gl.getUniformLocation(
        program,
        "uEyePosition"
    );

const uTime =
    gl.getUniformLocation(
        program,
        "uTime"
    );

const uLightViewProjection =
    gl.getUniformLocation(
        program,
        "uLightViewProjection"
    );

const uUseShadow =
    gl.getUniformLocation(
        program,
        "uUseShadow"
    );

const uShadowMap =
    gl.getUniformLocation(
        program,
        "uShadowMap"
    );

const uShadowTexelSize =
    gl.getUniformLocation(
        program,
        "uShadowTexelSize"
    );

const uUseSceneLighting =
    gl.getUniformLocation(
        program,
        "uUseSceneLighting"
    );

const uLightCount =
    gl.getUniformLocation(
        program,
        "uLightCount"
    );

const uLightPositions =
    gl.getUniformLocation(
        program,
        "uLightPositions[0]"
    );

const uLightColors =
    gl.getUniformLocation(
        program,
        "uLightColors[0]"
    );

const uLightRadii =
    gl.getUniformLocation(
        program,
        "uLightRadii[0]"
    );

const uLightIntensities =
    gl.getUniformLocation(
        program,
        "uLightIntensities[0]"
    );

const shadowLocations = {
    program:
        shadowProgram,

    aPosition:
        gl.getAttribLocation(
            shadowProgram,
            "aPosition"
        ),

    uModel:
        gl.getUniformLocation(
            shadowProgram,
            "uModel"
        ),

    uLightViewProjection:
        gl.getUniformLocation(
            shadowProgram,
            "uLightViewProjection"
        ),
};



// =========================
// Shadow Map
// =========================

const shadowMapSize =
    1024;

const shadowResources =
    createShadowResources();



function createShadowResources() {

    const framebuffer =
        gl.createFramebuffer();

    const texture =
        gl.createTexture();

    gl.bindTexture(
        gl.TEXTURE_2D,
        texture
    );

    gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        shadowMapSize,
        shadowMapSize,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        null
    );

    gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.NEAREST
    );

    gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MAG_FILTER,
        gl.NEAREST
    );

    gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_WRAP_S,
        gl.CLAMP_TO_EDGE
    );

    gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_WRAP_T,
        gl.CLAMP_TO_EDGE
    );

    const depthBuffer =
        gl.createRenderbuffer();

    gl.bindRenderbuffer(
        gl.RENDERBUFFER,
        depthBuffer
    );

    gl.renderbufferStorage(
        gl.RENDERBUFFER,
        gl.DEPTH_COMPONENT16,
        shadowMapSize,
        shadowMapSize
    );

    gl.bindFramebuffer(
        gl.FRAMEBUFFER,
        framebuffer
    );

    gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
    );

    gl.framebufferRenderbuffer(
        gl.FRAMEBUFFER,
        gl.DEPTH_ATTACHMENT,
        gl.RENDERBUFFER,
        depthBuffer
    );

    const status =
        gl.checkFramebufferStatus(
            gl.FRAMEBUFFER
        );

    if (status !== gl.FRAMEBUFFER_COMPLETE) {
        console.warn(
            "Shadow framebuffer incomplete:",
            status
        );
    }

    gl.bindFramebuffer(
        gl.FRAMEBUFFER,
        null
    );

    gl.bindTexture(
        gl.TEXTURE_2D,
        null
    );

    gl.bindRenderbuffer(
        gl.RENDERBUFFER,
        null
    );

    return {
        framebuffer,
        texture,
        depthBuffer,
    };
}



function getLightViewProjectionMatrix() {

    const lightViewMatrix =
        lookAt(
            vec3(34.0, 44.0, 26.0),
            vec3(0.0, 2.0, -22.0),
            vec3(0.0, 1.0, 0.0)
        );

    const lightProjectionMatrix =
        ortho(
            -58.0,
            58.0,
            -42.0,
            58.0,
            1.0,
            130.0
        );

    return mult(
        lightProjectionMatrix,
        lightViewMatrix
    );
}



function renderShadowMap(lightViewProjectionMatrix) {

    gl.bindFramebuffer(
        gl.FRAMEBUFFER,
        shadowResources.framebuffer
    );

    gl.viewport(
        0,
        0,
        shadowMapSize,
        shadowMapSize
    );

    gl.clearColor(
        1.0,
        1.0,
        1.0,
        1.0
    );

    gl.clear(
        gl.COLOR_BUFFER_BIT |
        gl.DEPTH_BUFFER_BIT
    );

    gl.useProgram(shadowProgram);

    gl.uniformMatrix4fv(
        shadowLocations.uLightViewProjection,
        false,
        flatten(lightViewProjectionMatrix)
    );

    castleMap.renderShadow(
        shadowLocations
    );

    gl.bindFramebuffer(
        gl.FRAMEBUFFER,
        null
    );

    gl.viewport(
        0,
        0,
        canvas.width,
        canvas.height
    );
}



function updateSceneLightingUniforms(time) {

    const useSceneLighting =
        currentScene === "subDimensionA";

    if (uUseSceneLighting) {
        gl.uniform1i(
            uUseSceneLighting,
            useSceneLighting
        );
    }

    if (!useSceneLighting) {

        if (uLightCount) {
            gl.uniform1i(
                uLightCount,
                0
            );
        }

        return;
    }

    const lights =
        castleMap.getSceneLights(time);

    const positions = [];
    const colors = [];
    const radii = [];
    const intensities = [];

    for (let i = 0; i < lights.length; i++) {

        positions.push(
            lights[i].position[0],
            lights[i].position[1],
            lights[i].position[2]
        );

        colors.push(
            lights[i].color[0],
            lights[i].color[1],
            lights[i].color[2]
        );

        radii.push(
            lights[i].radius
        );

        intensities.push(
            lights[i].intensity
        );
    }

    if (uLightCount) {
        gl.uniform1i(
            uLightCount,
            lights.length
        );
    }

    if (uLightPositions) {
        gl.uniform3fv(
            uLightPositions,
            new Float32Array(positions)
        );
    }

    if (uLightColors) {
        gl.uniform3fv(
            uLightColors,
            new Float32Array(colors)
        );
    }

    if (uLightRadii) {
        gl.uniform1fv(
            uLightRadii,
            new Float32Array(radii)
        );
    }

    if (uLightIntensities) {
        gl.uniform1fv(
            uLightIntensities,
            new Float32Array(intensities)
        );
    }
}


// =========================
// Camera / Objects
// =========================

const camera =
    new Camera();

const door =
    new Door(
        gl,
        program,
        portalProgram
    );

door.setTexture(
    Textures.doorDiffuse
);

const castleMap =
    new CastleMap(
        gl,
        program
    );

castleMap.setTextures({
    ground: Textures.castleGround,
    rock: Textures.castleRock,
    rune: Textures.runeMark,
    stone: Textures.castleStone,
    roof: Textures.castleRoof,
    bark: Textures.treeBark,
    leaves: Textures.treeLeaves
});

const castleInteriorMap =
    new CastleInteriorMap(
        gl,
        program
    );



// =========================
// Scene State
// =========================

let currentScene =
    "whiteVoid";

let nextScene =
    null;



// =========================
// Door Interaction
// =========================

const doorInteractionDistance =
    4.0;

let isNearDoor =
    false;



// =========================
// Castle Entrance Interaction
// =========================

const castleEntranceInteractionDistance =
    4.0;

let isNearCastleEntrance =
    false;

let isCastleAutoMoving =
    false;

let hasCastleAutoMoveStarted =
    false;

const castleCameraGroundOffset =
    1.55;

const castleCameraVerticalLeeway =
    1.0;

const castleAutoMoveTarget =
    vec3(0.0, castleCameraGroundOffset, -20.5);

const castleAutoMoveSpeed =
    0.045;

let isInteriorAutoMoving =
    false;

let hasInteriorAutoMoveStarted =
    false;

const interiorPortalTarget =
    vec3(0.0, 2.6, -16.4);

const interiorAutoMoveSpeed =
    0.038;



// =========================
// Scene Transition
// =========================

let isTransitioning =
    false;

let transitionPhase =
    "none";

let fadeValue =
    0.0;

const fadeSpeed =
    0.01;

const autoMoveSpeed =
    0.035;



// =========================
// Projection Matrix
// =========================

const projectionMatrix =
    perspective(
        60,
        canvas.width / canvas.height,
        0.1,
        1000.0
    );



// =========================
// Keyboard Input
// =========================

const keys = {};

window.addEventListener("keydown", (e) => {

    if (
        [
            "KeyW",
            "KeyA",
            "KeyS",
            "KeyD",
            "KeyE",
            "F1"
        ].includes(e.code)
    ) {
        e.preventDefault();
    }

    keys[e.code] =
        true;



    // Debug UI 표시 / 숨김
    if (e.code === "F1") {

        showDebugInfo =
            !showDebugInfo;

        if (debugInfo) {
            debugInfo.style.display =
                showDebugInfo ? "block" : "none";
        }

        return;
    }



    // White Void 문 상호작용
    if (
        e.code === "KeyE" &&
        isNearDoor &&
        currentScene === "whiteVoid" &&
        !isTransitioning
    ) {
        door.open();
    }



    // 성 입구 상호작용
    if (
        e.code === "KeyE" &&
        isNearCastleEntrance &&
        currentScene === "subDimensionA" &&
        !isTransitioning
    ) {
        castleMap.activateEntrance();

        startTransition(
            "castleInterior"
        );
    }
});

window.addEventListener("keyup", (e) => {

    if (
        [
            "KeyW",
            "KeyA",
            "KeyS",
            "KeyD",
            "KeyE",
            "F1"
        ].includes(e.code)
    ) {
        e.preventDefault();
    }

    keys[e.code] =
        false;
});



// =========================
// Movement
// =========================

function handleInput() {

    if (
        isTransitioning ||
        isCastleAutoMoving ||
        isInteriorAutoMoving
    ) {
        return;
    }

    if (keys["KeyW"]) {
        camera.moveForward();
    }

    if (keys["KeyS"]) {
        camera.moveBackward();
    }

    if (keys["KeyA"]) {
        camera.moveLeft();
    }

    if (keys["KeyD"]) {
        camera.moveRight();
    }
}



function updateInteriorAutoMove() {

    if (
        currentScene === "castleInterior" &&
        !isInteriorAutoMoving &&
        !hasInteriorAutoMoveStarted &&
        !isTransitioning
    ) {

        isInteriorAutoMoving =
            true;

        hasInteriorAutoMoveStarted =
            true;

        camera.velocity =
            vec3(0, 0, 0);

        camera.yaw =
            -90;

        camera.pitch =
            0;

        camera.updateVectors();
    }

    if (!isInteriorAutoMoving) {
        return;
    }

    const toTarget =
        subtract(
            interiorPortalTarget,
            camera.position
        );

    const horizontalDistance =
        Math.sqrt(
            toTarget[0] * toTarget[0] +
            toTarget[2] * toTarget[2]
        );

    if (horizontalDistance < 0.75) {

        isInteriorAutoMoving =
            false;

        startTransition(
            "subDimensionB"
        );

        return;
    }

    const step =
        Math.min(
            interiorAutoMoveSpeed,
            horizontalDistance
        );

    camera.position[0] +=
        (toTarget[0] / horizontalDistance) * step;

    camera.position[2] +=
        (toTarget[2] / horizontalDistance) * step;

    camera.position[1] +=
        (interiorPortalTarget[1] - camera.position[1]) * 0.08;
}



function keepCastleCameraAboveGround() {

    if (currentScene !== "subDimensionA") {
        return;
    }

    const targetY =
        castleMap.getTerrainHeight(
            camera.position[0],
            camera.position[2]
        ) +
        castleCameraGroundOffset;

    const minY =
        targetY - castleCameraVerticalLeeway;

    const maxY =
        targetY + castleCameraVerticalLeeway;

    if (camera.position[1] < minY) {
        camera.position[1] =
            minY;
    }

    else if (camera.position[1] > maxY) {
        camera.position[1] =
            maxY;
    }
}



function shouldStartCastleAutoMove() {

    return (
        currentScene === "subDimensionA" &&
        !isCastleAutoMoving &&
        !hasCastleAutoMoveStarted &&
        !isTransitioning &&
        Math.abs(camera.position[0]) < 4.2 &&
        camera.position[2] < -12.5 &&
        camera.position[2] > -17.5
    );
}



function updateCastleAutoMove() {

    if (shouldStartCastleAutoMove()) {

        isCastleAutoMoving =
            true;

        hasCastleAutoMoveStarted =
            true;

        camera.velocity =
            vec3(0, 0, 0);

        camera.yaw =
            -90;

        camera.pitch =
            0;

        camera.updateVectors();
    }

    if (!isCastleAutoMoving) {
        return;
    }

    const target =
        vec3(
            castleAutoMoveTarget[0],
            castleMap.getTerrainHeight(
                castleAutoMoveTarget[0],
                castleAutoMoveTarget[2]
            ) +
            castleCameraGroundOffset,
            castleAutoMoveTarget[2]
        );

    const toTarget =
        subtract(
            target,
            camera.position
        );

    const horizontalDistance =
        Math.sqrt(
            toTarget[0] * toTarget[0] +
            toTarget[2] * toTarget[2]
        );

    if (horizontalDistance < 1.2) {

        isCastleAutoMoving =
            false;

        castleMap.activateEntrance();

        startTransition(
            "castleInterior"
        );

        return;
    }

    const step =
        Math.min(
            castleAutoMoveSpeed,
            horizontalDistance
        );

    camera.position[0] +=
        (toTarget[0] / horizontalDistance) * step;

    camera.position[2] +=
        (toTarget[2] / horizontalDistance) * step;

    keepCastleCameraAboveGround();
}



// =========================
// Interaction Update
// =========================

function updateDoorInteraction() {

    const distance =
        door.getDistanceTo(
            camera.position
        );

    isNearDoor =
        distance < doorInteractionDistance;
}



function updateCastleEntranceInteraction() {

    if (currentScene !== "subDimensionA") {
        isNearCastleEntrance = false;
        return;
    }

    const distance =
        castleMap.getEntranceDistanceTo(
            camera.position
        );

    isNearCastleEntrance =
        distance < castleEntranceInteractionDistance;
}



// =========================
// Scene Transition
// =========================

function startTransition(targetScene) {

    if (isTransitioning) {
        return;
    }

    isTransitioning =
        true;

    transitionPhase =
        "fadeOut";

    nextScene =
        targetScene;
}



function updateTransition() {

    if (!isTransitioning) {
        return;
    }



    if (transitionPhase === "fadeOut") {

        // 첫 번째 문 전환에서만 카메라 자동 전진
        if (currentScene === "whiteVoid") {

            camera.position =
                add(
                    camera.position,
                    scale(
                        autoMoveSpeed,
                        camera.front
                    )
                );
        }

        fadeValue +=
            fadeSpeed;

        if (fadeValue >= 1.0) {

            fadeValue =
                1.0;

            transitionPhase =
                "switchScene";
        }
    }



    if (transitionPhase === "switchScene") {

        switchScene(
            nextScene
        );

        transitionPhase =
            "fadeIn";
    }



    if (transitionPhase === "fadeIn") {

        fadeValue -=
            fadeSpeed;

        if (fadeValue <= 0.0) {

            fadeValue =
                0.0;

            transitionPhase =
                "complete";

            isTransitioning =
                false;

            nextScene =
                null;
        }
    }



    if (fadeOverlay) {
        fadeOverlay.style.opacity =
            fadeValue;
    }
}



function switchScene(sceneName) {

    currentScene =
        sceneName;



    if (sceneName === "subDimensionA") {

        // 성 맵 시작 시점
        camera.position =
            vec3(0.05, 1.35, 50.40);

        camera.yaw =
            -90;

        camera.pitch =
            3.5;

        camera.updateVectors();

        camera.velocity =
            vec3(0, 0, 0);

        isCastleAutoMoving =
            false;

        hasCastleAutoMoveStarted =
            false;

        isInteriorAutoMoving =
            false;

        hasInteriorAutoMoveStarted =
            false;
    }



    else if (sceneName === "castleInterior") {

        // 성 내부 placeholder 시작 시점
        camera.position =
            vec3(0, 2.6, 4.5);

        camera.yaw =
            -90;

        camera.pitch =
            0;

        camera.updateVectors();

        camera.velocity =
            vec3(0, 0, 0);

        isCastleAutoMoving =
            false;

        isInteriorAutoMoving =
            false;

        hasInteriorAutoMoveStarted =
            false;
    }



    else if (sceneName === "subDimensionB") {

        camera.position =
            vec3(0, 2.6, 6.0);

        camera.yaw =
            -90;

        camera.pitch =
            0;

        camera.updateVectors();

        camera.velocity =
            vec3(0, 0, 0);

        isCastleAutoMoving =
            false;

        isInteriorAutoMoving =
            false;
    }
}



// =========================
// Mouse Look
// =========================

const sensitivity =
    0.15;

canvas.addEventListener("click", () => {

    canvas.requestPointerLock();
});

document.addEventListener("mousemove", (e) => {

    if (document.pointerLockElement !== canvas) {
        return;
    }

    if (isTransitioning) {
        return;
    }

    let offsetX =
        e.movementX;

    let offsetY =
        e.movementY;

    offsetX *=
        sensitivity;

    offsetY *=
        sensitivity;

    camera.yaw +=
        offsetX;

    camera.pitch -=
        offsetY;



    if (camera.pitch > 89) {
        camera.pitch = 89;
    }

    if (camera.pitch < -89) {
        camera.pitch = -89;
    }

    camera.updateVectors();
});



// =========================
// White Void Floor Render
// =========================

function drawFloor() {

    gl.useProgram(program);

    gl.bindBuffer(
        gl.ARRAY_BUFFER,
        floorBuffer
    );

    gl.vertexAttribPointer(
        aPosition,
        3,
        gl.FLOAT,
        false,
        0,
        0
    );

    gl.enableVertexAttribArray(
        aPosition
    );

    if (aTexCoord !== -1) {
        gl.disableVertexAttribArray(
            aTexCoord
        );
    }

    gl.uniformMatrix4fv(
        uModel,
        false,
        flatten(mat4())
    );

    gl.uniform4f(
        uColor,
        0.96,
        0.96,
        0.94,
        1.0
    );

    if (uUseTexture) {
        gl.uniform1i(
            uUseTexture,
            false
        );
    }

    gl.drawArrays(
        gl.TRIANGLES,
        0,
        floorVertices.length
    );
}



// =========================
// Debug UI
// =========================

function updateDebugInfo() {

    if (!debugInfo) {
        return;
    }

    const positionText =
        `camera: ${camera.position
            .map((value) => value.toFixed(2))
            .join(", ")}`;

    const sceneText =
        `scene: ${currentScene}`;

    if (isTransitioning) {

        debugInfo.textContent =
            `${positionText}\n${sceneText}\ntransition: ${transitionPhase}`;
    }

    else if (currentScene === "whiteVoid") {

        if (isNearDoor) {
            debugInfo.textContent =
                `${positionText}\n${sceneText}\nNear Door`;
        }

        else if (door.isOpen) {
            debugInfo.textContent =
                `${positionText}\n${sceneText}\nDoor Opened`;
        }

        else {
            debugInfo.textContent =
                `${positionText}\n${sceneText}`;
        }
    }

    else if (currentScene === "subDimensionA") {

        if (isNearCastleEntrance) {
            debugInfo.textContent =
                `${positionText}\n${sceneText}\nNear Castle Entrance`;
        }

        else {
            debugInfo.textContent =
                `${positionText}\n${sceneText}\nCastle Forest`;
        }
    }

    else if (currentScene === "castleInterior") {

        debugInfo.textContent =
            `${positionText}\n${sceneText}\nCastle Interior Placeholder`;
    }

    else if (currentScene === "subDimensionB") {

        debugInfo.textContent =
            `${positionText}\n${sceneText}\nNext Dimension Placeholder`;
    }
}



// =========================
// Interaction Prompt UI
// =========================

function updateInteractionPrompt() {

    if (!interactionPrompt) {
        return;
    }

    let message = "";



    if (
        currentScene === "whiteVoid" &&
        isNearDoor &&
        !door.isOpen
    ) {
        message =
            "Press E to open the door";
    }



    else if (
        currentScene === "subDimensionA" &&
        isNearCastleEntrance
    ) {
        message =
            "Press E to enter the castle";
    }



    if (
        message === "" ||
        isTransitioning
    ) {
        interactionPrompt.style.opacity =
            0;

        interactionPrompt.textContent =
            "";

        return;
    }

    interactionPrompt.textContent =
        message;

    interactionPrompt.style.opacity =
        1;
}



// =========================
// Scene Background
// =========================

function updateClearColor() {

    if (currentScene === "whiteVoid") {

        gl.clearColor(
            1.0,
            1.0,
            1.0,
            1.0
        );
    }



    else if (currentScene === "subDimensionA") {

        // 어두운 푸른 밤 분위기
        gl.clearColor(
            0.010,
            0.018,
            0.026,
            1.0
        );
    }



    else if (currentScene === "castleInterior") {

        gl.clearColor(
            0.010,
            0.012,
            0.016,
            1.0
        );
    }



    else if (currentScene === "subDimensionB") {

        gl.clearColor(
            0.004,
            0.006,
            0.010,
            1.0
        );
    }
}



// =========================
// Render Loop
// =========================

function render() {

    const currentTime =
        performance.now() * 0.001;

    // Update
    handleInput();

    camera.update();

    keepCastleCameraAboveGround();

    updateCastleAutoMove();

    updateInteriorAutoMove();



    if (currentScene === "whiteVoid") {

        updateDoorInteraction();

        door.update();

        if (door.isOpen) {
            startTransition(
                "subDimensionA"
            );
        }
    }



    else if (currentScene === "subDimensionA") {

        updateCastleEntranceInteraction();
    }



    updateTransition();

    updateDebugInfo();

    updateInteractionPrompt();

    const lightViewProjectionMatrix =
        getLightViewProjectionMatrix();

    if (currentScene === "subDimensionA") {
        renderShadowMap(
            lightViewProjectionMatrix
        );
    }



    // Clear
    updateClearColor();

    gl.clear(
        gl.COLOR_BUFFER_BIT |
        gl.DEPTH_BUFFER_BIT
    );



    // Camera matrices
    const viewMatrix =
        camera.getViewMatrix();

    gl.useProgram(program);

    gl.uniformMatrix4fv(
        uView,
        false,
        flatten(viewMatrix)
    );

    gl.uniformMatrix4fv(
        uProjection,
        false,
        flatten(projectionMatrix)
    );

    if (uUseSceneFog) {
        gl.uniform1i(
            uUseSceneFog,
            currentScene === "subDimensionA"
        );
    }

    if (uEyePosition) {
        gl.uniform3fv(
            uEyePosition,
            flatten(camera.position)
        );
    }

    if (uTime) {
        gl.uniform1f(
            uTime,
            currentTime
        );
    }

    if (uLightViewProjection) {
        gl.uniformMatrix4fv(
            uLightViewProjection,
            false,
            flatten(lightViewProjectionMatrix)
        );
    }

    if (uUseShadow) {
        gl.uniform1i(
            uUseShadow,
            currentScene === "subDimensionA"
        );
    }

    if (uShadowMap) {
        gl.activeTexture(gl.TEXTURE1);

        gl.bindTexture(
            gl.TEXTURE_2D,
            shadowResources.texture
        );

        gl.uniform1i(
            uShadowMap,
            1
        );
    }

    if (uShadowTexelSize) {
        gl.uniform2f(
            uShadowTexelSize,
            1.0 / shadowMapSize,
            1.0 / shadowMapSize
        );
    }

    updateSceneLightingUniforms(
        currentTime
    );



    // Scene Render
    if (currentScene === "whiteVoid") {

        drawFloor();

        door.render(
            viewMatrix,
            projectionMatrix,
            currentTime
        );
    }



    else if (currentScene === "subDimensionA") {

        castleMap.render(
            currentTime
        );
    }



    else if (currentScene === "castleInterior") {

        castleInteriorMap.render();
    }



    else if (currentScene === "subDimensionB") {

        // 다음 차원 맵은 이후 단계에서 구현된다.
    }



    requestAnimationFrame(render);
}



// =========================
// Start
// =========================

render();
