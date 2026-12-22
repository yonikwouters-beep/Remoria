/**
 * Teksten voor de startperiode-pagina (/pilootpartners, ook /fr/ en /en/; niet gelinkt).
 * Het adres blijft zo, want de mails en de flyer verwijzen ernaar. In de teksten heet dit
 * overal 'startperiode' (fr: période de démarrage, en: start period).
 * Apart van de grote taalbestanden, zodat deze pagina los te wijzigen is.
 *
 * Toon nooit inkoopprijzen of marges op deze pagina: ze is openbaar bereikbaar.
 * Frans in "vous".
 */
import type { Locale } from './ui';

type Card = { title: string; text: string };

export interface PilotCopy {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    body: string;
    ctaSignup: string;
    ctaMeet: string;
    checks: string[];
  };
  offer: {
    eyebrow: string;
    title: string;
    intro: string;
    /** Grote uitgelichte kaart: cijfer + woord ("3" + "maanden kosteloos"). */
    bigNumber: string;
    bigLabel: string;
    cards: Card[];
    /** Wat een familie normaal betaalt, met link naar /prijzen. */
    priceNote: string;
    priceLink: string;
    askTitle: string;
    askText: string;
  };
  value: {
    eyebrow: string;
    title: string;
    chip: string;
    stations: (Card & { kicker: string })[];
  };
  steps: { eyebrow: string; title: string; items: Card[] };
  signup: {
    eyebrow: string;
    title: string;
    intro: string;
    meetTitle: string;
    meetText: string;
    meetCta: string;
    meetNote: string;
    mailBefore: string;
    formTitle: string;
    formSub: string;
    formSubmit: string;
  };
  faq: { title: string; after: { question: string; answer: string } };
  closing: { line: string; link: string };
}

/** Regel die vóór het bericht in HQ en in de aanmeldmail komt (altijd in het Nederlands). */
export const pilotSignupSource = 'Aanmelding via de startperiode-pagina (3 maanden kosteloos voor het kantoor).';

