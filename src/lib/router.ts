export type PageRoute =
  | 'home'
  | 'hackathon'
  | 'agenda'
  | 'exhibition'
  | 'gallery'
  | 'participate';

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '#/',
  hackathon: '#/hackathon',
  agenda: '#/agenda',
  exhibition: '#/exhibition',
  gallery: '#/gallery',
  participate: '#/participate',
};

export function parseRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  switch (cleaned) {
    case 'hackathon':
      return 'hackathon';
    case 'agenda':
      return 'agenda';
    case 'exhibition':
      return 'exhibition';
    case 'gallery':
      return 'gallery';
    case 'participate':
    case 'location':
      return 'participate';
    default:
      return 'home';
  }
}

export const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'exhibition', label: 'Exhibition' },
  { route: 'hackathon', label: 'Hackathon' },
  { route: 'agenda', label: 'Agenda' },
  { route: 'gallery', label: 'Gallery' },
  { route: 'participate', label: 'Participate' },
];
