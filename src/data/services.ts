import polishingTire from "../assets/img/polishing-tire.webp";
import ceramicFinish from "../assets/img/ceramic-finish.webp";
import headlight from "../assets/img/headlight.webp";
import detailShop from "../assets/img/detail-shop.webp";
import type { Service } from "./site";

export const heroImage = detailShop;
export const aboutImage = ceramicFinish;

export const services: Service[] = [
  {
    slug: "detailing",
    eyebrow: "Detailing",
    title: "Interior and Exterior",
    copy: "We take pride in our work, and it shows. Every time you have your vehicle detailed by us, we guarantee that it will be like you picked it off the lot.",
    image: polishingTire,
  },
  {
    slug: "waxing",
    eyebrow: "Waxing",
    title: "Ceramic Coatings",
    copy: "We use the latest in ceramic technology to wax your vehicle for ultimate protection that lasts.",
    image: ceramicFinish,
  },
  {
    slug: "restoration",
    eyebrow: "Restoration",
    title: "Cloudy Headlights Restored",
    copy: "We can restore old cloudy headlights and make them clear and look brand new again.",
    image: headlight,
  },
];
