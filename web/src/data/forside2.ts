/**
 * Innhold for forside-versjon 2 (`/forside-2`).
 *
 * Designet er et mer «enterprise»-rettet uttrykk: stort bannerbilde øverst,
 * deretter prosjekter og kunder. Tekst som allerede er godkjent på
 * `/ny-forside` gjenbrukes fra `frontpage.ts`, slik at vi har én kilde til
 * sannhet for budskapet. Alt som er spesifikt for denne versjonen ligger her.
 *
 * ⚠️ TALL MERKET MED «verifiser» MÅ KVALITETSSIKRES FØR PUBLISERING.
 */

import caseAllerImage from '@/assets/forside2/case-aller.jpg';
import caseFelleskjopetImage from '@/assets/forside2/case-felleskjopet.jpg';
import caseFlyrImage from '@/assets/forside2/case-flyr.jpg';
import caseNavImage from '@/assets/forside2/case-nav.jpg';
import kontaktImage from '@/assets/forside2/kontakt.jpg';
import kunderImage from '@/assets/forside2/kunder.jpg';
import metodeImage from '@/assets/forside2/metode.jpg';
import serviceAiImage from '@/assets/forside2/service-ai.jpg';
import serviceDataImage from '@/assets/forside2/service-data.jpg';
import serviceUtviklingImage from '@/assets/forside2/service-utvikling.jpg';
import teamImage from '@/assets/forside2/team-kodio.jpg';
import { cases, contact, engagement, services, why, type Cta } from '@/data/frontpage';

export type { Cta };
export { contact, why };

/** Bilder er bevisst holdt utenfor tekstinnholdet, så copy kan flyttes til Sanity senere. */
export const images = {
  team: teamImage,
  kunder: kunderImage,
  metode: metodeImage,
  kontakt: kontaktImage,
};

export const hero = {
  eyebrow: 'Data engineering · AI · Systemutvikling',
  heading: 'Teknologien som driver Norge videre',
  lead: 'Kodio er seniorkonsulenter som går inn i teamene deres, tar ansvar for leveransen og setter dataplattformer og AI i produksjon — der verdien faktisk oppstår.',
  image: teamImage,
  imageAlt:
    'To Kodio-konsulenter i samtale rundt en laptop i lokalene til en kunde i Oslo sentrum.',
  primaryCta: {
    label: 'Snakk med oss',
    href: 'mailto:hei@kodio.no?subject=Foresp%C3%B8rsel%20om%20konsulentbistand',
    external: true,
  } satisfies Cta,
  secondaryCta: {
    label: 'Se prosjektene våre',
    href: '#prosjekter',
  } satisfies Cta,
  scrollCue: 'Bla for å se hva vi har levert',
};

/** Nøkkeltall i båndet rett under banneret. */
export const impact = {
  // verifiser: antall hentet fra employee-dokumentene i Sanity (sep. 2025)
  items: [
    { value: '21', label: 'seniorkonsulenter', detail: 'Fast ansatte — ingen underleverandører' },
    // verifiser
    { value: '12 år', label: 'snitt erfaring', detail: 'Per konsulent, ikke per team' },
    // verifiser: antall logoer i kundelisten
    { value: '16+', label: 'virksomheter', detail: 'I finans, handel, media og offentlig sektor' },
    // verifiser
    { value: '2 uker', label: 'til oppstart', detail: 'Fra signert avtale til folk i arbeid' },
  ],
};

export const clientIntro = {
  eyebrow: 'Kunder',
  heading: 'Virksomheter som stoler på oss',
};

/** Bilde per tjenesteområde, koblet på `id` fra `services.items`. */
export const serviceImages: Record<string, ImageMetadata> = {
  'data-engineering': serviceDataImage,
  ai: serviceAiImage,
  utvikling: serviceUtviklingImage,
};

export const servicesSection = {
  eyebrow: services.eyebrow,
  heading: 'Tre fagområder, ett leveranseansvar',
  intro: services.intro,
  items: services.items,
  images: serviceImages,
};

/** Bilde per kundecase, koblet på `href` fra `cases.items`. */
export const caseImages: Record<string, ImageMetadata> = {
  '/felleskjopet-gjenforenes-i-skyen': caseFelleskjopetImage,
  '/forbrukerdata-gjort-sexy': caseAllerImage,
  '/nav-teamcoaching': caseNavImage,
  '/flyr': caseFlyrImage,
};

export const projects = {
  eyebrow: cases.eyebrow,
  heading: 'Prosjekter vi har levert',
  intro: cases.intro,
  items: cases.items,
  images: caseImages,
  cta: {
    label: 'Be om referanser',
    href: 'mailto:hei@kodio.no?subject=Foresp%C3%B8rsel%20om%20referanser',
    external: true,
  } satisfies Cta,
};

export const clients = {
  eyebrow: clientIntro.eyebrow,
  heading: 'Vi leverer til noen av Norges mest datatunge virksomheter',
  intro:
    'Vi har levert til finans, handel, media, samferdsel og offentlig sektor. Sikkerhetsregimer, GDPR og offentlige anskaffelser er kjent terreng for oss.',
  image: kunderImage,
  imageAlt: 'Lyst, moderne kontorlandskap med glassvegger.',
  sectors: [
    'Handel & industri',
    'Media & publisering',
    'Bank & finans',
    'Offentlig sektor',
    'Samferdsel',
    'Forsvar & sikkerhet',
  ],
};

export const approach = {
  eyebrow: engagement.eyebrow,
  heading: engagement.heading,
  intro: engagement.intro,
  items: engagement.items,
  image: metodeImage,
  imageAlt: 'Moderne kontorbygg i glass sett nedenfra mot blå himmel.',
};

export const whySection = {
  eyebrow: why.eyebrow,
  heading: why.heading,
  items: why.items,
};

export const contactBand = {
  eyebrow: contact.eyebrow,
  heading: 'La oss ta en prat om hva dere står i',
  lead: contact.lead,
  points: contact.points,
  primaryCta: contact.primaryCta,
  secondaryCta: contact.secondaryCta,
  person: contact.person,
  general: contact.general,
  image: kontaktImage,
  imageAlt: 'To kolleger gir hverandre en high five over et møtebord.',
};
