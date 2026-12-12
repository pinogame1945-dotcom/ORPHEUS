// File paths are local generated public assets; never publish font binaries as video artifacts.
export const CAPTION_FONTS=Object.freeze({
 keifont:Object.freeze({family:'ORPHEUS Kei',src:'generated/fonts/keifont.ttf',weight:400}),
 roundedBlack:Object.freeze({family:'ORPHEUS Rounded Black',src:'generated/fonts/rounded-black.ttf',weight:900})
});
export function captionFont(preset){return Object.hasOwn(CAPTION_FONTS,preset)?CAPTION_FONTS[preset]:null;}
export function requiredCaptionFonts(layers){return [...new Set(layers.map(l=>captionFont(l.fontPreset)).filter(Boolean))];}

export function validateFontPreset(preset){if(preset!==undefined&&preset!=='sans'&&!captionFont(preset))throw Error('Unknown font preset '+preset);return preset;}
