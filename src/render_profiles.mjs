// All compositions retain their 1920x1080 logical canvas. Only render scale changes.
export const RENDER_PROFILES=Object.freeze({draft:.5,preview:2/3,review:5/6,final:1});
export const RENDER_SCALES=Object.freeze([.25,.5,2/3,.75,5/6,1]);
export function validRenderScale(v){return RENDER_SCALES.includes(v);}
