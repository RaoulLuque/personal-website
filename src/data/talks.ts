import type { Talk } from '../lib/types';

export const talks: Talk[] = [
  {
    title: 'Path-constrained Packing on Trees',
    authors: ['Joint work with Sam Fiorini, Philipp Pabst and Britta Peis'],
    venue: 'New Perspectives in Network Design, Hanse Wissenschaftskolleg',
    venueHref: 'https://hanse-ias.de/en/veranstaltungen/veranstaltung-detail-uebersicht/event/724',
    year: 2026,
    links: {
      slides: 'new_perspectives_2026_talk_slides.pdf',
    },
  },
  {
    title: 'A 1.5-Approximation for Graphic Multi-Depot Multiple TSP',
    authors: ['Joint work with Niklas Dahlmeier, Philipp Pabst and Laura Vargas Koch'],
    venue: 'FRICO 2026, TU Berlin',
    venueHref: 'https://www3.math.tu-berlin.de/combi/frico26/',
    year: 2026,
    note: 'Elevator Pitch',
    links: {
      slides: 'frico_2026_pitch_talk_slides.pdf',
    },
  },
];
