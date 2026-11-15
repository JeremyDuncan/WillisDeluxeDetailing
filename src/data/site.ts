// Single source of truth for all Willis Deluxe Detailing business content.
// Every value here is carried over verbatim from the original static site.

export const business = {
  name: "Willis Deluxe Detailing",
  legalName: "Willis Deluxe Detailing LLC",
  tagline: "Quality Results",
  shortDescription: "An exceptional car detail business in Dallas, Georgia.",
  phone: "678-558-4991",
  phoneHref: "tel:+16785584991",
  address: {
    street: "43 Dallas Nebo Rd",
    city: "Dallas",
    state: "GA",
    zip: "30157",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=43+Dallas+Nebo+Rd+Dallas+GA+30157",
  established: 2022,
} as const;

export const promise =
  "When you walk into our shop to have your vehicle detailed, we are dedicated to providing you with friendly service, a welcoming atmosphere, and above all else, excellent results. If you are not satisfied, please let us know and we will do whatever we can to make things right!";

export const aboutCopy =
  "We take pride with our customer service, quality of work, and attention to detail. We guarantee that you will be satisfied with the results of our service.";

export const intro =
  "At Willis Deluxe Detailing we take pride in the quality of our work. We guarantee you will be satisfied with our service.";

/* ---------------------------------- Hours --------------------------------- */

export type Hours = {
  /** 0 = Sunday, matches Date.getDay() */
  day: number;
  label: string;
  open: string | null;
  close: string | null;
  display: string;
};

export const hours: Hours[] = [
  { day: 0, label: "Sunday", open: null, close: null, display: "Closed" },
  { day: 1, label: "Monday", open: null, close: null, display: "Closed" },
  { day: 2, label: "Tuesday", open: "07:00", close: "15:00", display: "7:00 AM to 3:00 PM" },
  { day: 3, label: "Wednesday", open: "07:00", close: "15:00", display: "7:00 AM to 3:00 PM" },
  { day: 4, label: "Thursday", open: "07:00", close: "15:00", display: "7:00 AM to 3:00 PM" },
  { day: 5, label: "Friday", open: "07:00", close: "15:00", display: "7:00 AM to 3:00 PM" },
  { day: 6, label: "Saturday", open: "09:00", close: "15:00", display: "9:00 AM to 3:00 PM" },
];

/* --------------------------------- Pricing -------------------------------- */

export const serviceTiers = [
  "Basic Hand Wash and Dry",
  "Exterior Detail",
  "Interior Detail",
  "Deluxe Detail",
] as const;

export type VehicleRow = {
  vehicle: string;
  prices: [number, number, number, number];
};

export const pricing: VehicleRow[] = [
  { vehicle: "Car", prices: [15, 30, 35, 130] },
  { vehicle: "Regular Cab Truck", prices: [20, 40, 45, 140] },
  { vehicle: "Extended Cab Truck", prices: [30, 60, 65, 180] },
  { vehicle: "Van", prices: [40, 80, 85, 250] },
  { vehicle: "Small SUV", prices: [25, 40, 45, 140] },
  { vehicle: "Mid-Size SUV", prices: [35, 60, 70, 180] },
  { vehicle: "Full-Size SUV", prices: [40, 70, 75, 200] },
];

export const deluxeNote =
  "Appointments or drop-off recommended for Deluxe Detailing (2-3 hours)";

export const pricingNote =
  "Prices based on condition of vehicle (prices may vary)";

export type AddOn = {
  name: string;
  price: string;
  note?: string;
  /** Multi-line pricing, e.g. ceramic coating by vehicle class */
  variants?: { label: string; price: string }[];
};

export const addOns: AddOn[] = [
  { name: "Headlight Restoration", price: "$80", note: "any vehicle" },
  { name: "Clean Engine Compartment", price: "$25", note: "any vehicle" },
  {
    name: "Ceramic Coating",
    price: "",
    variants: [
      { label: "Cars", price: "$400" },
      { label: "Trucks", price: "$575" },
      { label: "Large SUV / Trucks", price: "$650" },
    ],
  },
  { name: "Interior Stain Removal", price: "$35" },
  { name: "Clay Bar", price: "$25", note: "price varies by condition" },
  { name: "Pet Hair Removal", price: "$49.99" },
  { name: "Road Tar Removal", price: "$15" },
  { name: "Minor Scratch Removal", price: "$25" },
  { name: "Plastic Restoration", price: "$40" },
];

/* -------------------------------- Services -------------------------------- */

export type Service = {
  slug: string;
  eyebrow: string;
  title: string;
  copy: string;
  image: string;
};
