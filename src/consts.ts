import type { Site, Metadata, Socials } from "@types";

export const SITE: Site = {
  NAME: "Sin Arch",
  EMAIL: "sin.architettura@gmail.com",
  // NUM_NEWS_ON_HOMEPAGE: 0,
  // NUM_RICERCA_ON_HOMEPAGE: 0,
  // NUM_PROJECTS_ON_HOMEPAGE: 0,
};

export const HOME: Metadata = {
  TITLE: "Studio di architettura a Bari",
  DESCRIPTION: "SIN ARCH è uno studio di architettura con sede a Bari: progettazione architettonica e urbana, paesaggio, spazio pubblico e ricerca.",
};

export const NEWS: Metadata = {
  TITLE: "News",
  DESCRIPTION: "Rassegna stampa e notizie su SIN ARCH e sui suoi progetti.",
};

export const RICERCA: Metadata = {
  TITLE: "Ricerca",
  DESCRIPTION: "Ricerca di SIN ARCH in ambito accademico e con gli enti locali: mostre, workshop, convegni e studi.",
};

export const PROGETTI: Metadata = {
  TITLE: "Progetti",
  DESCRIPTION: "I progetti di SIN ARCH: architettura, spazi pubblici, parchi e ristrutturazioni di abitazioni.",
};

export const DISEGNI: Metadata = {
  TITLE: "Disegni",
  DESCRIPTION: "Disegni e rappresentazioni di architettura dello studio SIN ARCH.",
};

export const SOCIALS: Socials = [
  // {
  //   NAME: "twitter-x",
  //   HREF: "https://twitter.com/markhorn_dev",
  // },
  {
    NAME: "instagram",
    HREF: "https://www.instagram.com/sin_architettura"
  },
  {
    NAME: "facebook",
    HREF: "https://www.facebook.com/SIN.architettura"
  }
  // {
  //   NAME: "linkedin",
  //   HREF: "#",
  // }
];
