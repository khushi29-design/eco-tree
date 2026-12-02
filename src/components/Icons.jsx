/** Icons.jsx — small inline SVG icons (no icon library needed). One consistent 1.6px line style. */
const base = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

/* ---------- interface ---------- */
export const IconMail = (p) => (<svg {...base} {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>);
export const IconPhone = (p) => (<svg {...base} {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>);
export const IconPin = (p) => (<svg {...base} {...p}><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>);
export const IconSearch = (p) => (<svg {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>);
export const IconSend = (p) => (<svg {...base} {...p}><path d="M4 12 20 4l-6 16-3-7-7-1z" /></svg>);
export const IconArrow = (p) => (<svg {...base} width="18" height="18" {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const IconArrowUp = (p) => (<svg {...base} {...p}><path d="M12 19V5M6 11l6-6 6 6" /></svg>);
export const IconArrowDown = (p) => (<svg {...base} {...p}><path d="M12 5v14M6 13l6 6 6-6" /></svg>);
export const IconClose = (p) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>);
export const IconPlay = (p) => (<svg {...base} {...p}><path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none" /></svg>);
export const IconChat = (p) => (<svg {...base} {...p}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A2.5 2.5 0 0 1 3 13.5" /><path d="M8 9.5h8M8 12.5h5" /></svg>);
export const IconLeaf = (p) => (<svg {...base} {...p}><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" /><path d="M5 19c3-4 6-7 10-9" /></svg>);
export const IconCheck = (p) => (<svg {...base} {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>);
export const IconWhatsApp = (p) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.2-.2-.4-.3z" />
  </svg>
);
/** Leaf-and-sprout outline used for product art tiles */
export const IconSprout = (p) => (<svg {...base} viewBox="0 0 48 48" strokeWidth="1.4" {...p}><path d="M24 44V22" /><path d="M24 26c-9 0-14-6-14-14 8 0 14 5 14 14z" /><path d="M24 22c0-9 6-14 15-14 0 9-6 14-15 14z" /><path d="M14 44h20" /></svg>);

/* ---------- services (one per capability letter) ---------- */
export const IconTree = (p) => (<svg {...base} {...p}><path d="M12 21v-7" /><path d="M12 14c-4.4 0-7-2.6-7-6a7 7 0 0 1 14 0c0 3.4-2.6 6-7 6z" /><path d="M12 14l-2.5-2.5M12 12l3-3" /><path d="M8 21h8" /></svg>);
export const IconWater = (p) => (<svg {...base} {...p}><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /><path d="M9 14.5a3 3 0 0 0 3 3" /></svg>);
export const IconButterfly = (p) => (<svg {...base} {...p}><path d="M12 7v12" /><path d="M12 9C10 5 4 3.5 4 8c0 3 3 4.5 6 4.5" /><path d="M12 9c2-4 8-5.5 8-1 0 3-3 4.5-6 4.5" /><path d="M10.5 13c-3 .5-5 2.2-4 4.3 1 2 3.6.5 5.5-2.3" /><path d="M13.5 13c3 .5 5 2.2 4 4.3-1 2-3.6.5-5.5-2.3" /><path d="m10.5 4.5 1.5 2.5 1.5-2.5" /></svg>);
export const IconBook = (p) => (<svg {...base} {...p}><path d="M3 5.5C5.5 4 9 4 12 6c3-2 6.5-2 9-.5V19c-2.5-1.5-6-1.5-9 .5-3-2-6.5-2-9-.5z" /><path d="M12 6v13.5" /></svg>);
export const IconCarbon = (p) => (<svg {...base} {...p}><circle cx="12" cy="12" r="8.5" /><path d="M14.5 9.3A3.5 3.5 0 1 0 14.5 14.7" /><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2" /></svg>);
export const IconQr = (p) => (<svg {...base} {...p}><rect x="3.5" y="3.5" width="6" height="6" rx="1" /><rect x="14.5" y="3.5" width="6" height="6" rx="1" /><rect x="3.5" y="14.5" width="6" height="6" rx="1" /><path d="M14.5 14.5h2.5v2.5M20.5 14.5v6h-3.5M14.5 18v2.5" /></svg>);
export const IconCompass = (p) => (<svg {...base} {...p}><circle cx="12" cy="12" r="8.5" /><path d="m15.5 8.5-2 5-5 2 2-5z" /></svg>);
export const IconBinoculars = (p) => (<svg {...base} {...p}><circle cx="7" cy="15.5" r="3.5" /><circle cx="17" cy="15.5" r="3.5" /><path d="M10.5 15.5h3M4 13.5 6 5h3l1 6M20 13.5 18 5h-3l-1 6" /></svg>);

export const capabilityIcons = { A: IconTree, B: IconWater, C: IconButterfly, D: IconBook, E: IconCarbon, F: IconQr, G: IconCompass, H: IconBinoculars };

/* ---------- social ---------- */
export const IconInstagram = (p) => (<svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>);
export const IconLinkedIn = (p) => (<svg {...base} {...p}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 7.6v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1.9 2.1 2.6V16" /></svg>);
export const IconYouTube = (p) => (<svg {...base} {...p}><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10.5 9.5 4 2.5-4 2.5z" fill="currentColor" /></svg>);
export const IconFacebook = (p) => (<svg {...base} {...p}><path d="M14 8.5h2V5h-2.4C11.3 5 10 6.5 10 8.7V11H8v3.3h2V21h3.4v-6.7h2.4L16.3 11h-2.9V9.2c0-.5.2-.7.6-.7z" /></svg>);
