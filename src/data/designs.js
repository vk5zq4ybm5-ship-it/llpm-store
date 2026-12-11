/**
 * The Designs gallery. Each entry is a starter mark in /designs.
 * `ground` is the paper color behind the preview: forest, cream, or stone.
 */

import hat from "../../designs/01-hat-embroidery.png"
import badge from "../../designs/02-circular-badge.png"
import wordmark from "../../designs/03-wordmark.png"
import back from "../../designs/04-tee-back.png"
import chest from "../../designs/05-left-chest.png"
import sticker from "../../designs/06-sticker.png"
import crest from "../../designs/07-vintage-crest.png"
import oval from "../../designs/08-oval-sticker.png"

export const designs = [
  {
    id: "hat-embroidery",
    name: "Hat embroidery",
    file: "designs/01-hat-embroidery.svg",
    image: hat,
    ground: "forest",
    usedOn: "LLPM Lighthouse Hat",
    note: "The lighthouse with a small LLPM under it. Drawn in cream so it can be stitched on forest cloth.",
  },
  {
    id: "circular-badge",
    name: "Circular badge",
    file: "designs/02-circular-badge.svg",
    image: badge,
    ground: "cream",
    usedOn: "LLPM Crewneck",
    note: "Live Like across the top, Patrick Moore across the bottom, the lighthouse in the middle.",
  },
  {
    id: "wordmark",
    name: "LLPM wordmark",
    file: "designs/03-wordmark.svg",
    image: wordmark,
    ground: "cream",
    usedOn: "Letters alone — a label, a hem, a hangtag",
    note: "The letters by themselves, in Cormorant Garamond. No drawing.",
  },
  {
    id: "back-print",
    name: "Back print",
    file: "designs/04-tee-back.svg",
    image: back,
    ground: "cream",
    usedOn: "LLPM Classic Tee and the tote",
    note: "The full drawing, the tagline, and a small LLPM. Sized for the back of a shirt.",
  },
  {
    id: "left-chest",
    name: "Left-chest LLPM",
    file: "designs/05-left-chest.svg",
    image: chest,
    ground: "cream",
    usedOn: "LLPM Quarter-Zip",
    note: "A quiet chest mark. Four letters, nothing else.",
  },
  {
    id: "sticker",
    name: "Die-cut sticker",
    file: "designs/06-sticker.svg",
    image: sticker,
    ground: "stone",
    usedOn: "LLPM Sticker",
    note: "An earlier arch-shaped die-cut. The cream field is the vinyl; the drawing is the print.",
  },
  {
    id: "oval-sticker",
    name: "Oval sticker",
    file: "designs/08-oval-sticker.svg",
    image: oval,
    ground: "stone",
    usedOn: "LLPM Oval Sticker",
    note: "A forest oval with a white edge, a white inner line, and white serif LLPM. This is the sticker in the shop.",
  },
  {
    id: "crest",
    name: "Vintage crest",
    file: "designs/07-vintage-crest.svg",
    image: crest,
    ground: "cream",
    usedOn: "LLPM Hoodie",
    note: "A seal with EST. [YEAR]. The year is a placeholder — replace [YEAR] in the SVG when you choose one.",
  },
]
