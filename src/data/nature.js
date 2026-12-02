/**
 * nature.js — the "Explore nature" stories on the homepage.
 * Every statement comes from the existing company, capability or project data.
 *
 * Photos marked `stock: true` are illustrative nature photographs from Unsplash
 * (Unsplash License: free to use, no permission needed). They are shown with a small
 * "Illustrative photo" credit so they are never mistaken for project photographs.
 * Replace them with your own field photos at any time.
 */

export const natureStories = [
  {
    id: "water",
    eyebrow: "Water",
    title: "Slow it. Sink it. Store it.",
    text: "Ridge-to-valley planning holds rain where it falls, then recharges the ground beneath.",
    image: "/images/nature/forest-stream-reflection",
    alt: "A calm forest stream reflecting the trees on its banks",
    stock: true,
    href: "/capabilities/conservation-engineering-water/",
    cta: "Ridge to valley",
  },
  {
    id: "native",
    eyebrow: "Native species",
    title: "Native trees, chosen for the site.",
    text: "Indigenous species support local birds, insects and soil life, and are planned with soil and water before planting.",
    image: "/images/nature/old-tree-buttress-roots",
    alt: "An old tree with wide buttress roots and a sunlit canopy",
    stock: true,
    href: "/capabilities/restoration-afforestation/",
    cta: "Restoration",
  },
  {
    id: "birds",
    eyebrow: "Biodiversity",
    title: "147+ bird species, documented.",
    text: "A recorded baseline is the only way to show what has changed. At Project Nisargavedh the record keeps growing.",
    image: "/images/nature/kingfisher-on-branch",
    alt: "A kingfisher perched on a thin branch",
    stock: true,
    href: "/projects/nisargavedh/",
    cta: "Project Nisargavedh",
  },
  {
    id: "habitat",
    eyebrow: "Habitats",
    title: "Habitats, not just greenery.",
    text: "Log piles, rock piles and wetland edges give shelter to insects, reptiles and birds.",
    image: "/images/nature/fern-understorey",
    alt: "Dense green fern fronds on a forest floor",
    stock: true,
    href: "/capabilities/biodiversity-habitats/",
    cta: "Biodiversity",
  },
  {
    id: "nursery",
    eyebrow: "Rare plants",
    title: "Raising what is hard to find.",
    text: "Nurseries propagate rare, endangered and threatened species for restoration and conservation parks.",
    image: "/images/nature/native-seedlings-nursery-pots",
    alt: "Young seedlings growing in nursery pots",
    stock: true,
    href: "/projects/ret-conservation-park/",
    cta: "RET Conservation Park",
  },
  {
    id: "carbon",
    eyebrow: "Carbon",
    title: "Clarity before claims.",
    text: "Carbon stock, sequestration and footprint are three different things. We estimate each with stated methods.",
    image: "/images/nature/forest-canopy-from-below",
    alt: "Looking up through tall tree trunks to the forest canopy",
    stock: true,
    href: "/capabilities/carbon-sustainability-consultancy/",
    cta: "Carbon consultancy",
  },
];

/** The four-step approach (condensed from the eight-step method in company.js). */
export const approach = [
  { step: "Assess", text: "A site visit and baseline that reads land, water, life and people together." },
  { step: "Design", text: "Species, soil and water planned before a single sapling goes in." },
  { step: "Deliver", text: "Restoration, conservation works and interpretation by one accountable team." },
  { step: "Monitor", text: "Survival tracked year after year, with clearly labelled evidence." },
];
