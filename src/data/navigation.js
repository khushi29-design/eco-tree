/** navigation.js — header and footer menus. Add or reorder links here. */

export const mainNav = [
  { label: "About", href: "/about/" },
  { label: "Services", href: "/capabilities/" },
  { label: "Initiatives", href: "/projects/" },
  { label: "Impact", href: "/impact/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Products", href: "/products/" },
];

export const footerNav = [
  {
    title: "Explore",
    links: [
      { label: "About us", href: "/about/" },
      { label: "Services", href: "/capabilities/" },
      { label: "Initiatives", href: "/projects/" },
      { label: "Impact", href: "/impact/" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Gallery", href: "/gallery/" },
      { label: "Eco products", href: "/products/" },
      { label: "Nature experiences", href: "/capabilities/nature-experiences-learning-play/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
];
