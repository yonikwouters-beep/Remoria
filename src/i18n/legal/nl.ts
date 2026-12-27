import type { LegalDoc } from './types';

const companyLine =
  "econik · Wouters Yonik · Neptunusstraat 91 bus 1, 2600 Antwerpen · BTW BE 0774.952.893";

export const privacyNl: LegalDoc = {
  metaTitle: "Privacyverklaring · Remoria",
  metaDescription:
    "Lees hoe Remoria met jouw persoonsgegevens omgaat: welke gegevens we verwerken, waarom, hoe lang en welke rechten je hebt onder de AVG.",
  title: "Privacyverklaring",
  brand: "Remoria",
  updated: "Laatst bijgewerkt op 24 december 2026",
  intro:
    "Remoria is gebouwd voor iets heel persoonlijks: de herinneringen aan wie je dierbaar is. Zorgvuldig omgaan met jouw gegevens is daarom geen bijzaak, maar een fundament. In deze verklaring lees je welke gegevens we verwerken, waarom, hoe lang, en welke rechten je hebt. We hebben ze zo geschreven dat je ze ook zonder juridische achtergrond kunt begrijpen.",
  sections: [
    {
      heading: "1. Wie is verantwoordelijk voor je gegevens?",
      blocks: [
        {
          type: "p",
          text: "De verwerkingsverantwoordelijke is Wouters Yonik, handelend onder de namen “Remoria” en “econik”, gevestigd te Neptunusstraat 91 bus 1, 2600 Antwerpen (België), ondernemingsnummer 0774.952.893. Vragen over privacy stel je via hello@remoria.eu.",
        },
      ],
    },
    {
      heading: "2. Voor wie geldt deze verklaring?",
      blocks: [
        {
          type: "p",
          text: "Deze verklaring geldt voor iedereen van wie wij gegevens verwerken:",
        },
        {
          type: "ul",
          items: [
            "Beheerders en kopers: wie een gedenkplek aanmaakt of aankoopt;",
            "Genodigden: familie en vrienden die worden uitgenodigd om bij te dragen of mee te lezen;",
            "Professionele partners: uitvaartondernemingen en hun medewerkers;",
            "Websitebezoekers: wie remoria.eu bezoekt of het contactformulier of de nieuwsbrief gebruikt.",
          ],
        },
      ],
    },
    {
      heading: "3. Welke gegevens verwerken we?",
      blocks: [
        {
          type: "ul",
          items: [
            "Accountgegevens: naam, e-mailadres, taalvoorkeur, inloggegevens;",
            "Gegevens over de gedenkplek: naam en gegevens van de overledene, foto’s, video’s, audio, verhalen, eerbetonen en berichten die gebruikers plaatsen (“Inhoud”);",
            "Betaal- en factuurgegevens: gekozen plan, betaalstatus en factuurgegevens. Je kaart- of rekeninggegevens worden verwerkt door onze betaalprovider en bereiken onze servers nooit;",
            "Bestelgegevens fotoboek en foto-afdrukken: leveringsadres en bestelinhoud wanneer je een gedrukt fotoboek of foto-afdrukken bestelt;",
            "Partnergegevens: ondernemingsgegevens, contactpersonen en facturatiegegevens van partners;",
            "Communicatie: berichten via het contactformulier, e-mail of de nieuwsbriefinschrijving;",
            "Technische gegevens: beperkte log- en beveiligingsgegevens die nodig zijn om het platform veilig en stabiel te laten werken.",
          ],
        },
      ],
    },
    {
      heading: "4. Waarvoor en op welke grond gebruiken we je gegevens?",
      blocks: [
        {
          type: "p",
          text: "We verwerken gegevens uitsluitend voor de volgende doelen, telkens op een wettelijke grondslag uit de AVG:",
        },
        {
          type: "ul",
          items: [
            "Het leveren van de dienst (gedenkplekken aanmaken, Inhoud tonen aan genodigden, fotoboeken verwerken): uitvoering van de overeenkomst;",
            "Facturatie en boekhouding: wettelijke verplichting;",
            "Service-e-mails (uitnodigingen, herinneringen bij het aflopen van een plan, belangrijke wijzigingen): uitvoering van de overeenkomst of gerechtvaardigd belang;",
            "De nieuwsbrief: jouw toestemming, die je op elk moment kunt intrekken via de uitschrijflink in elke e-mail;",
            "Beveiliging en misbruikpreventie: gerechtvaardigd belang;",
            "Het beantwoorden van vragen via het contactformulier: gerechtvaardigd belang of precontractuele stappen.",
          ],
        },
        {
          type: "p",
          text: "We gebruiken je gegevens nooit voor advertenties, we verkopen ze nooit aan derden, en we trainen er geen AI-modellen mee.",
        },
      ],
    },
    {
      heading: "5. Gegevens van overledenen",
      blocks: [
        {
          type: "p",
          text: "De AVG beschermt gegevens van levende personen. Toch behandelen we de gegevens en beelden van overledenen met dezelfde zorg en discretie als die van levenden, uit respect voor hen en voor wie van hen houdt. Nabestaanden kunnen ons altijd contacteren met vragen of bezwaren over de gedenkplek van hun dierbare, bijvoorbeeld op grond van het portretrecht, dat in België tot twintig jaar na het overlijden bij de nabestaanden rust.",
        },
      ],
    },
    {
      heading: "6. Foto’s waarop anderen staan",
      blocks: [
        {
          type: "p",
          text: "Wie Inhoud plaatst waarop andere (levende) personen herkenbaar zijn, is er zelf voor verantwoordelijk dat dit mag (zie ook onze algemene voorwaarden). Sta je herkenbaar op een gedenkplek en wil je dat niet? Laat het ons weten via hello@remoria.eu; we bekijken het samen met de beheerder en halen beelden weg waar dat gerechtvaardigd is. Gedenkplekken zijn overigens volledig besloten: enkel genodigden hebben toegang, en zoekmachines kunnen niet meelezen.",
        },
      ],
    },
    {
      heading: "7. Met wie delen we gegevens?",
      blocks: [
        {
          type: "p",
          text: "We delen gegevens enkel met dienstverleners die we nodig hebben om Remoria te laten werken, of wanneer de wet ons daartoe verplicht. Hieronder lees je wie dat zijn en wat ze krijgen. De AVG vraagt dat we met elke dienstverlener die in onze opdracht persoonsgegevens verwerkt een verwerkersovereenkomst hebben.",
        },
        {
          type: "p",
          text: "Deze diensten zijn nodig om het platform te laten werken:",
        },
        {
          type: "defs",
          items: [
            { term: "Supabase", text: "De databank en het inloggen: accounts, de gegevens van de gedenkplek, eerbetonen en berichten." },
            { term: "Cloudflare", text: "Opslag van foto’s, video’s, audio en de drukbestanden van fotoboeken en foto-afdrukken. Ook deze website draait bij Cloudflare." },
            { term: "Hetzner", text: "De server waarop de app draait. We beheren die server via xCloud." },
            { term: "Resend", text: "Het versturen van e-mails: je naam, je e-mailadres en de inhoud van de mail. Ook de nieuwsbrief en het contactformulier lopen via Resend." },
            { term: "Backblaze en GitHub", text: "De nachtelijke back-up van de databank. GitHub maakt en versleutelt die, Backblaze bewaart de versleutelde kopie. De bestanden van foto’s, video’s en audio zitten daar niet in." },
            { term: "Sentry", text: "Foutmeldingen, zodat we problemen kunnen oplossen: wat er misging, op welke pagina en in welke browser. We sturen geen foto’s of cookies mee, en e-mailadressen en toegangscodes filteren we eruit." },
            { term: "Better Stack", text: "Controleert of het platform bereikbaar is. We sturen er geen gegevens van gebruikers naartoe." },
          ],
        },
        {
          type: "p",
          text: "Deze diensten krijgen enkel gegevens als je ze zelf gebruikt:",
        },
        {
          type: "defs",
          items: [
            { term: "Stripe", text: "Als je betaalt: je e-mailadres, het bedrag en je betaalgegevens." },
            { term: "Peecho", text: "Als je een fotoboek of foto’s laat drukken: je naam, leveringsadres en e-mailadres, en het boek of de foto’s zelf." },
            { term: "Replicate", text: "Als een beheerder een foto met AI scherper maakt, inkleurt, herstelt of een 3D-effect geeft: die ene foto." },
            { term: "Anthropic", text: "Als een beheerder AI laat schatten uit welk jaar een foto komt: een verkleinde kopie van die foto, en het geboorte- en overlijdensjaar van de overledene." },
            { term: "AnyChat", text: "Als je de pagina Help & support in de app opent: technische gegevens zoals de pagina waar je bent, en wat je in de chat typt. Een AI-assistent antwoordt eerst." },
            { term: "Google", text: "Als je kiest voor inloggen met Google." },
            { term: "Cal.com", text: "Als je via onze website een gesprek inplant: wat je in de agenda invult." },
            { term: "Yuki", text: "Ons boekhoudprogramma, enkel voor partners: de ondernemings- en factuurgegevens." },
          ],
        },
        {
          type: "p",
          text: "AI-bewerking gebeurt nooit vanzelf. Een beheerder kiest zelf de foto’s en start de bewerking. Met de foto sturen we geen namen mee, maar wie op de foto staat, is natuurlijk wel zichtbaar. Het origineel blijft altijd bewaard. Wil je niet dat een foto naar een AI-dienst gaat, gebruik die functies dan niet: alle andere functies blijven gewoon werken.",
        },
        {
          type: "p",
          text: "Loopt je gedenkplek via een uitvaartonderneming, dan ziet die de gegevens die ze zelf invulde, de status en de aantallen van de gedenkplek (zoals hoeveel herinneringen er zijn), en wat jullie zelf met haar delen: de foto’s die een beheerder voor de afscheidsdienst kiest en de berichten die jullie haar sturen. De andere foto’s, de eerbetonen en de gesprekken tussen genodigden ziet ze niet.",
        },
      ],
    },
    {
      heading: "8. Doorgifte buiten de Europese Economische Ruimte",
      blocks: [
        {
          type: "p",
          text: "De gedenkplekken zelf, dus de databank en de foto’s, video’s en audio, bewaren we in Europa. Verschillende dienstverleners uit punt 7 zijn wel Amerikaanse bedrijven, waaronder Replicate en Anthropic voor de AI-bewerkingen en Resend voor de e-mails. Zij kunnen gegevens buiten de Europese Economische Ruimte verwerken. De AVG laat dat enkel toe met passende waarborgen, zoals de Europese standaardcontractbepalingen of een adequaatheidsbesluit van de Europese Commissie. Wil je weten welke waarborg voor een bepaalde dienst geldt, vraag het ons via hello@remoria.eu.",
        },
      ],
    },
    {
      heading: "9. Hoe lang bewaren we je gegevens?",
      blocks: [
        {
          type: "ul",
          items: [
            "Inhoud van een gedenkplek: zolang het plan actief is. Daarna wordt de gedenkplek gearchiveerd en blijft de Inhoud nog zes maanden bewaard. In die tijd kan een beheerder de foto’s, video’s en audio downloaden, of kan de gedenkplek verlengd worden. Daarna wordt de Inhoud definitief verwijderd. Inhoud verdwijnt nooit onaangekondigd;",
            "Een foto, video, geluidsopname of document dat je zelf verwijdert: meteen niet meer zichtbaar op de gedenkplek. We bewaren het bestand nog 30 dagen, zodat het teruggezet kan worden. Daarna wissen we het definitief, bij de eerstvolgende dagelijkse opruiming. Wie het rechtstreekse internetadres van het bestand al had, kan het tot dan nog openen. Een beheerder kan een bestand ook meteen definitief verwijderen.",
            "Accountgegevens: zolang je account bestaat, en daarna zo lang als nodig voor de afwikkeling;",
            "Factuurgegevens: zeven jaar, zoals de boekhoudwetgeving vereist;",
            "Nieuwsbriefgegevens: tot je je uitschrijft;",
            "Contactberichten: zo lang als nodig om je vraag af te handelen;",
            "Back-ups van de databank: verwijderde gegevens kunnen daarin nog korte tijd voorkomen, tot de back-up zelf gewist wordt.",
          ],
        },
      ],
    },
    {
      heading: "10. Hoe beveiligen we je gegevens?",
      blocks: [
        {
          type: "p",
          text: "Gedenkplekken zijn besloten omgevingen: toegang verloopt via persoonlijke uitnodigingen of toegangscodes, en verbindingen zijn versleuteld. We beperken de toegang tot gegevens tot wat strikt nodig is, en onze dienstverleners voldoen aan gangbare beveiligingsstandaarden. Geen enkel systeem is perfect, maar we behandelen jouw herinneringen zoals we zouden willen dat iemand met die van ons omgaat.",
        },
      ],
    },
    {
      heading: "11. Jouw rechten",
      blocks: [
        {
          type: "p",
          text: "Je hebt het recht op inzage, verbetering, verwijdering, beperking van de verwerking, overdraagbaarheid van je gegevens en bezwaar tegen bepaalde verwerkingen. Toestemming (zoals voor de nieuwsbrief) kun je altijd intrekken. Mail ons via hello@remoria.eu; we antwoorden binnen de wettelijke termijn van één maand.",
        },
        {
          type: "p",
          text: "Ben je niet tevreden over hoe we met je gegevens omgaan, dan kun je een klacht indienen bij de Belgische Gegevensbeschermingsautoriteit (gegevensbeschermingsautoriteit.be). We stellen het op prijs als je het eerst met ons probeert op te lossen.",
        },
      ],
    },
    {
      heading: "12. Cookies",
      blocks: [
        {
          type: "p",
          text: "Remoria gebruikt enkel cookies en vergelijkbare technieken die noodzakelijk zijn om de website en het platform te laten werken, zoals inlogsessies, je taalvoorkeur en je cookiekeuze zelf. Voor deze noodzakelijke cookies is geen toestemming vereist. We gebruiken geen analytische cookies of advertentiecookies, en geen externe statistiekdienst. Wel tellen we zelf enkele gebeurtenissen op het platform, zoals een betaalde verlenging of een besteld fotoboek. De lettertypes van de website worden door onszelf aangeboden, zodat daarvoor geen gegevens naar derden gaan.",
        },
        {
          type: "p",
          text: "Kom je binnen via de persoonlijke link van een Remoria Creator, dan onthoudt een cookie gedurende 60 dagen via wie je kwam. Zo krijgt die persoon zijn vergoeding als je een gedenkplek koopt. Betaal je in de app, of open je daar Help & support, dan laden we Stripe of AnyChat. Die kunnen eigen cookies plaatsen.",
        },
        {
          type: "p",
          text: "Op onze contactpagina en op de pagina voor de startperiode kun je een gesprek inplannen via de agenda van Cal.com. Cal.com is een externe dienst die eigen cookies kan plaatsen; we laden die agenda daarom pas nadat je daarvoor toestemming geeft. Je kunt je keuze op elk moment wijzigen via \"Cookievoorkeuren\" onderaan elke pagina.",
        },
      ],
    },
    {
      heading: "13. Remoria als verwerker voor partners",
      blocks: [
        {
          type: "p",
          text: "Wanneer een uitvaartondernemer een gedenkplek aanmaakt voor zijn cliënten, kan de ondernemer voor bepaalde gegevens optreden als verwerkingsverantwoordelijke en Remoria als verwerker. In dat geval verwerken wij die gegevens volgens de instructies van de partner en de afspraken in de verwerkersovereenkomst. Voor je rechten kun je altijd bij ons én bij de betrokken partner terecht.",
        },
      ],
    },
    {
      heading: "14. Wijzigingen",
      blocks: [
        {
          type: "p",
          text: "We kunnen deze verklaring aanpassen, bijvoorbeeld bij nieuwe functies of gewijzigde wetgeving. De datum bovenaan vertelt je wanneer de laatste wijziging plaatsvond. Bij wezenlijke wijzigingen informeren we je actief.",
        },
      ],
    },
    {
      heading: "15. Contact",
      blocks: [
        {
          type: "p",
          text: "Vragen over deze verklaring of over je gegevens? Mail naar hello@remoria.eu of schrijf naar: econik · Wouters Yonik, Neptunusstraat 91 bus 1, 2600 Antwerpen, België.",
        },
      ],
    },
  ],
  companyLine,
  seeAlsoLabel: "Zie ook",
  seeAlsoHref: "/algemene-voorwaarden",
  seeAlsoText: "Algemene voorwaarden",
};

