import { Color, DisplayMode, Engine, FadeInOut, vec } from "excalibur";
import { loader, Resources } from "./resources";
import { MyLevel } from "./level";
import { SCALE } from "./constants";

// Goal is to keep main.ts small and just enough to configure the engine

// const HEIGHT = 288 * SCALE;
// const WIDTH = 224 * SCALE;
const HEIGHT = 304 * SCALE; // 760 px
const WIDTH = 232 * SCALE; // 580 px

const game = new Engine({
  width: WIDTH, // Logical width and height in game pixels
  height: HEIGHT,
  backgroundColor: Color.DarkGray,
  displayMode: DisplayMode.Fixed, // Display mode tells excalibur how to fill the window
  pixelArt: true, // pixelArt will turn on the correct settings to render pixel art without jaggies or shimmering artifacts
  scenes: {
    start: MyLevel,
  },
  // physics: {
  //   solver: SolverStrategy.Realistic,
  //   substep: 5 // Sub step the physics simulation for more robust simulations
  // },
  // fixedUpdateTimestep: 16 // Turn on fixed update timestep when consistent physic simulation is important
});

game
  .start("start", {
    // name of the start scene 'start'
    loader, // Optional loader (but needed for loading images/sounds)
    inTransition: new FadeInOut({
      // Optional in transition
      duration: 500,
      direction: "in",
      color: Color.Black,
    }),
  })
  .then(() => {
    // Do something after the game starts
    Resources.Background.addToScene(game.currentScene);
  });
