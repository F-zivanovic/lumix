import type { PricingPageContent } from '../types';
import { INSTAGRAM_URL } from '../en/site';
import { pricing as en } from '../en/pricing';

// Prevodi redova tabele poređenja (ključ = engleski naziv)
const rowLabels: Record<string, string> = {
  '24/7 online booking': 'Online zakazivanje 24/7',
  'Unlimited bookings': 'Neograničen broj rezervacija',
  'Appointment calendar': 'Kalendar termina',
  'Client database': 'Baza klijenata',
  'Booking widget': 'Widget za zakazivanje',
  'Number of employees': 'Broj zaposlenih',
  'Number of locations': 'Broj lokacija',
  'Individual staff calendars': 'Poseban kalendar za svakog zaposlenog',
  'Basic analytics': 'Osnovna analitika',
  'Advanced reports': 'Napredni izveštaji',
  'Analytics by location': 'Analitika po lokacijama',
  'Loyalty program': 'Program lojalnosti',
  'Gift cards': 'Poklon vaučeri',
  'Professionally designed website': 'Profesionalno dizajniran sajt',
  'Domain and hosting': 'Domen i hosting',
  'Online booking integration': 'Integrisano online zakazivanje',
  'Mobile optimization': 'Prilagođen mobilnim telefonima',
  'SMS reminders': 'SMS podsetnici',
  'WhatsApp reminders': 'WhatsApp podsetnici',
};
const valueLabels: Record<string, string> = {
  'Up to 5': 'Do 5',
  'Up to 15': 'Do 15',
  'Up to 3': 'Do 3',
  'Paid add-on': 'Dodatno se plaća',
};

/** Cene i ID-jevi paketa su isti kao u engleskoj verziji; menja se samo tekst. */
const price = (id: string) => {
  const p = en.plans.find((x) => x.id === id)!;
  return { monthlyPrice: p.monthlyPrice, annualPrice: p.annualPrice };
};

