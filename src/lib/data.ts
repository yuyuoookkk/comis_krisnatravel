export interface AirportRoute {
  id: string
  dest: string
  /** Small line under the destination. */
  sub: string
  /** Thousands of rupiah: "250" means IDR 250k. Leave it out to show "Ask for fare". */
  price?: string
}

// Pickup from Ngurah Rai Airport (DPS), sorted by price.
export const airport: AirportRoute[] = [
  { id: "kuta", dest: "Kuta", sub: "Kuta area", price: "250" },
  { id: "canggu", dest: "Canggu", sub: "Canggu area", price: "350" },
  { id: "uluwatu", dest: "Uluwatu", sub: "Uluwatu area", price: "450" },
  { id: "ubud-s", dest: "Ubud South", sub: "Ubud, Selatan", price: "450" },
  { id: "ubud-n", dest: "Ubud North", sub: "Ubud, Utara", price: "550" },
  // No fare yet: add price: "..." to show it.
  { id: "sidemen", dest: "Sidemen", sub: "Karangasem, East Bali" },
  { id: "lovina", dest: "Lovina", sub: "North Bali" },
]

export interface Tour {
  id: string
  name: string
  alt: string
  img: string
  desc: string
}

// No prices on purpose: clients ask on WhatsApp or WeChat.
export const tours: Tour[] = [
  {
    id: "bali-area",
    name: "Tour Bali Area",
    alt: "Kuta",
    img: "/assets/dest-kuta.jpg",
    desc: "A day around the island with a private driver, planned around where you stay.",
  },
  {
    id: "ubud-kintamani",
    name: "Ubud Kintamani Tour",
    alt: "Kintamani",
    img: "/assets/dest-kintamani.jpg",
    desc: "A day from Ubud up to Kintamani, with your driver for the road.",
  },
  {
    id: "ubud",
    name: "Ubud Tour",
    alt: "Ubud",
    img: "/assets/dest-ubud.jpg",
    desc: "Ubud and the countryside around it, at your own pace.",
  },
  {
    id: "uluwatu",
    name: "Uluwatu Tour",
    alt: "Uluwatu",
    img: "/assets/dest-uluwatu.jpg",
    desc: "The cliffs and beaches of the southern Bukit peninsula.",
  },
  {
    id: "nusa-ulu",
    name: "Nusa Dua and Uluwatu Tour",
    alt: "Nusa Dua",
    img: "/assets/dest-nusa-dua.jpg",
    desc: "Nusa Dua and Uluwatu combined in one day.",
  },
  {
    id: "karangasem",
    name: "Karangasem Tour",
    alt: "East Bali",
    img: "/assets/dest-amed.jpg",
    desc: "East Bali, with Tirta Gangga and the Lempuyang temple.",
  },
  {
    id: "nusa-penida",
    name: "Nusa Penida Tour",
    alt: "Nusa Penida",
    img: "/assets/tour-nusa-penida.jpg",
    desc: "A day trip to Nusa Penida island. Ask us about the boat and the route.",
  },
  {
    id: "lovina",
    name: "Lovina Tour",
    alt: "Lovina",
    img: "/assets/dest-lovina.jpg",
    desc: "Lovina on the north coast, known for sunrise dolphin trips.",
  },
  {
    id: "tanah-lot",
    name: "Tanah Lot Sunset Tour",
    alt: "Tanah Lot",
    img: "/assets/dest-canggu.jpg",
    desc: "The sea temple of Tanah Lot at sunset, with Canggu or Seminyak on the way.",
  },
  {
    id: "bedugul",
    name: "Bedugul Tour",
    alt: "Bedugul",
    img: "/assets/dest-kintamani.jpg",
    desc: "Cool highlands with Ulun Danu Beratan temple on the lake and the Handara gate.",
  },
  {
    id: "waterfall",
    name: "Bali Waterfall Tour",
    alt: "Waterfalls",
    img: "/assets/dest-ubud.jpg",
    desc: "Tegenungan, Tukad Cepung and other waterfalls around Ubud, with time to swim.",
  },
  {
    id: "batur",
    name: "Mount Batur Sunrise Tour",
    alt: "Mount Batur",
    img: "/assets/dest-amed.jpg",
    desc: "An early start for the sunrise at Mount Batur, then breakfast and the Kintamani view.",
  },
]

export interface WeddingCar {
  id: string
  name: string
  alt: string
  img: string
  spec: string
}

// Add more cars here. The price is always asked on WhatsApp or WeChat.
export const weddingCars: WeddingCar[] = [
  {
    id: "alphard",
    name: "Toyota Alphard, Black",
    alt: "Black Toyota Alphard decorated with white flowers and ribbon",
    img: "/assets/car-alphard-black.jpg",
    spec: "Black · white flower decoration",
  },
  {
    id: "innova",
    name: "Toyota Innova Reborn, Black",
    alt: "Black Toyota Innova decorated with pink flowers and white ribbon",
    img: "/assets/car-innova-black.jpg",
    spec: "Black · pink flower decoration",
  },
]

export interface FleetClass {
  id: string
  name: string
  blurb: string
  models: string[]
  /** Shown under the list when there are more cars than the ones named. */
  more?: string
}

// The cars on offer, smallest to largest. Add or remove models here.
export const fleet: FleetClass[] = [
  {
    id: "standard",
    name: "Standard car",
    blurb: "Everyday cars for airport pickups and day tours.",
    models: ["APV", "Avanza / Xenia", "Rush / Terios"],
  },
  {
    id: "premium",
    name: "Premium car",
    blurb: "More comfort for longer days on the road.",
    models: ["Innova", "Innova Reborn", "Innova Zenix"],
    more: "And other premium cars. Ask what is free on your date.",
  },
  {
    id: "long",
    name: "Long car",
    blurb: "Vans for large groups travelling together.",
    models: ["HiAce", "Elf"],
  },
]
