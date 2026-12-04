// NewJeans Rabbit Pen Box in 3D
// Built on the P5 A-Frame "10_3DModels" example from class (AFrameP5 v2.3).
// The box is a real object I designed and 3D printed in two colors.
// Its four walls lock together with finger joints, so you need to turn it to see how it works.

let world;
let box;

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

    // the model is 10 cm wide in real life, so I make it 10 times bigger here
    box = new AFrameP5.GLTF({
        asset: 'penbox',
        x: 0, y: 0.6, z: -2.5,
        scaleX: 10, scaleY: 10, scaleZ: 10
    });
    world.add(box);
}

function draw() {
    // arrow keys turn the box, so you can look at every wall and joint
    if (keyIsDown(LEFT_ARROW)) {
        box.spinY(-1.5);
    }
    if (keyIsDown(RIGHT_ARROW)) {
        box.spinY(1.5);
    }
    if (keyIsDown(UP_ARROW)) {
        box.spinX(-1.5);
    }
    if (keyIsDown(DOWN_ARROW)) {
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