export const pricing: PricingPageContent = {
  slug: '/pricing',
  meta: {
    title: 'Cene',
    description:
      'Jednostavne i transparentne cene za salone. Svaki paket uključuje online zakazivanje, profesionalno dizajniran sajt salona, domen i hosting.',
  },
  eyebrow: 'Jednostavne, transparentne cene',
  title: 'Sve što je vašem salonu potrebno.',
  titleAccent: 'Jedna jednostavna cena.',
  description:
    'Upravljajte terminima, zaposlenima i klijentima na jednom mestu. Svaki paket uključuje profesionalno dizajniran sajt salona, bez dodatnih troškova izrade.',
  currency: 'RSD',
  billing: {
    label: 'Period plaćanja',
    monthly: 'Mesečno',
    annual: 'Godišnje',
    annualBadge: '2 meseca BESPLATNO',
    perMonth: '/ mes.',
    billedAnnually: '{amount} godišnje',
    billedMonthly: 'Plaća se mesečno',
    saveAnnual: 'Uštedite {amount} godišnje',
  },
  signupHref: INSTAGRAM_URL,
  plans: [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Za samostalne profesionalce i male salone.',
      ...price('starter'),
      cta: 'Izaberi Starter',
      features: [
        '1 zaposleni',
        '1 lokacija',
        'Neograničen broj rezervacija',
        'Online zakazivanje 24/7',
        'Kalendar i upravljanje terminima',
        'Baza klijenata',
        'Widget za zakazivanje na sajtu',
        'Profesionalno dizajniran sajt od jedne stranice',
        'Domen i hosting uključeni',
        'Osnovna analitika',
      ],
    },
    {
      id: 'growth',
      name: 'Growth',
      description: 'Za salone u rastu kojima treba bolja organizacija.',
      ...price('growth'),
      cta: 'Izaberi Growth',
      highlighted: true,
      badge: 'Najpopularniji',
      features: [
        'Sve iz paketa Starter',
        'Do 5 zaposlenih',
        '1 lokacija',
        'Poseban kalendar za svakog zaposlenog',
        'Napredna analitika i izveštaji',
        'Program lojalnosti',
        'Poklon vaučeri',
        'Profesionalno dizajniran sajt',
        'Domen i hosting uključeni',
      ],
    },
    {
      id: 'business',
      name: 'Business',
      description: 'Za veće salone, klinike i biznise sa više lokacija.',
      ...price('business'),
      cta: 'Izaberi Business',
      features: [
        'Sve iz paketa Growth',
        'Do 15 zaposlenih',
        'Do 3 lokacije',
        'Upravljanje kalendarima više zaposlenih',
        'Analitika po lokacijama',
        'Napredni izveštaji',
        'Program lojalnosti i poklon vaučeri',
        'Profesionalno dizajniran sajt',
        'Domen i hosting uključeni',
      ],
    },
  ],
  sections: {
    website: {
      eyebrow: 'Više od softvera za zakazivanje',
      title: 'Vaš novi sajt?',
      titleAccent: 'Uključen.',
      description:
        'Svaki paket uključuje profesionalno dizajniran sajt prilagođen vašem salonu. Klijenti mogu da pogledaju vaše usluge i zakažu termin direktno na vašem sajtu.',
      features: [
        { icon: 'palette', title: 'Dizajniran za vaš salon', text: 'Sajt koji odražava vaš brend.' },
        { icon: 'calendar-clock', title: 'Online zakazivanje 24/7', text: 'Klijenti mogu da zakažu termin u bilo koje doba.' },
        {
          icon: 'badge-check',
          title: 'Bez dodatnih troškova izrade sajta',
          text: 'Izrada sajta je uključena u pretplatu, uz minimalnu obavezu od 12 meseci.',
        },
      ],
      note: 'Obim sajta zavisi od izabranog paketa. Dodatne izmene i funkcije mogu se naplatiti posebno.',
    },
    compare: {
      title: 'Uporedite pakete i izaberite pravi.',
      description: 'Sve funkcije na jednom mestu, da lakše izaberete paket koji odgovara vašem biznisu.',
      featuresLabel: 'Funkcije',
      included: 'Uključeno',
      notIncluded: 'Nije uključeno',
      groups: en.sections.compare.groups.map((g, gi) => ({
        title: ['Osnovne funkcije', 'Zaposleni i lokacije', 'Analitika i lojalnost', 'Sajt', 'Komunikacija'][gi],
        rows: g.rows.map((r) => ({
          label: rowLabels[r.label] ?? r.label,
          values: r.values.map((v) => (typeof v === 'string' ? valueLabels[v] ?? v : v)),
        })),
      })),
    },
    messages: {
      title: 'Plaćate samo poruke koje pošaljete.',
      description:
        'SMS i WhatsApp podsetnici su dostupni uz svaki paket i naplaćuju se posebno, prema potrošnji. Izaberite koliko kredita želite da kupite.',
      note: 'Opcioni dodatak, nije uključen u pretplatu. Dostupnost i cene poruka mogu se razlikovati u zavisnosti od kanala komunikacije.',
      unit: 'poruka',
      currency: '€',
      popularLabel: 'Popularno',
      packs: en.sections.messages.packs,
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Često postavljana pitanja',
      // Odgovori nisu bili u dizajnu — tekst treba da potvrdi vlasnik proizvoda.
      items: [
        {
          question: 'Da li je izrada sajta zaista uključena?',
          answer:
            'Da. Svaki paket uključuje profesionalno dizajniran sajt za vaš salon, bez dodatnih troškova izrade. Starter uključuje sajt od jedne stranice, a Growth i Business kompletan sajt salona. Izrada sajta je uključena uz minimalnu obavezu od 12 meseci.',
        },
        {
          question: 'Da li postoji minimalni period ugovora?',
          answer: 'Da. Pošto je izrada sajta uključena u svaki paket, pretplata ima minimalni period od 12 meseci.',
        },
        {
          question: 'Mogu li da promenim paket?',
          answer:
            'Da. Na veći paket možete preći u bilo kom trenutku kako vaš salon raste. Javite nam se i pomoći ćemo vam da pređete bez gubitka rezervacija i podataka o klijentima.',
        },
        {
          question: 'Da li se SMS i WhatsApp poruke plaćaju dodatno?',
          answer:
            'Da. SMS i WhatsApp podsetnici su opcioni dodatak i naplaćuju se posebno, prema potrošnji. Kredite za poruke kupujete u paketima, od 15 € za 50 poruka.',
        },
        {
          question: 'Šta ako imam više zaposlenih?',
          answer:
            'Business paket podržava do 15 zaposlenih i 3 lokacije. Ako je vaš tim veći, javite nam se i pripremićemo paket po meri vašeg biznisa.',
        },
        {
          question: 'Da li su domen i hosting uključeni?',
          answer: 'Da. Domen i hosting su uključeni u svaki paket, tako da nema ništa dodatno da podešavate ili plaćate.',
        },
        {
          question: 'Šta se dešava posle 12 meseci?',
          answer:
            'Posle minimalnog perioda od 12 meseci, pretplata se nastavlja na istom paketu i sa istim periodom plaćanja. Tada možete i da promenite paket.',
        },
      ],
    },
    closing: {
      type: 'closingCta',
      id: 'get-started',
      title: 'Spremni da pojednostavite zakazivanje?',
      description: 'Podesite widget za zakazivanje za nekoliko minuta i počnite da primate termine direktno na svom sajtu.',
      ctas: [
        { label: 'Probajte besplatno', href: INSTAGRAM_URL, variant: 'primary', icon: 'chevron-right' },
        { label: 'Zatražite demo', href: INSTAGRAM_URL, variant: 'outline' },
      ],
    },
  },
};