export const termsNl: LegalDoc = {
  metaTitle: "Algemene Voorwaarden · Remoria",
  metaDescription:
    "De algemene voorwaarden van Remoria: gebruik van het platform, prijzen, herroeping, aansprakelijkheid en bijzondere voorwaarden voor partners, consumenten en nabestaanden.",
  title: "Algemene Voorwaarden",
  brand: "Remoria",
  updated: "Laatst bijgewerkt op 27 december 2026",
  sections: [
    {
      heading: "1. Wie wij zijn en waarop deze voorwaarden van toepassing zijn",
      blocks: [
        {
          type: "p",
          text: "Remoria is een handelsnaam van de eenmanszaak van Wouters Yonik, met vestigingseenheid onder de naam “econik”, gevestigd te Neptunusstraat 91 bus 1, 2600 Antwerpen (België), ingeschreven in de Kruispuntbank van Ondernemingen onder ondernemingsnummer 0774.952.893, btw BE 0774.952.893 (hierna “Remoria”, “wij” of “ons”).",
        },
        {
          type: "p",
          text: "Remoria biedt een online platform (het “Platform”) waarmee gedenkplekken voor overleden personen kunnen worden aangemaakt en beheerd, en waarop nabestaanden herinneringen, foto’s, video’s, verhalen en eerbetonen kunnen delen en bewaren.",
        },
        {
          type: "p",
          text: "Deze algemene voorwaarden (de “Voorwaarden”) zijn van toepassing op elk gebruik van het Platform en op elke overeenkomst met Remoria. Zij zijn opgebouwd uit een algemeen deel (dat voor iedereen geldt) en drie bijzondere delen, elk gericht op een specifieke gebruiker:",
        },
        {
          type: "ul",
          items: [
            "Deel A: voor professionele partners (uitvaartondernemingen en andere B2B-afnemers) die het Platform aankopen en aan hun cliënten aanbieden;",
            "Deel B: voor consumenten die rechtstreeks bij Remoria een gedenkplek aankopen;",
            "Deel C: voor nabestaanden en genodigden die een gedenkplek gebruiken zonder zelf een betalende overeenkomst te sluiten, of die enkel voor een verlenging betalen.",
          ],
        },
        {
          type: "p",
          text: "Bij tegenstrijdigheid tussen het algemene deel en een bijzonder deel, heeft het bijzondere deel voorrang voor de betrokken gebruiker.",
        },
      ],
    },
    {
      heading: "2. Definities",
      blocks: [
        {
          type: "ul",
          items: [
            "Platform: de website, applicatie en onderliggende diensten van Remoria, bereikbaar via remoria.eu en de bijhorende (sub)domeinen.",
            "Gedenkplek: een individuele herdenkingspagina voor een overleden persoon, aangemaakt via het Platform.",
            "Beheerder: de natuurlijke persoon die een Gedenkplek beheert en anderen kan uitnodigen.",
            "Partner: een professionele afnemer (bv. uitvaartonderneming) die het Platform aankoopt en aan eigen cliënten aanbiedt (zie Deel A).",
            "Consument: een natuurlijke persoon die buiten zijn handels-, bedrijfs- of beroepsactiviteit rechtstreeks bij Remoria aankoopt (zie Deel B).",
            "Inhoud: alle gegevens die gebruikers op een Gedenkplek plaatsen, waaronder foto’s, video’s, audio, teksten, eerbetonen en berichten.",
            "Plan: de gekozen formule, die bepaalt hoe lang een Gedenkplek actief blijft en hoeveel AI-credits erbij horen. Een Plan is geen abonnement: het wordt niet automatisch verlengd.",
            "Verlenging: een betaalde verlenging van de looptijd van een bestaande Gedenkplek.",
          ],
        },
      ],
    },
    {
      heading: "3. Totstandkoming en duur van de overeenkomst",
      blocks: [
        {
          type: "p",
          text: "Een overeenkomst komt tot stand wanneer een Gedenkplek wordt aangemaakt en het gekozen Plan wordt bevestigd, hetzij rechtstreeks bij Remoria, hetzij via een Partner. Remoria kan een bestelling of een Gedenkplek weigeren of verwijderen indien deze in strijd is met deze Voorwaarden of met de wet.",
        },
        {
          type: "p",
          text: "De Plannen worden aangeboden met een vaste looptijd (naar keuze en zoals aangegeven bij de bestelling, bijvoorbeeld 4 maanden, 1 jaar of 3 jaar). Na afloop van de looptijd kan het Plan worden verlengd. Wordt niet verlengd, dan volgt de Gedenkplek de bewaar- en archiveringsprocedure beschreven in artikel 9.",
        },
      ],
    },
    {
      heading: "4. Prijzen en betaling",
      blocks: [
        {
          type: "p",
          text: "De geldende prijzen worden vermeld op het moment van bestelling. Rechtstreekse aankopen door Consumenten worden vooraf betaald via de aangeboden betaalmethodes. De facturatie aan Partners verloopt volgens Deel A.",
        },
        {
          type: "p",
          text: "Btw-regeling. Remoria valt onder de bijzondere vrijstellingsregeling van belasting voor kleine ondernemingen (artikel 56bis W.BTW). Er wordt dus geen btw aangerekend en er is geen btw af te trekken. Voor Consumenten is de vermelde prijs altijd de totaalprijs. Gaat Remoria later over naar het normale btw-stelsel, dan betaalt een Consument de totaalprijs die op het moment van zijn bestelling vermeld staat, en verandert er niets aan wat al betaald is. Voor Partners komt de geldende btw vanaf dan bovenop de overeengekomen inkoopprijs.",
        },
      ],
    },
    {
      heading: "5. Herroeping en “niet goed, geld terug” binnen 14 dagen",
      blocks: [],
    },
    {
      heading: "5.1 Vrijwillige tevredenheidsgarantie",
      blocks: [
        {
          type: "p",
          text: "Om de drempel laag te houden biedt Remoria een vrijwillige tevredenheidsgarantie: binnen 14 kalenderdagen na het aanmaken van de Gedenkplek kan een terugbetaling worden gevraagd van het voor die Gedenkplek betaalde bedrag. De Gedenkplek wordt dan gearchiveerd (zie artikel 9), waarna de Inhoud gedurende een korte periode nog kan worden gedownload of teruggevraagd vooraleer zij definitief wordt verwijderd.",
        },
        {
          type: "p",
          text: "Deze garantie geldt per Gedenkplek en kan slechts éénmaal per Gedenkplek worden ingeroepen. Zij geldt niet voor Verlengingen (zie artikel 5.3) en staat los van de wettelijke rechten van Consumenten hieronder.",
        },
      ],
    },
    {
      heading: "5.2 Wettelijk herroepingsrecht van de Consument",
      blocks: [
        {
          type: "p",
          text: "Een Consument beschikt in beginsel over een wettelijk herroepingsrecht van 14 dagen bij overeenkomsten op afstand. Voor digitale inhoud en diensten die met uitdrukkelijke instemming van de Consument onmiddellijk worden geleverd, vervalt dit herroepingsrecht echter zodra met de uitvoering is begonnen. Bij het aanmaken van een Gedenkplek of het bestellen van een Verlenging stemt de Consument uitdrukkelijk in met de onmiddellijke uitvoering en erkent hij dat het wettelijke herroepingsrecht daardoor vervalt. De vrijwillige garantie in artikel 5.1 blijft voor het aanmaken van een Gedenkplek onverkort gelden en biedt de Consument dus een ruimere bescherming dan de wet vereist.",
        },
      ],
    },
    {
      heading: "5.3 Verlengingen",
      blocks: [
        {
          type: "p",
          text: "Een Verlenging wordt na bevestiging onmiddellijk uitgevoerd doordat de looptijd van de bestaande Gedenkplek meteen wordt verlengd. Verlengingen zijn om die reden niet terugbetaalbaar, en de vrijwillige tevredenheidsgarantie van artikel 5.1 is er niet op van toepassing. De dwingende wettelijke rechten die een Consument geniet bij een gebrekkige of niet-conforme dienst blijven onverminderd gelden.",
        },
      ],
    },
    {
      heading: "5.4 Fotoboeken en foto-afdrukken",
      blocks: [
        {
          type: "p",
          text: "Fotoboeken en foto-afdrukken worden op bestelling en volgens de keuzes van de Consument gemaakt. Voor zulke gepersonaliseerde producten geldt het wettelijke herroepingsrecht van artikel 5.2 niet. Ook de vrijwillige tevredenheidsgarantie van artikel 5.1 is er niet op van toepassing. De Consument bevestigt dit uitdrukkelijk vóór de betaling.",
        },
        {
          type: "p",
          text: "Komt een bestelling beschadigd, fout gedrukt of niet aan, dan meldt de Consument dit zo snel mogelijk aan Remoria, bij voorkeur binnen 14 dagen en met een foto. Remoria laat de bestelling dan kosteloos opnieuw drukken of betaalt ze terug. De wettelijke rechten van de Consument bij gebrekkige of niet-conforme producten blijven onverminderd gelden.",
        },
      ],
    },
    {
      heading: "6. Gebruik van het Platform en gedragsregels",
      blocks: [
        {
          type: "p",
          text: "Gebruikers verbinden zich ertoe het Platform respectvol te gebruiken, passend bij de aard ervan als plek van herdenking. Het is niet toegestaan om:",
        },
        {
          type: "ul",
          items: [
            "onwettige, beledigende, haatdragende, bedreigende of anderszins ongepaste Inhoud te plaatsen;",
            "Inhoud te plaatsen die rechten van derden schendt, waaronder auteursrechten, portretrechten of de persoonlijke levenssfeer;",
            "de Gedenkplek of het Platform te gebruiken voor commerciële, misleidende of frauduleuze doeleinden;",
            "de technische werking of beveiliging van het Platform te verstoren of te omzeilen.",
          ],
        },
        {
          type: "p",
          text: "Remoria mag Inhoud die deze regels schendt verwijderen en, in ernstige gevallen, de toegang tot een Gedenkplek beperken of beëindigen. Remoria oefent geen voorafgaand toezicht uit op Inhoud, maar treedt op na melding of vaststelling.",
        },
      ],
    },
    {
      heading: "7. Inhoud, eigendom en licenties",
      blocks: [
        {
          type: "p",
          text: "De gebruiker behoudt alle rechten op de Inhoud die hij plaatst. De gebruiker verklaart over de nodige rechten en toestemmingen te beschikken om die Inhoud te plaatsen en te delen, in het bijzonder wanneer daarop andere personen herkenbaar zijn.",
        },
        {
          type: "p",
          text: "De gebruiker verleent Remoria een beperkte, niet-exclusieve licentie om de Inhoud te hosten, weer te geven en technisch te verwerken, uitsluitend met het oog op het leveren van de dienst. Remoria gebruikt de Inhoud niet voor andere doeleinden en verkoopt ze niet aan derden.",
        },
        {
          type: "p",
          text: "Het Platform zelf, met inbegrip van de software, het ontwerp, de merknaam en het logo, blijft eigendom van Remoria en mag niet zonder toestemming worden gekopieerd of hergebruikt.",
        },
      ],
    },
    {
      heading: "8. Bescherming van persoonsgegevens (AVG)",
      blocks: [
        {
          type: "p",
          text: "Remoria verwerkt persoonsgegevens in overeenstemming met de Algemene Verordening Gegevensbescherming (AVG) en de Belgische privacywetgeving. Een afzonderlijke Privacyverklaring beschrijft welke gegevens worden verwerkt, met welk doel en gedurende welke termijn.",
        },
        {
          type: "p",
          text: "Rolverdeling. Voor de gegevens van haar eigen klanten en gebruikers treedt Remoria op als verwerkingsverantwoordelijke. Wanneer Remoria via een Partner Inhoud verwerkt die door de cliënten van die Partner wordt aangeleverd, kunnen Remoria en de Partner respectievelijk als verwerker en verwerkingsverantwoordelijke optreden; in dat geval geldt de verwerkersovereenkomst in Deel A.",
        },
        {
          type: "p",
          text: "Gebruikers kunnen hun wettelijke rechten (inzage, verbetering, verwijdering, beperking, overdraagbaarheid en bezwaar) uitoefenen via de contactgegevens onderaan deze Voorwaarden.",
        },
      ],
    },
    {
      heading: "9. Bewaring, archivering en verwijdering",
      blocks: [
        {
          type: "p",
          text: "Zolang een Plan actief is, blijft de Gedenkplek toegankelijk. Na afloop van het Plan zonder verlenging, of na een terugbetaling volgens artikel 5, wordt de Gedenkplek gearchiveerd: zij is dan niet langer publiek toegankelijk, maar de Inhoud blijft nog zes maanden bewaard. In die periode kan de Beheerder de foto’s, video’s en audio downloaden, of kan de Gedenkplek met een Verlenging van minstens drie maanden weer actief gemaakt worden. Na die periode wordt de Inhoud definitief verwijderd.",
        },
        {
          type: "p",
          text: "Remoria hanteert deze getrapte aanpak bewust: gelet op de gevoelige aard van herdenkingsinhoud wordt Inhoud nooit abrupt of onaangekondigd verwijderd.",
        },
      ],
    },
    {
      heading: "10. Beschikbaarheid en onderhoud",
      blocks: [
        {
          type: "p",
          text: "Remoria streeft naar een hoge beschikbaarheid van het Platform, maar kan geen ononderbroken of foutloze werking garanderen. Onderhoud, updates of technische storingen kunnen de dienst tijdelijk beperken. Remoria spant zich in om hinder tot een minimum te beperken en, waar mogelijk, gepland onderhoud vooraf aan te kondigen.",
        },
        {
          type: "p",
          text: "Is het Platform door een technische storing langer dan 24 uur na elkaar niet bereikbaar, dan verlengt Remoria de looptijd van de getroffen actieve Gedenkplekken kosteloos met minstens de duur van de onderbreking.",
        },
        {
          type: "p",
          text: "Mocht Remoria de dienst door onvoorziene omstandigheden ooit moeten beëindigen, dan brengt zij de Beheerders en Partners daarvan minstens drie maanden vooraf per e-mail op de hoogte, voor zover zij dat redelijkerwijs in de hand heeft. In die periode blijft de Inhoud bewaard en kan elke Beheerder de foto’s, video’s en audio van zijn Gedenkplek downloaden.",
        },
      ],
    },
    {
      heading: "11. Aansprakelijkheid",
      blocks: [
        {
          type: "p",
          text: "Remoria levert het Platform met de nodige zorg. Behoudens opzet of zware fout is de aansprakelijkheid van Remoria beperkt tot het bedrag dat voor de betrokken Gedenkplek werd betaald in de twaalf maanden voorafgaand aan het schadegeval. Remoria is niet aansprakelijk voor indirecte schade, gevolgschade, verlies van gegevens door toedoen van de gebruiker, of voor Inhoud geplaatst door gebruikers.",
        },
        {
          type: "p",
          text: "Niets in deze Voorwaarden beperkt de aansprakelijkheid die op grond van dwingend recht niet kan worden uitgesloten, waaronder aansprakelijkheid voor overlijden of lichamelijk letsel door een fout van Remoria, en de dwingende rechten van Consumenten.",
        },
      ],
    },
    {
      heading: "12. Wijziging van de Voorwaarden",
      blocks: [
        {
          type: "p",
          text: "Remoria kan deze Voorwaarden wijzigen, bijvoorbeeld bij nieuwe functies of gewijzigde wetgeving. Wezenlijke wijzigingen worden vooraf meegedeeld. De versie die geldt op het moment van de bestelling blijft van toepassing op die bestelling, tenzij een wijziging wettelijk verplicht is.",
        },
      ],
    },
    {
      heading: "13. Toepasselijk recht en bevoegde rechtbank",
      blocks: [
        {
          type: "p",
          text: "Op deze Voorwaarden is het Belgisch recht van toepassing. Geschillen worden bij voorkeur in onderling overleg geregeld. Kan geen minnelijke oplossing worden gevonden, dan zijn de rechtbanken bevoegd van het gerechtelijk arrondissement Antwerpen, onverminderd de dwingende bepalingen die een Consument het recht geven zich tot de rechter van zijn woonplaats te wenden. Raken een Consument en Remoria er samen niet uit, dan kan de Consument ook terecht bij de Consumentenombudsdienst (consumentenombudsdienst.be).",
        },
      ],
    },
    {
      heading: "Deel A: Bijzondere voorwaarden voor professionele partners (B2B)",
      blocks: [],
    },
    {
      heading: "A.1 Voorwerp",
      blocks: [
        {
          type: "p",
          text: "Deze bepalingen gelden tussen Remoria en professionele Partners die het Platform aankopen om het onder de eigen dienstverlening aan hun cliënten (nabestaanden) aan te bieden. De Partner handelt in het kader van zijn beroepsactiviteit; de consumentenbepalingen van Deel B zijn niet op de Partner van toepassing.",
        },
      ],
    },
    {
      heading: "A.2 Aankoop, prijzen en maandelijkse facturatie",
      blocks: [
        {
          type: "p",
          text: "De Partner koopt Plannen aan tegen de overeengekomen inkoopprijzen (exclusief btw) en biedt deze aan zijn cliënten aan tegen een door de Partner bepaalde retailprijs. Het verschil vormt de marge van de Partner.",
        },
        {
          type: "p",
          text: "Remoria factureert de door de Partner in een kalendermaand aangemaakte Gedenkplekken en Verlengingen via een verzamelfactuur, uitgereikt in de eerste dagen van de daaropvolgende maand. Elke factuurregel vermeldt de datum, het subdomein en het gekozen Plan. Facturen zijn betaalbaar binnen de op de factuur vermelde termijn.",
        },
      ],
    },
    {
      heading: "A.2bis Startperiode voor nieuwe Partners",
      blocks: [
        {
          type: "p",
          text: "Remoria kan een nieuwe Partner een startperiode toekennen. Tijdens de startperiode betaalt de Partner geen inkoopprijs voor Gedenkplekken met het Plan Samen verzamelen (4 maanden). Tenzij anders afgesproken duurt de startperiode drie maanden en geldt ze voor hoogstens 30 Gedenkplekken. De einddatum en het maximum zijn zichtbaar in het partnerportaal.",
        },
        {
          type: "p",
          text: "Langere Plannen worden ook tijdens de startperiode aan de gewone inkoopprijs gefactureerd. De startperiode eindigt op de einddatum, of vroeger als het maximum bereikt is. Daarna gelden de gewone inkoopprijzen voor nieuwe Gedenkplekken. Voor Gedenkplekken die tijdens de startperiode kosteloos werden aangemaakt, wordt achteraf geen inkoopprijs aangerekend. De startperiode verplicht de Partner niet om nadien Gedenkplekken aan te kopen.",
        },
      ],
    },
    {
      heading: "A.2ter Tegoed op Verlengingen",
      blocks: [
        {
          type: "p",
          text: "Koopt een Consument rechtstreeks bij Remoria een Verlenging voor een Gedenkplek die de Partner heeft aangemaakt, dan krijgt de Partner een tegoed van 15% van het betaalde bedrag, exclusief btw. Dat geldt ook wanneer de Consument de Gedenkplek heropent of overstapt naar een langer Plan. Op fotoboeken en AI-credits is er geen tegoed.",
        },
        {
          type: "p",
          text: "Het tegoed is een korting op de eigen aankopen van de Partner. Remoria trekt het af van de eerstvolgende verzamelfactuur, tot hoogstens het bedrag van die factuur. Wat overblijft, blijft staan voor latere aankopen. Het tegoed wordt niet uitbetaald, en de Partner hoeft er geen factuur voor te sturen. Betaalt Remoria de Consument terug, dan vervalt het tegoed op die betaling; is het al afgetrokken, dan gaat het van het volgende tegoed af. De stand van het tegoed is zichtbaar in het partnerportaal.",
        },
      ],
    },
    {
      heading: "A.3 Tevredenheidsgarantie via de Partner (14 dagen)",
      blocks: [
        {
          type: "p",
          text: "Wenst een cliënt van de Partner binnen 14 kalenderdagen na het aanmaken van de Gedenkplek van de aankoop af te zien, dan verloopt dit via de Partner. De Partner meldt dit aan Remoria; Remoria archiveert daarop de betrokken Gedenkplek en brengt het bedrag voor die Gedenkplek niet in rekening, of betaalt het terug indien het reeds werd gefactureerd. De Partner regelt de verhouding met zijn eigen cliënt. Deze regeling geldt niet voor Verlengingen, die niet terugbetaalbaar zijn.",
        },
      ],
    },
    {
      heading: "A.4 Verplichtingen van de Partner",
      blocks: [
        {
          type: "ul",
          items: [
            "de Partner verstrekt correcte en volledige ondernemingsgegevens, waaronder zijn ondernemingsnummer, met het oog op een geldige facturatie;",
            "de Partner informeert zijn cliënten correct over de dienst, de prijs en deze Voorwaarden;",
            "de Partner gebruikt de merknaam en materialen van Remoria enkel zoals toegestaan en conform eventuele merkrichtlijnen;",
            "de Partner staat in voor een rechtmatige aanlevering van gegevens van zijn cliënten.",
          ],
        },
      ],
    },
    {
      heading: "A.5 Gegevensverwerking tussen Partner en Remoria",
      blocks: [
        {
          type: "p",
          text: "Waar Remoria bij de uitvoering van de dienst persoonsgegevens verwerkt namens de Partner, gebeurt dit als verwerker in de zin van de AVG, volgens gedocumenteerde instructies van de Partner en uitsluitend voor het leveren van de dienst. Partijen sluiten hiertoe een verwerkersovereenkomst die, bij tegenstrijdigheid over gegevensverwerking, voorrang heeft op deze Voorwaarden.",
        },
      ],
    },
    {
      heading: "Deel B: Bijzondere voorwaarden voor consumenten (rechtstreekse aankoop)",
      blocks: [],
    },
    {
      heading: "B.1 Toepassing",
      blocks: [
        {
          type: "p",
          text: "Deze bepalingen gelden wanneer een Consument rechtstreeks bij Remoria een Gedenkplek of een Verlenging aankoopt, dus niet via een Partner. Zij vullen het algemene deel aan en bieden de bescherming die dwingend geldt voor consumenten.",
        },
      ],
    },
    {
      heading: "B.2 Tevredenheidsgarantie, herroeping en verlengingen",
      blocks: [
        {
          type: "p",
          text: "De vrijwillige tevredenheidsgarantie van 14 dagen (artikel 5.1) geldt onverkort voor de Consument bij het aanmaken van een Gedenkplek. Voor het wettelijke herroepingsrecht en de onmiddellijke uitvoering van digitale diensten geldt artikel 5.2. Verlengingen worden onmiddellijk uitgevoerd en zijn niet terugbetaalbaar overeenkomstig artikel 5.3, onverminderd de dwingende wettelijke rechten van de Consument.",
        },
      ],
    },
    {
      heading: "B.3 Wettelijke garantie en klachten",
      blocks: [
        {
          type: "p",
          text: "De Consument geniet de wettelijke waarborgen bij niet-conforme levering. Klachten kunnen worden gericht aan de contactgegevens onderaan. Remoria streeft ernaar klachten snel en redelijk te behandelen.",
        },
      ],
    },
    {
      heading: "Deel C: Voorwaarden voor nabestaanden en genodigden",
      blocks: [],
    },
    {
      heading: "C.1 Gebruik zonder eigen aankoop",
      blocks: [
        {
          type: "p",
          text: "Nabestaanden en genodigden die door een Beheerder worden uitgenodigd om een Gedenkplek te bekijken of eraan bij te dragen, gebruiken het Platform zonder zelf een betalende overeenkomst te sluiten. Op hun gebruik zijn het algemene deel en dit Deel C van toepassing.",
        },
      ],
    },
    {
      heading: "C.2 Betaling van een Verlenging door een genodigde",
      blocks: [
        {
          type: "p",
          text: "Een nabestaande of genodigde die de Gedenkplek niet zelf heeft aangeschaft, kan er wel voor kiezen een Verlenging te betalen om de Gedenkplek langer beschikbaar te houden. Een dergelijke Verlenging wordt na bevestiging onmiddellijk uitgevoerd en is niet terugbetaalbaar, onverminderd de dwingende wettelijke rechten van een Consument bij een gebrekkige of niet-conforme dienst. De vrijwillige tevredenheidsgarantie van artikel 5.1 is niet van toepassing op Verlengingen.",
        },
      ],
    },
    {
      heading: "C.3 Bijdragen en respectvol gebruik",
      blocks: [
        {
          type: "p",
          text: "Wie Inhoud toevoegt aan een Gedenkplek, verklaart daartoe gerechtigd te zijn en de gedragsregels van artikel 6 na te leven. De Beheerder van de Gedenkplek kan bijdragen beheren, ordenen of verwijderen. Remoria kan Inhoud verwijderen die de gedragsregels of de wet schendt.",
        },
      ],
    },
    {
      heading: "C.4 Gegevens van genodigden",
      blocks: [
        {
          type: "p",
          text: "Remoria verwerkt de gegevens van genodigden uitsluitend om de toegang tot en de werking van de Gedenkplek mogelijk te maken, in overeenstemming met artikel 8 en de Privacyverklaring.",
        },
      ],
    },
    {
      heading: "14. Contact",
      blocks: [
        {
          type: "p",
          text: "Vragen over deze Voorwaarden of over je gegevens? Neem contact op via het contactformulier op remoria.eu, of schriftelijk: econik · Wouters Yonik, Neptunusstraat 91 bus 1, 2600 Antwerpen, België.",
        },
      ],
    },
  ],
  companyLine,
  seeAlsoLabel: "Zie ook",
  seeAlsoHref: "/privacy",
  seeAlsoText: "Privacyverklaring",
};
