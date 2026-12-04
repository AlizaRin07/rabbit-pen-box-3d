// NewJeans Rabbit Pen Box in 3D
// Built on the P5 A-Frame "10_3DModels" example from class (AFrameP5 v2.3).
// The box is a real object I designed and 3D printed in two colors.
// Its four walls lock together with finger joints, so you need to turn it to see how it works.

let world;
let box;

// Arrow keys are only for turning the box.
// A-Frame's camera also listens to the arrow keys, so without this the camera
// would move at the same time. I catch the arrow keys first, remember which
// ones are down, and do not pass them on. W A S D still move the camera.
let arrows = { ArrowLeft: false, ArrowRight: false, ArrowUp: false, ArrowDown: false };
window.addEventListener('keydown', function (e) {
    if (e.code in arrows) {
        arrows[e.code] = true;
        e.preventDefault();
        e.stopImmediatePropagation();
    }
}, true);
window.addEventListener('keyup', function (e) {
    if (e.code in arrows) {
        arrows[e.code] = false;
        e.preventDefault();
        e.stopImmediatePropagation();
    }
}, true);
// if the window loses focus while a key is down, stop turning
window.addEventListener('blur', function () {
    for (let k in arrows) arrows[k] = false;
});

function setup() {
    // A-Frame draws the 3D scene, so p5 does not need its own canvas
    noCanvas();

    // the A-Frame world, using the id of the a-scene tag in index.html
    world = new AFrameP5.World('VRScene');

    // soft blue background, like my portfolio site
    world.setBackground(232, 237, 244);

    // a floor so the box does not float in space
    let floor = new AFrameP5.Plane({
        x: 0, y: 0, z: 0,
        width: 40, height: 40,
        rotationX: -90,
        red: 210, green: 218, blue: 232
    });
    world.add(floor);

    // the model is 10 cm wide in real life, so I make it 25 times bigger here
    // it starts a little turned, so you can see two walls at once
    box = new AFrameP5.GLTF({
        asset: 'penbox',
        x: 0, y: 0, z: 1.5,
        rotationY: 30,
        scaleX: 25, scaleY: 25, scaleZ: 25
    });
    world.add(box);

    // W A S D move the camera; slow it down a little so it is easy to stay near the box
    let cam = document.querySelector('[wasd-controls]');
    if (cam) {
        cam.setAttribute('wasd-controls', 'acceleration', 20);
    }
}

function draw() {
    // arrow keys turn the box, so you can look at every wall and joint
    // (the camera does not move with them; W A S D move the camera)
    if (arrows.ArrowLeft) {
        box.spinY(-1.5);
    }
    if (arrows.ArrowRight) {
        box.spinY(1.5);
    }
    if (arrows.ArrowUp) {
        box.spinX(-1.5);
    }
    if (arrows.ArrowDown) {
        box.spinX(1.5);
    }
}

// mouse wheel moves you closer or farther away
function mouseWheel(event) {
    if (event.delta > 0) {
        world.moveUserBackward(0.2);
    } else {
        world.moveUserForward(0.2);
    }
    return false;
}
