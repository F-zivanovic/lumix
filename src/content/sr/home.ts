import type { PageContent } from '../types';
import { INSTAGRAM_URL } from '../en/site';

export const home: PageContent = {
  slug: '/',
  meta: {
    title: 'Lumix Book — sistem za zakazivanje za vaš biznis',
    description:
      'Elegantan način da zakazujete sastanke i termine, 24/7. Ugradite naš pametni widget za zakazivanje i omogućite klijentima da zakažu online.',
  },
  sections: [
    {
      type: 'hero',
      id: 'hero',
      title: 'Sistem za zakazivanje, za vaš biznis',
      description:
        'Elegantan način da zakazujete sastanke i termine, 24/7. Ugradite naš pametni widget za zakazivanje i omogućite klijentima da izaberu pravu uslugu, kod pravog stručnjaka, u pravo vreme - olakšajte svojim klijentima.',
      ctas: [
        { label: 'Isprobajte besplatno mesec dana', href: INSTAGRAM_URL, variant: 'primary' },
        { label: 'Zatražite demo', href: INSTAGRAM_URL, variant: 'outline' },
      ],
      image: {
        src: '/images/hero-laptop.webp',
        alt: 'Laptop sa sajtom salona lepote i otvorenim Lumix Book widgetom za zakazivanje',
        width: 2000,
        height: 1333,
      },
    },
    {
      type: 'steps',
      id: 'how-it-works',
      eyebrow: 'Kako funkcioniše',
      title: 'Pojednostavite zakazivanje. Unapredite svoj brend.',
      items: [
        {
          icon: 'tools',
          title: 'Podesite sve po svojoj meri',
          description:
            'Dodajte lokacije, zaposlene i usluge, i prilagodite dostupnost načinu na koji vaš tim radi.',
        },
        {
          icon: 'link',
          title: 'Dodajte widget ili podelite link',
          description:
            'Ugradite kratak kod na svoj sajt i odmah omogućite klijentima online zakazivanje.',
        },
        {
          icon: 'calendar',
          title: 'Primajte rezervacije\ni upravljajte klijentima',
          description:
            'Klijenti biraju lokaciju, stručnjaka, uslugu, datum i vreme, unose svoje podatke, a vaš raspored se automatski ažurira.',
        },
      ],
    },
    {
      type: 'audience',
      id: 'who-its-for',
      eyebrow: 'Za koga je',
      title: 'Napravljeno za biznise koji rade po terminima',
      description:
        'Ugradite naš widget ili napravite link za zakazivanje i dozvolite klijentima da zakažu pravu uslugu, kod pravog stručnjaka, sa telefona ili računara. Uštedite vreme, smanjite broj propuštenih termina i držite tim i klijente organizovanim.',
      bullets: [
        'Svaki biznis kome treba zakazivanje',
        'Klinike, saloni, restorani, teretane, treneri i drugi',
        'Organizacije sa više lokacija i zaposlenih',
        'Prilagodljivo vašem brendu i potrebama',
      ],
      ctas: [
        { label: 'Probajte besplatno', href: INSTAGRAM_URL, variant: 'primary', icon: 'arrow-filled' },
        { label: 'Zatražite demo', href: INSTAGRAM_URL, variant: 'outline' },
      ],
      image: {
        src: '/images/booking-calendar.webp',
        alt: 'Lumix Book widget za zakazivanje — izbor datuma i vremena',
        width: 2000,
        height: 1198,
      },
    },
    {
      type: 'showcase',
      id: 'product',
      eyebrow: 'Povežite ga svuda',
      title: 'Neka klijenti zakazuju vaše usluge gde god da su',
      description:
        'Zakazivanje treba da bude prirodan deo vašeg biznisa - a ne korišćenje platformi trećih strana koje nisu prilagođene vašem poslovanju. Naš widget se neprimetno uklapa u vaše postojeće stranice, a za ostale platforme koristite link za zakazivanje. Jednostavan za podešavanje, fleksibilan za timove koji rastu i spreman za više lokacija i zaposlenih.',
      widget: {
        title: 'Zakaži termin',
        steps: ['Lokacija', 'Usluga', 'Zaposleni', 'Kalendar', 'Podaci', 'Plaćanje'],
        stepTitle: 'Izaberite uslugu',
        stepSubtitle: 'Izaberite uslugu koju želite',
        searchPlaceholder: 'Pretraži usluge',
        categories: [
          { id: 's1', label: 'Usluga 1', services: 3 },
          { id: 's2', label: 'Usluga 2', services: 2 },
          { id: 's3', label: 'Usluga 3', services: 4 },
        ],
        detailsTitle: 'Detalji termina',
        detailsRows: ['Lokacija', 'Usluga', 'Zaposleni', 'Datum i vreme', 'Podaci', 'Plaćanje'],
        back: 'Nazad',
        next: 'Izaberi',
      },
    },
    {
      type: 'closingCta',
      id: 'get-started',
      title: 'Spremni da pojednostavite zakazivanje?',
      description: 'Podesite widget za zakazivanje za nekoliko minuta i počnite da primate termine direktno na svom sajtu.',
      ctas: [
        { label: 'Probajte besplatno', href: INSTAGRAM_URL, variant: 'primary', icon: 'chevron-right' },
        { label: 'Zatražite demo', href: INSTAGRAM_URL, variant: 'outline' },
      ],
    },
  ],
};
