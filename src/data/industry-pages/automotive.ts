import type { IndustryPageContent } from './types';

type Proof = NonNullable<IndustryPageContent['proof']>;
type PastClients = NonNullable<IndustryPageContent['pastClients']>;

/**
 * Shared by the automotive pages (car detailing, ceramic coating, PPF, window tint).
 * The numbers are the approved Bible claims and count detailing work only: keep "detailing" in both labels.
 */
const NUMBERS = {
  jobsBooked: 1000,
  jobsLabel: 'detailing jobs booked',
  companies: 5,
  companiesLabel: 'detailing companies through the accelerator',
};

export const DETAILING_PROOF: Proof = { heading: 'Built for detailers. Proven by detailers.', ...NUMBERS };
export const AUTOMOTIVE_PROOF: Proof = { heading: 'Built for automotive businesses. Proven in automotive.', ...NUMBERS };

export const AUTOMOTIVE_CLIENTS: PastClients = {
  heading: 'Who we’ve worked with.',
  companies: [
    {
      name: 'Shine Squad',
      photo: {
        src: '/images/clients/shine-squad/shine-squad-technician-foam-washing-black-jeep.webp',
        width: 768,
        height: 1024,
        alt: 'Shine Squad technician foam-washing a black Jeep Wrangler in a customer driveway',
      },
      logo: { src: '/images/clients/shine-squad/shine-squad-logo-trimmed.webp', width: 280, height: 206 },
    },
    {
      name: 'Spotless Detailing',
      photo: {
        src: '/images/clients/spotless-detailing/spotless-detailing-technician-polishing-ferrari-hood-driveway.webp',
        width: 1000,
        height: 1250,
        alt: 'Spotless Detailing technician wiping down the hood of a grey Ferrari in a customer driveway',
      },
      logo: { src: '/images/clients/spotless-detailing/spotless-detailing-logo.webp', width: 600, height: 436 },
    },
    {
      name: 'Reset Auto Detailing',
      photo: {
        src: '/images/clients/reset-auto-detailing/reset-auto-detailing-black-bmw-x3-mirror-finish.webp',
        width: 796,
        height: 957,
        alt: 'Black BMW X3 with a mirror-finish paint correction by Reset Auto Detailing',
      },
      logo: { src: '/images/clients/reset-auto-detailing/reset-auto-detailing-logo-trimmed.webp', width: 289, height: 265 },
    },
    {
      name: 'Velocity Car Detailing',
      photo: {
        src: '/images/clients/velocity-detailing/velocity-detailing-white-corvette-c8-freshly-detailed-driveway.webp',
        width: 600,
        height: 800,
        alt: 'Freshly detailed white Corvette C8 in a residential driveway after a Velocity Car Detailing mobile detail',
      },
      logo: { src: '/images/clients/velocity-detailing/velocity-detailing-logo-trimmed.webp', width: 539, height: 96 },
    },
  ],
};
