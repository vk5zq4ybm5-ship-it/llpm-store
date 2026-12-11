/**
 * The launch catalog. Six pieces, plus the bracelets list below.
 * Bracelets are not sold from this bag. Someone else already designed them.
 * Leave photo and url empty until Harley has a picture and a direct link.
 *
 * Photos live in public/assets and are referenced by path, so you can
 * replace a file without touching this list. Each color has a `front`
 * photo. Tees and the hoodie also have a `back`.
 *
 * The first color in each list is the one shown on the shop grid.
 * Prices are starter numbers. Change them before anything is offered for sale.
 */

const apparel = ["S", "M", "L", "XL", "XXL"]

export const products = [
  {
    id: "llpm-trucker-hat",
    slug: "llpm-trucker-hat",
    name: "LLPM Trucker Hat",
    price: 34,
    featured: true,
    description:
      "A mesh-back trucker hat with LLPM embroidered on the front. Forest Green & White has a white front with a forest brim and mesh. Navy & White has a white front with a navy brim and mesh.",
    colors: [
      {
        id: "forest-white",
        name: "Forest Green & White",
        hex: "#1E3D32",
        swatch: "linear-gradient(135deg, #F7F7F5 50%, #1E3D32 50%)",
        front: "/assets/trucker-hat-llpm-cream-green.jpg",
      },
      {
        id: "navy-white",
        name: "Navy & White",
        hex: "#1C3058",
        swatch: "linear-gradient(135deg, #F7F7F5 50%, #1C3058 50%)",
        front: "/assets/trucker-hat-llpm-white-navy.jpg",
      },
    ],
    sizes: ["One size"],
  },
  {
    id: "pocket-tee",
    slug: "pocket-tee",
    name: "LLPM Pocket Tee",
    price: 38,
    featured: true,
    description:
      "A heavyweight pocket tee in crisp white or navy. LLPM is on the left chest pocket. The back carries Harley’s lighthouse, with LLPM above the drawing.",
    colors: [
      {
        id: "white",
        name: "White",
        hex: "#F7F7F5",
        front: "/assets/pocket-tee-white-front.jpg",
        back: "/assets/tee-white-back-llpm-top.jpg",
      },
      {
        id: "navy",
        name: "Navy",
        hex: "#1C3058",
        front: "/assets/pocket-tee-navy-front.jpg",
        back: "/assets/tee-navy-back-llpm-top.jpg",
      },
    ],
    sizes: apparel,
  },
  {
    id: "classic-tee",
    slug: "classic-tee",
    name: "LLPM Classic Tee",
    price: 36,
    featured: true,
    description:
      "A heavyweight tee, with no pocket, in crisp white or navy. A small LLPM sits on the left chest. The back carries Harley’s lighthouse, with LLPM above the drawing.",
    colors: [
      {
        id: "white",
        name: "White",
        hex: "#F7F7F5",
        front: "/assets/chest-tee-white-front.jpg",
        back: "/assets/tee-white-back-llpm-top.jpg",
      },
      {
        id: "navy",
        name: "Navy",
        hex: "#1C3058",
        front: "/assets/chest-tee-navy-front.jpg",
        back: "/assets/tee-navy-back-llpm-top.jpg",
      },
    ],
    sizes: apparel,
  },
  {
    id: "hoodie",
    slug: "hoodie",
    name: "LLPM Heavyweight Hoodie",
    price: 68,
    featured: true,
    description:
      "A heavyweight pullover hoodie in forest green or navy. A small LLPM sits on the left chest. The back carries Harley’s lighthouse. On navy, LLPM sits above the drawing.",
    colors: [
      {
        id: "forest",
        name: "Forest Green",
        hex: "#1E3D32",
        front: "/assets/hoodie-green-front.jpg",
        back: "/assets/hoodie-green-back.jpg",
      },
      {
        id: "navy",
        name: "Navy",
        hex: "#1C3058",
        front: "/assets/hoodie-navy-front.jpg",
        back: "/assets/hoodie-navy-back.jpg",
      },
    ],
    sizes: apparel,
  },
  {
    id: "canvas-tote",
    slug: "canvas-tote",
    name: "LLPM Canvas Tote",
    price: 28,
    featured: true,
    description:
      "A natural canvas tote. LLPM sits above Harley’s lighthouse on the front.",
    colors: [
      {
        id: "natural",
        name: "Natural",
        hex: "#E7E0D2",
        front: "/assets/tote-bag-lighthouse.jpg",
      },
    ],
    sizes: ["One size"],
  },
  {
    id: "oval-sticker",
    slug: "oval-sticker",
    name: "LLPM Oval Sticker",
    price: 4,
    featured: true,
    description:
      "A forest-green oval sticker with a white edge and white serif LLPM.",
    colors: [
      {
        id: "forest",
        name: "Forest",
        hex: "#1E3D32",
        front: "/assets/sticker-oval-llpm.jpg",
      },
    ],
    sizes: ["One size"],
  },
]

/**
 * Bracelets live outside this shop. Do not draw artwork for them.
 * photo: a path such as "/images/bracelet-1.jpg", or "" to keep the empty frame.
 * url: a full https link, or "" to show "Link coming soon".
 */
export const bracelets = [
  {
    id: "bracelet-style-1",
    name: "LLPM Bracelet — Style 1",
    photo: "",
    note: "[Harley: add bracelet photo & direct link]",
    url: "",
  },
  {
    id: "bracelet-style-2",
    name: "LLPM Bracelet — Style 2",
    photo: "",
    note: "[Harley: add bracelet photo & direct link]",
    url: "",
  },
]

export function getProduct(slug) {
  return products.find((product) => product.slug === slug)
}

export function colorViews(color) {
  const views = [{ id: "front", label: "Front", src: color.front }]
  if (color.back) views.push({ id: "back", label: "Back", src: color.back })
  return views
}

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
}
