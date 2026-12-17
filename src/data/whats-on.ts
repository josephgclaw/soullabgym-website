// "What's on" strip on the home page — edit this list when dates change.
// Items past their `until` date (YYYY-MM-DD) drop off automatically at the next build.

export interface WhatsOn {
  label: string;   // small tag, e.g. "Fight night"
  title: string;   // e.g. "Battle at the Lab 5"
  when: string;    // human-readable date line
  blurb?: string;
  href: string;
  cta?: string;
  until: string;   // last day to show, YYYY-MM-DD
}

export const WHATS_ON: WhatsOn[] = [
  {
    label: 'Fight night',
    title: 'Battle at the Lab 6',
    when: 'Saturday 6 February',
    blurb: 'Muay Thai fight night, open to all gyms. D-class exhibition, C-class amateur bouts and junior bouts. First fight 3pm.',
    href: '/fight',
    cta: 'Register or get tickets',
    until: '2027-02-06',
  },
];

export function currentWhatsOn(today = new Date()): WhatsOn[] {
  const t = today.toISOString().slice(0, 10);
  return WHATS_ON.filter((i) => i.until >= t);
}
