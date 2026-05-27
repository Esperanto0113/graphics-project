export const Textures = {};

export function loadAllTextures(gl) {

    // =========================
    // Main Map / Door
    // =========================

    Textures.doorDiffuse =
        loadTexture(
            gl,
            "textures/door/door.png"
        );



    // =========================
    // Sub Dimension A / Castle Map
    // =========================

    Textures.castleGround =
        loadTexture(
            gl,
            "textures/subA/ground/dark_ground.png"
        );

    Textures.castleRock =
        loadTexture(
            gl,
            "textures/subA/ground/rock.png"
        );

    Textures.runeMark =
        loadTexture(
            gl,
            "textures/subA/runes/rune_mark.png"
        );

    Textures.castleStone =
        loadTexture(
            gl,
            "textures/subA/castle/stone_diffuse.png"
        );

    Textures.castleRoof =
        loadTexture(
            gl,
            "textures/subA/castle/roof_dark.png"
        );

    Textures.treeBark =
        loadTexture(
            gl,
            "textures/subA/forest/bark.png"
        );

    Textures.treeLeaves =
        loadTexture(
            gl,
            "textures/subA/forest/leaves_dark.png"
        );
}



// =========================
// Image Texture Loader
// =========================

function loadTexture(gl, imagePath) {

    const texture =
        gl.createTexture();

    gl.bindTexture(
        gl.TEXTURE_2D,
        texture
    );

    // 이미지 로딩 전 임시 픽셀
    const temporaryPixel =
        new Uint8Array([
            255, 255, 255, 255
        ]);

    gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        temporaryPixel
    );



    const image =
        new Image();

    image.onload = function () {

        gl.bindTexture(
            gl.TEXTURE_2D,
            texture
        );

        const source =
            getPowerOfTwoImage(image);

        gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            source
        );

        gl.texParameteri(
            gl.TEXTURE_2D,
            gl.TEXTURE_WRAP_S,
            gl.REPEAT
        );

        gl.texParameteri(
            gl.TEXTURE_2D,
            gl.TEXTURE_WRAP_T,
            gl.REPEAT
        );

        gl.texParameteri(
            gl.TEXTURE_2D,
            gl.TEXTURE_MIN_FILTER,
            gl.LINEAR
        );

        gl.texParameteri(
            gl.TEXTURE_2D,
            gl.TEXTURE_MAG_FILTER,
            gl.LINEAR
        );

        gl.bindTexture(
            gl.TEXTURE_2D,
            null
        );
    };

    image.onerror = function () {

        console.warn(
            "Texture load failed:",
            imagePath
        );
    };

    image.src = imagePath;

    return texture;
}

function getPowerOfTwoImage(image) {

    if (
        isPowerOfTwo(image.width) &&
        isPowerOfTwo(image.height)
    ) {
        return image;
    }

    const canvas =
        document.createElement("canvas");

    canvas.width =
        getNextPowerOfTwo(image.width);

    canvas.height =
        getNextPowerOfTwo(image.height);

    const context =
        canvas.getContext("2d");

    context.drawImage(
        image,
        0,
        0,
        canvas.width,
        canvas.height
    );

    return canvas;
}

function isPowerOfTwo(value) {

    return (value & (value - 1)) === 0;
}

function getNextPowerOfTwo(value) {

    let power = 1;

    while (power < value) {
        power *= 2;
    }

    return power;
}
