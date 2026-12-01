/**
 * Dock upgrades and add-ons shown on /upgrades/.
 * Towns provided by Dyno 2026-12-01. Nothing is shown under the photos on the page: title,
 * description and town live in the alt text and ImageGallery schema. Descriptions state only
 * what is visible in each photo.
 */
import fishStation from '../assets/photos/fish-cleaning-station-sink.webp';
import kayakLanding from '../assets/photos/covered-pier-swing-kayak-landing.webp';
import floatingCable from '../assets/photos/floating-dock-cable-railing.webp';
import fridgeCabinet from '../assets/photos/dock-cabinet-mini-fridge.webp';
import benchSeating from '../assets/photos/built-in-dock-bench-seating.webp';
import rodCabinet from '../assets/photos/custom-dock-cabinet-rod-holders.webp';
import pierBench from '../assets/photos/pier-bench-railing-inlet-view.webp';
import barRail from '../assets/photos/covered-pier-composite-decking-canal-view.webp';

export interface Upgrade {
  src: ImageMetadata;
  title: string;
  description: string;
  alt: string;
  town?: string;
}

const withTown = (alt: string, town?: string) => (town ? `${alt} in ${town}, NC` : alt);

const items: (Omit<Upgrade, 'alt'> & { altBase: string })[] = [
  {
    src: fishStation, town: 'Surf City', title: 'Fish cleaning station',
    description: 'A built-in cleaning table with a stainless sink and faucet, set on the dock so the mess stays over the water.',
    altBase: 'Fish cleaning station with a white cutting surface, stainless sink and faucet on a dock over the water',
  },
  {
    src: kayakLanding, town: 'Topsail Beach', title: 'Covered platform with kayak landing',
    description: 'A roofed platform with a porch swing, plus a lower landing beside it for launching a kayak.',
    altBase: 'Long pier to a covered platform with a porch swing and a lower kayak landing beside it',
  },
  {
    src: floatingCable, town: 'North Topsail Beach', title: 'Floating dock and cable railing',
    description: 'A floating dock that stays level with the boat at any tide, reached from a fixed pier with a cable railing.',
    altBase: 'Floating dock with a center console boat tied alongside, seen over a fixed pier with a stainless cable railing',
  },
  {
    src: fridgeCabinet, town: 'Hampstead', title: 'Dock cabinet with mini fridge',
    description: 'A built-in cabinet with a mini fridge and storage doors, so drinks and gear stay on the dock.',
    altBase: 'Built-in dock cabinet with a glass-door mini fridge and storage doors on a covered pier',
  },
  {
    src: rodCabinet, town: 'Hampstead', title: 'Storage cabinet with rod holders',
    description: 'A storage cabinet with built-in fishing rod holders on the side.',
    altBase: 'Custom pressure treated storage cabinet with built-in fishing rod holders on a dock overlooking marsh',
  },
  {
    src: benchSeating, town: 'North Topsail Beach', title: 'Built-in bench seating',
    description: 'Benches built into the platform railing, wrapping the corner so a group can sit together.',
    altBase: 'Built-in wooden bench seating wrapping the corner of a covered dock platform over the water',
  },
  {
    src: pierBench, town: 'Surf City', title: 'Bench with corner table',
    description: 'A railing bench with a corner table and cup holder.',
    altBase: 'Pressure treated built-in bench with a corner table and cup holder on a pier railing overlooking an inlet',
  },
  {
    src: barRail, town: 'Hampstead', title: 'Bar-height rail',
    description: 'A wide rail at bar height under a covered pier, with composite decking.',
    altBase: 'Shaded pier deck with gray composite decking and a wide bar-height rail overlooking a canal',
  },
];

export const upgrades: Upgrade[] = items.map(({ altBase, ...u }) => ({ ...u, alt: withTown(altBase, u.town) }));
