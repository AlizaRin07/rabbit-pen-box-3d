# NewJeans Rabbit Pen Box in 3D

A 3D model of a pen box I designed and 3D printed, in a P5 A-Frame scene.
The box is 10 cm wide, printed in white and red. Its four walls lock together with finger joints. Each wall is different: a NewJeans logo, jumping rabbits, and an arched sign on the back. The walls have slots, so you can see inside.

![Render of the box, front](render-front.jpg)

- **Try it:** https://alizarin07.github.io/rabbit-pen-box-3d/
- **Portfolio:** https://alizarin07.github.io/

## Why 3D

A photo shows one side. A video shows the sides I chose. This box has four different walls, joints on every corner, and an inside you can see through the slots. To understand it, you need to turn it yourself.

## Controls

- ← → turn the box, ↑ ↓ tip it
- Scroll, or W / S, to move closer or farther
- Drag to look around
- On a VR headset, press the VR button

## How I made it

1. I designed the box for 3D printing, in two colors.
2. The 3MF print file was converted to one `.glb` file (white part + red part, Draco-compressed), because A-Frame cannot read 3MF or STL.
3. I started from the class example "p5af - 10_3DModels" (AFrameP5 v2.3 by Craig Kapp) and loaded my model with `AFrameP5.GLTF`.

## Built with

p5.js 1.11.1 · A-Frame 1.6.0 · AFrameP5 v2.3

## AI use

Claude converted the 3MF file to GLB and helped write this scene from the class example. TODO: say if AI helped design the box.