export const pilot: Record<Locale, PilotCopy> = {
  nl: {
    meta: {
      title: 'Startperiode voor uitvaartondernemingen | Remoria',
      description:
        'Probeer Remoria drie maanden uit met je families. Kosteloos voor je kantoor, met persoonlijke begeleiding en zonder verplichtingen.',
    },
    hero: {
      eyebrow: 'Startperiode voor nieuwe partners',
      titleBefore: 'Word een van onze eerste',
      titleAccent: 'partners',
      titleAfter: '.',
      body: 'We zoeken een beperkt aantal uitvaartondernemingen die Remoria als eerste aan hun families aanbieden. Drie maanden kosteloos voor je kantoor, met persoonlijke begeleiding vanaf de eerste dag.',
      ctaSignup: 'Meld je aan',
      ctaMeet: 'Plan een kennismaking',
      checks: ['Drie maanden kosteloos voor je kantoor', 'Persoonlijke begeleiding', 'Geen verplichtingen'],
    },
    offer: {
      eyebrow: 'De startperiode',
      title: 'Wat je krijgt in de startperiode',
      bigNumber: '3',
      bigLabel: 'maanden kosteloos voor je kantoor',
      intro: 'Een gedenkplek is het sterkst als elke familie ze krijgt. Daarom betaal je tijdens de startperiode niets voor het plan Samen verzamelen, zodat je rustig kan zien hoe je families de gedenkplek gebruiken.',
      cards: [
        {
          title: 'Drie maanden kosteloos voor je kantoor',
          text: 'Voor elke gedenkplek met Samen verzamelen (4 maanden) betaal je ons niets, tot 30 gedenkplekken. Langere plannen gelden aan het gewone partnertarief.',
        },
        {
          title: 'Persoonlijke begeleiding',
          text: 'We zetten je portaal samen klaar, tonen je team hoe het werkt en volgen je eerste families mee op.',
        },
        {
          title: 'Mee vormgeven',
          text: 'Jouw ervaring bepaalt mee hoe Remoria verder groeit. Deel je vragen en ideeën met ons, zodat we het platform nog beter kunnen maken.',
        },
        {
          title: 'Geen verplichtingen',
          text: 'Het partnerportaal kost niets en heeft geen abonnement. Na de startperiode beslis je zelf of je verdergaat.',
        },
      ],
      priceNote: 'Families betalen voor dit plan op onze website normaal €85, eenmalig. Wat jij hen vraagt, kies je zelf.',
      priceLink: 'Bekijk de prijzen',
      askTitle: 'Wat we in ruil vragen',
      askText: 'Eerlijke feedback, op drie momenten: een telefoontje na je eerste gedenkplekken, een paar vragen halfweg (per mail of telefoon, wat jij verkiest) en aan het einde een gesprek, bij jou of online.',
    },
    value: {
      eyebrow: 'Wat een gedenkplek je brengt',
      title: 'Eén plek die de familie begeleidt, van afscheid tot herinnering',
      chip: 'Geen extra werk: een gedenkplek staat in een paar minuten klaar, de familie doet de rest.',
      stations: [
        {
          kicker: 'Voor de uitvaart',
          title: "Alle foto's op één plek",
          text: "De familie verzamelt foto's met de hele kring en kiest zelf welke naar jou gaan. Die download je in volgorde en in volle kwaliteit, voor de diavoorstelling en de rouwkaart. De rest blijft van hen.",
        },
        {
          kicker: 'Tijdens de afscheidsdienst',
          title: 'Scan en deel je herinnering',
          text: 'Affiches en tafelkaartjes met een QR-code en het logo van je onderneming. Gasten scannen en delen meteen hun herinnering.',
        },
        {
          kicker: 'Na de uitvaart',
          title: 'Een blijvende band',
          text: 'De familie houdt een serene plek om samen te herinneren. Via je portaal blijf je eenvoudig in contact met hen.',
        },
      ],
    },
    steps: {
      eyebrow: 'Zo verloopt de startperiode',
      title: 'In drie stappen van start',
      items: [
        {
          title: 'Kennismaken',
          text: 'In een kort gesprek, bij jou of online, tonen we hoe een gedenkplek werkt en beantwoorden we je vragen.',
        },
        {
          title: 'Je portaal staat klaar',
          text: 'We maken je partnerportaal persoonlijk aan en lopen het samen met jou en je team door.',
        },
        {
          title: 'Start met je volgende families',
          text: 'Je biedt elke familie een gedenkplek aan. Wij volgen de eerste families mee op en bekijken samen wat werkt.',
        },
      ],
    },
    signup: {
      eyebrow: 'Doe mee',
      title: 'Meld je aan voor de startperiode',
      intro: 'Laat weten wie je bent en we nemen binnen twee werkdagen contact op. Liever eerst praten? Plan meteen een moment in.',
      meetTitle: 'Liever eerst kennismaken?',
      meetText: 'Kies een moment dat jou past. We tonen Remoria zoals een familie het ziet en zoals jij het beheert.',
      meetCta: 'Plan een kennismaking',
      meetNote: 'De agenda wordt geladen via Cal.com.',
      mailBefore: 'Of mail ons op',
      formTitle: 'Hoe bereiken we je?',
      formSub: 'De rest van je gegevens bekijken we samen.',
      formSubmit: 'Aanmelden voor de startperiode',
    },
    faq: {
      title: 'Vragen die we vaak krijgen',
      after: {
        question: 'Wat gebeurt er na de startperiode?',
        answer: 'Dan beslis je zelf. Ga je verder, dan betaal je voor nieuwe gedenkplekken het gewone partnertarief. Stop je, dan is dat ook goed. De gedenkplekken die je al aanmaakte, lopen gewoon door tot hun einddatum en we rekenen daar achteraf niets voor aan.',
      },
    },
    closing: {
      line: 'Mooie herinneringen verdienen een plek.',
      link: 'Meer over Remoria voor de uitvaartsector',
    },
  },

  en: {
    meta: {
      title: 'Start period for funeral homes | Remoria',
      description:
        'Try Remoria with your families for three months. At no cost to your funeral home, with personal guidance and no obligations.',
    },
    hero: {
      eyebrow: 'Start period for new partners',
      titleBefore: 'Become one of our first',
      titleAccent: 'partners',
      titleAfter: '.',
      body: 'We are looking for a small number of funeral homes to be the first to offer Remoria to their families. Three months at no cost to your funeral home, with personal guidance from day one.',
      ctaSignup: 'Sign up',
      ctaMeet: 'Book an introduction',
      checks: ['Three months at no cost to your funeral home', 'Personal guidance', 'No obligations'],
    },
    offer: {
      eyebrow: 'The start period',
      title: 'What you get in the start period',
      bigNumber: '3',
      bigLabel: 'months at no cost to your funeral home',
      intro: 'A memorial works best when every family receives one. That is why you pay nothing for the Gather together plan during the start period, so you can see at your own pace how your families use their memorial.',
      cards: [
        {
          title: 'Three months at no cost to your funeral home',
          text: 'For every memorial with Gather together (4 months) you pay us nothing, up to 30 memorials. Longer plans are at the standard partner rate.',
        },
        {
          title: 'Personal guidance',
          text: 'We set up your portal together, show your team how it works and follow your first families with you.',
        },
        {
          title: 'Help shape it',
          text: 'Your experience helps shape how Remoria grows. Share your questions and ideas with us, so we can make the platform even better.',
        },
        {
          title: 'No obligations',
          text: 'The partner portal costs nothing and has no subscription. After the start period, you decide whether to continue.',
        },
      ],
      priceNote: 'On our website families normally pay €85 for this plan, once. What you charge them is up to you.',
      priceLink: 'See the prices',
      askTitle: 'What we ask in return',
      askText: 'Honest feedback, at three moments: a phone call after your first memorials, a few questions halfway (by email or phone, as you prefer) and a conversation at the end, at your place or online.',
    },
    value: {
      eyebrow: 'What a memorial brings you',
      title: 'One place that guides the family, from farewell to remembrance',
      chip: 'No extra work: a memorial is ready in a few minutes, the family does the rest.',
      stations: [
        {
          kicker: 'Before the funeral',
          title: 'All photos in one place',
          text: 'The family gathers photos with everyone close to them and decides which ones go to you. You download those in order and in full quality, for the slideshow and the memorial card. The rest stays theirs.',
        },
        {
          kicker: 'During the service',
          title: 'Scan and share a memory',
          text: 'Posters and table cards with a QR code and your company logo. Guests scan and share their memory right away.',
        },
        {
          kicker: 'After the funeral',
          title: 'A lasting bond',
          text: 'The family keeps a serene place to remember together. Through your portal you stay in touch with them easily.',
        },
      ],
    },
    steps: {
      eyebrow: 'How the start period works',
      title: 'Up and running in three steps',
      items: [
        {
          title: 'Get acquainted',
          text: 'In a short conversation, at your place or online, we show how a memorial works and answer your questions.',
        },
        {
          title: 'Your portal is ready',
          text: 'We set up your partner portal personally and walk through it with you and your team.',
        },
        {
          title: 'Start with your next families',
          text: 'You offer every family a memorial. We follow the first families with you and look together at what works.',
        },
      ],
    },
    signup: {
      eyebrow: 'Join us',
      title: 'Sign up for the start period',
      intro: 'Tell us who you are and we will contact you within two working days. Prefer to talk first? Book a moment right away.',
      meetTitle: 'Prefer to talk first?',
      meetText: 'Pick a time that suits you. We show Remoria the way a family sees it and the way you manage it.',
      meetCta: 'Book an introduction',
      meetNote: 'The calendar is loaded through Cal.com.',
      mailBefore: 'Or email us at',
      formTitle: 'How can we reach you?',
      formSub: 'We go through the rest of your details together.',
      formSubmit: 'Sign up for the start period',
    },
    faq: {
      title: 'Questions we often get',
      after: {
        question: 'What happens after the start period?',
        answer: 'You decide. If you continue, you pay the standard partner rate for new memorials. If you stop, that is fine too. The memorials you already created simply run until their end date, and we do not charge you for them afterwards.',
      },
    },
    closing: {
      line: 'Beautiful memories deserve a place.',
      link: 'More about Remoria for funeral directors',
    },
  },

  fr: {
    meta: {
      title: 'Période de démarrage pour les entreprises funéraires | Remoria',
      description:
        'Essayez Remoria avec vos familles pendant trois mois. Sans frais pour votre entreprise, avec un accompagnement personnel et sans engagement.',
    },
    hero: {
      eyebrow: 'Période de démarrage pour nouveaux partenaires',
      titleBefore: 'Devenez l’un de nos premiers',
      titleAccent: 'partenaires',
      titleAfter: '.',
      body: 'Nous recherchons un nombre limité d’entreprises funéraires qui proposeront Remoria en premier à leurs familles. Trois mois sans frais pour votre entreprise, avec un accompagnement personnel dès le premier jour.',
      ctaSignup: 'Inscrivez-vous',
      ctaMeet: 'Planifiez un premier échange',
      checks: ['Trois mois sans frais pour votre entreprise', 'Accompagnement personnel', 'Sans engagement'],
    },
    offer: {
      eyebrow: 'La période de démarrage',
      title: 'Ce que vous recevez pendant la période de démarrage',
      bigNumber: '3',
      bigLabel: 'mois sans frais pour votre entreprise',
      intro: 'Un espace du souvenir prend tout son sens quand chaque famille en reçoit un. C’est pourquoi vous ne payez rien pour le plan Recueillir ensemble pendant la période de démarrage : vous voyez sereinement comment vos familles l’utilisent.',
      cards: [
        {
          title: 'Trois mois sans frais pour votre entreprise',
          text: 'Pour chaque espace du souvenir Recueillir ensemble (4 mois), vous ne nous payez rien, jusqu’à 30 espaces du souvenir. Les plans plus longs sont au tarif partenaire habituel.',
        },
        {
          title: 'Accompagnement personnel',
          text: 'Nous préparons votre portail ensemble, montrons son fonctionnement à votre équipe et suivons vos premières familles avec vous.',
        },
        {
          title: 'Participez à son évolution',
          text: 'Votre expérience oriente l’évolution de Remoria. Partagez vos questions et vos idées avec nous, pour que nous puissions encore améliorer la plateforme.',
        },
        {
          title: 'Sans engagement',
          text: 'Le portail partenaire ne coûte rien et est sans abonnement. Après la période de démarrage, vous décidez vous-même de continuer ou non.',
        },
      ],
      priceNote: 'Sur notre site, les familles paient normalement 85 € pour ce plan, une seule fois. Ce que vous leur demandez, vous le choisissez.',
      priceLink: 'Voir les prix',
      askTitle: 'Ce que nous demandons en retour',
      askText: 'Un retour honnête, à trois moments : un appel après vos premiers espaces du souvenir, quelques questions à mi-parcours (par e-mail ou par téléphone, comme vous préférez) et un échange à la fin, chez vous ou en ligne.',
    },
    value: {
      eyebrow: 'Ce qu’un espace du souvenir vous apporte',
      title: 'Un lieu qui accompagne la famille, de l’adieu au souvenir',
      chip: 'Aucun travail en plus : un espace du souvenir est prêt en quelques minutes, la famille fait le reste.',
      stations: [
        {
          kicker: 'Avant les funérailles',
          title: 'Toutes les photos au même endroit',
          text: 'La famille rassemble les photos avec tous ses proches et choisit elle-même celles qui vous reviennent. Vous les téléchargez dans l’ordre et en pleine qualité, pour le diaporama et le faire-part. Le reste lui appartient.',
        },
        {
          kicker: 'Pendant la cérémonie',
          title: 'Scannez et partagez un souvenir',
          text: 'Des affiches et des cartes de table avec un QR code et le logo de votre entreprise. Les invités scannent et partagent aussitôt leur souvenir.',
        },
        {
          kicker: 'Après les funérailles',
          title: 'Un lien durable',
          text: 'La famille garde un lieu serein pour se souvenir ensemble. Via votre portail, vous restez facilement en contact avec elle.',
        },
      ],
    },
    steps: {
      eyebrow: 'Déroulement de la période de démarrage',
      title: 'Démarrer en trois étapes',
      items: [
        {
          title: 'Faire connaissance',
          text: 'Lors d’un court échange, chez vous ou en ligne, nous vous montrons comment fonctionne un espace du souvenir et répondons à vos questions.',
        },
        {
          title: 'Votre portail est prêt',
          text: 'Nous créons personnellement votre portail partenaire et le parcourons avec vous et votre équipe.',
        },
        {
          title: 'Commencez avec vos prochaines familles',
          text: 'Vous proposez un espace du souvenir à chaque famille. Nous suivons les premières familles avec vous et regardons ensemble ce qui fonctionne.',
        },
      ],
    },
    signup: {
      eyebrow: 'Rejoignez-nous',
      title: 'Inscrivez-vous à la période de démarrage',
      intro: 'Dites-nous qui vous êtes et nous vous contacterons dans les deux jours ouvrables. Vous préférez d’abord en parler ? Planifiez directement un moment.',
      meetTitle: 'Vous préférez d’abord en parler ?',
      meetText: 'Choisissez le moment qui vous convient. Nous vous montrons Remoria tel qu’une famille le voit et tel que vous le gérez.',
      meetCta: 'Planifiez un premier échange',
      meetNote: 'L’agenda est chargé via Cal.com.',
      mailBefore: 'Ou écrivez-nous à',
      formTitle: 'Comment vous joindre ?',
      formSub: 'Nous voyons le reste de vos données ensemble.',
      formSubmit: 'S’inscrire à la période de démarrage',
    },
    faq: {
      title: 'Les questions qu’on nous pose souvent',
      after: {
        question: 'Que se passe-t-il après la période de démarrage ?',
        answer: 'Vous décidez. Si vous continuez, vous payez le tarif partenaire habituel pour les nouveaux espaces du souvenir. Si vous arrêtez, c’est bien aussi. Les espaces déjà créés restent en ligne jusqu’à leur date de fin, et nous ne vous facturons rien après coup.',
      },
    },
    closing: {
      line: 'Les beaux souvenirs méritent une place.',
      link: 'En savoir plus sur Remoria pour le secteur funéraire',
    },
  },
};
