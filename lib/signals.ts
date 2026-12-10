/* Mutable, non-reactive signals read inside the render loop.
   Nothing here triggers React renders — it is the fast path. */

export const signals = {
  /** 0 = boot sequence framing, 1 = released into the world */
  boot: 0,
  /** identity core collapse (0 full size, 1 collapsed to a point) */
  collapse: 0,
  /** pointer influence strength on the identity core */
  coreHover: 0,
  /** project focus: environment shift 0..1 */
  focus: 0,
  /** drivable world offsets (-1..1), applied by the camera rig */
  driveX: 0,
  driveY: 0,
};

export const scrollState = {
  progress: 0,
  velocity: 0,
};

export const pointerState = {
  /** normalized -1..1, raw */
  x: 0,
  y: 0,
  /** smoothed (what the camera chases) */
  sx: 0,
  sy: 0,
  /** px velocity magnitude, decays */
  speed: 0,
  /** client px */
  px: 0,
  py: 0,
};
