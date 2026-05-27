export class Camera {

    constructor() {

        this.position = vec3(0, 3, 16);

        this.front = vec3(0, 0, -1);

        this.up = vec3(0, 1, 0);

        this.right = vec3(1, 0, 0);



        // 회전
        this.yaw = -90;
        this.pitch = 0;



        // 이동
        this.velocity = vec3(0, 0, 0);

        this.speed = 0.0075;

        this.damping = 0.90;
    }



    update() {

        this.position = add(
            this.position,
            this.velocity
        );

        this.velocity = scale(
            this.damping,
            this.velocity
        );
    }



    moveForward() {

        this.velocity = add(
            this.velocity,
            scale(this.speed, this.front)
        );
    }



    moveBackward() {

        this.velocity = subtract(
            this.velocity,
            scale(this.speed, this.front)
        );
    }



    moveLeft() {

        this.velocity = subtract(
            this.velocity,
            scale(this.speed, this.right)
        );
    }



    moveRight() {

        this.velocity = add(
            this.velocity,
            scale(this.speed, this.right)
        );
    }



    updateVectors() {

        const front = vec3(

            Math.cos(radians(this.yaw)) *
            Math.cos(radians(this.pitch)),

            Math.sin(radians(this.pitch)),

            Math.sin(radians(this.yaw)) *
            Math.cos(radians(this.pitch))
        );

        this.front = normalize(front);

        this.right = normalize(
            cross(this.front, vec3(0, 1, 0))
        );
    }



    getViewMatrix() {

        return lookAt(

            this.position,

            add(this.position, this.front),

            this.up
        );
    }
}
