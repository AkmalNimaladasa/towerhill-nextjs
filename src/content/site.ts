/**
 * CENTRAL SITE CONFIGURATION
 * ---------------------------------------------------------------
 * Every fact on the website comes from this folder (src/content/).
 * Values marked `VERIFY` were read from the institute's public posters
 * (2023–2025) and should be confirmed with the owner before launch.
 * Values marked `TODO` are not yet known and are hidden or shown as
 * "on enquiry" until filled in.
 */

export const site = {
  name: "Tower Hill Educational Institute",
  shortName: "Tower Hill Education",
  monogram: "THE",
  tagline: "A place where memories are made", // from the O/L 2022 batch poster
  motto: "Seek knowledge from cradle to grave", // from the certificate of excellence
  foundedYear: 2017, // VERIFY: Ifthar 2025 poster welcomes students "all the way back from 2017"

  /** Public URL used for canonical links, sitemap and Open Graph. TODO: set the real domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://towerhilledu.lk",

  description:
    "Tower Hill Educational Institute in Keselwatta, Panadura: Cambridge, Edexcel and AQA science, maths and psychology classes for IGCSE, GCSE and A-Level, plus English-medium O/L science, taught by Ashfaque Anasdeen.",

  contact: {
    /** WhatsApp number that receives registrations (digits only, country code first). Set by the project brief. */
    whatsappRegistration: process.env.NEXT_PUBLIC_WHATSAPP_REGISTRATION || "94769158234",
    /** WhatsApp number that receives teacher applications. Defaults to the registration number. */
    whatsappRecruitment: process.env.NEXT_PUBLIC_WHATSAPP_RECRUITMENT || "94769158234",
    /** Phone numbers printed on the institute's posters. */
    phones: [
      { label: "Main line", display: "075 714 7018", tel: "+94757147018" },
      { label: "Second line", display: "071 931 9734", tel: "+94719319734" },
    ],
    email: "towerhilledu@gmail.com",
    /** TODO: confirm opening hours. Leave empty to hide. */
    hours: [] as { days: string; time: string }[],
  },

  locations: {
    main: {
      name: "Tower Hill Educational Institute",
      street: "19/1, Circular Road",
      area: "Sarikkamulla, Keselwatta",
      city: "Panadura",
      region: "Western Province",
      country: "LK",
      /**
       * TODO: paste the exact Google Maps share link and embed URL for the institute's pin.
       * Until then the map searches the street address below.
       */
      mapsShareUrl: "",
      mapsEmbedUrl: "",
      geo: null as null | { lat: number; lng: number },
    },
    seminarVenue: {
      name: "Azwar Haji Hall",
      street: "34, Thotupola Road",
      area: "Pallimulla",
      city: "Panadura",
    },
  },

  social: {
    instagram: "https://www.instagram.com/towerhill_edu/",
    facebook: "", // TODO: posters show a Facebook icon; add the page URL
    linkedin: "", // TODO
    whatsapp: "", // filled automatically from contact.whatsappRegistration
  },

  examBoards: ["Cambridge", "Pearson Edexcel", "AQA"],
  languageMedium: "English",
} as const;

export function fullAddress(loc = site.locations.main) {
  return `${loc.street}, ${loc.area}, ${loc.city}`;
}

export function directionsUrl() {
  const m = site.locations.main;
  if (m.mapsShareUrl) return m.mapsShareUrl;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${fullAddress()}, Sri Lanka`
  )}`;
}

export function mapEmbedUrl() {
  const m = site.locations.main;
  if (m.mapsEmbedUrl) return m.mapsEmbedUrl;
  return `https://www.google.com/maps?q=${encodeURIComponent(`${fullAddress()}, Sri Lanka`)}&output=embed`;
}
