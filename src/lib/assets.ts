// Assets exported from the Figma design, served from /public/assets.
// cover / pink-guy / sound-banner / joji-on-stage are frame-exact renders of the
// CROP fills (crop + Figma image filters baked in), so they match their frame's aspect.
// *-hd files: cover rebuilt from the 3277px original (colour-matched to Figma);
// slow-dancing / sound-portrait upscaled with Real-ESRGAN + EDSR blend (same framing and colour).
// BASE_URL keeps paths valid when deployed under a GitHub Pages sub-path.
const base = `${import.meta.env.BASE_URL}assets`;

export const assets = {
  coverJoji: `${base}/cover-joji-hd.jpg`,
  coverGrain: `${base}/8eb52294823ec667.svg`,
  filthyFrank: `${base}/778f9e19d216eae7.png`,
  pinkGuy: `${base}/pink-guy.png`,
  inTongues: `${base}/18e7c20ca2a7e5a0.png`,
  slowDancing: `${base}/slow-dancing-sharp.jpg`,
  soundPortrait: `${base}/sound-portrait-sharp.jpg`,
  soundBanner: `${base}/sound-banner.png`,
  smithereens: `${base}/fc4836802f5644aa.png`,
  glimpseOfUs: `${base}/12b6cd6846fbc135.png`,
  jojiOnStage: `${base}/joji-on-stage.png`,
  line1: `${base}/62919bc3de0ef530.svg`,
  line2: `${base}/f77468a395288020.svg`,
  line3: `${base}/a6201c54be20bfec.svg`,
  line4: `${base}/b22e2d02adef8f2d.svg`,
  soundGradient: `${base}/805960fe1472b0e2.svg`,
} as const;
