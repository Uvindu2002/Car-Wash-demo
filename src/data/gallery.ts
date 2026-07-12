export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  hueFrom: string;
  hueTo: string;
};

export const galleryItems: GalleryItem[] = [
  {
    id: "interior-deep-clean",
    title: "Interior Deep Clean",
    category: "Interior",
    hueFrom: "#1c42cf",
    hueTo: "#0a1338",
  },
  {
    id: "ceramic-coating",
    title: "Ceramic Coating Finish",
    category: "Exterior",
    hueFrom: "#2f60ee",
    hueTo: "#152563",
  },
  {
    id: "engine-bay-detail",
    title: "Engine Bay Detail",
    category: "Engine",
    hueFrom: "#384162",
    hueTo: "#05070f",
  },
  {
    id: "headlight-restoration",
    title: "Headlight Restoration",
    category: "Restoration",
    hueFrom: "#5788fb",
    hueTo: "#1832a3",
  },
  {
    id: "full-detail-package",
    title: "Full Detail Package",
    category: "Full Detail",
    hueFrom: "#0a1338",
    hueTo: "#2f60ee",
  },
  {
    id: "wheel-tire-shine",
    title: "Wheel & Tire Shine",
    category: "Exterior",
    hueFrom: "#172a7f",
    hueTo: "#8ab0ff",
  },
];
