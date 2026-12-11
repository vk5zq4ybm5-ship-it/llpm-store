/**
 * Words for the pages that are not products.
 * Placeholders in [square brackets] are for Harley to replace.
 * Do not invent details about Patrick. The only facts this site should
 * state are his name, that he was Harley's friend, and that he died young.
 */

export const about = {
  title: "About Patrick",
  lede: "Patrick Moore was a close friend of Harley Simon. He died young. This page is for him.",
  storyHeading: "His story",
  story: "[Harley: write about Patrick here]",
  photosHeading: "Photographs",
  photosNote: "[Harley: add photos of Patrick. Put each file in public/images and set src below. Leave src empty to keep the frame.]",
  photos: [
    { id: "photo-1", src: "", alt: "", label: "Photo of Patrick", caption: "[Harley: add a caption]" },
    { id: "photo-2", src: "", alt: "", label: "Photo of Patrick", caption: "[Harley: add a caption]" },
    { id: "photo-3", src: "", alt: "", label: "Photo of Patrick", caption: "[Harley: add a caption]" },
    { id: "photo-4", src: "", alt: "", label: "Photo of Patrick", caption: "[Harley: add a caption]" },
    { id: "photo-5", src: "", alt: "", label: "Photo of Patrick", caption: "[Harley: add a caption]" },
    { id: "photo-6", src: "", alt: "", label: "Photo of Patrick", caption: "[Harley: add a caption]" },
  ],
  memoriesHeading: "Memories of Patrick",
  memoriesNote: "Friends who knew him are welcome to share a memory, in their own words.",
  memoryInvite: "To have a memory added here, email it to Harley.",
  memoryEmail: "[Harley: add your email]",
  memories: [
    {
      id: "memory-1",
      text: "[Harley: a memory from a friend]",
      name: "[Friend’s name]",
      relation: "[How they knew Patrick]",
    },
    {
      id: "memory-2",
      text: "[Harley: another memory, in their words]",
      name: "[Friend’s name]",
      relation: "[How they knew Patrick]",
    },
    {
      id: "memory-3",
      text: "[Harley: a memory from someone who knew him]",
      name: "[Friend’s name]",
      relation: "[How they knew Patrick]",
    },
    {
      id: "memory-4",
      text: "[Harley: a short memory to add here]",
      name: "[Friend’s name]",
      relation: "[How they knew Patrick]",
    },
  ],
}

export const mission = {
  title: "The mission",
  statement:
    "Created in Patrick's memory and inspired by the places he loved. A portion of proceeds supports the preservation and restoration of the Golden Gate National Parks.",
  body: "That work is carried by the Golden Gate National Parks Conservancy, which cares for Stinson Beach and the Presidio.",
  percentage: "[Harley: set the donation percentage]",
  confirm:
    "[Harley: before launch, confirm how the gift will be made, and that the Conservancy is comfortable being named.]",
  conservancyUrl: "https://www.parksconservancy.org/",
  conservancyName: "Golden Gate National Parks Conservancy",
}

export const contact = {
  title: "Contact",
  lede: "Questions about a piece, a size, or the mission can come straight to Harley.",
  name: "Harley Simon",
  email: "[Harley: add your email]",
  note: "[Harley: add a note about the best way to reach you]",
}

export const faqs = [
  {
    question: "How does shipping work?",
    answer: "[Harley: add your shipping regions, timing, and cost.]",
  },
  {
    question: "How do I choose a size?",
    answer: "[Harley: add a size chart or a few fit notes for each piece.]",
  },
  {
    question: "Where do the proceeds go?",
    answer:
      "A portion of proceeds is meant to support the preservation and restoration of the Golden Gate National Parks, through the Golden Gate National Parks Conservancy. The share is [Harley: set the donation percentage].",
  },
  {
    question: "Can I return something?",
    answer: "[Harley: add your return policy.]",
  },
  {
    question: "When can I check out?",
    answer:
      "Select Buy Now on a product page or in your bag to open that item on Printify. Confirm your options and quantity there, then complete checkout on Printify.",
  },
]
