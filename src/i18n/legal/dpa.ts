import type { LegalDoc } from './types';

/**
 * Verwerkersovereenkomst (bijlage bij de algemene voorwaarden, Deel A). Enkel in het
 * Nederlands en enkel als PDF: `npm run legal:pdf` maakt er
 * public/Remoria-Verwerkersovereenkomst-Bijlage-AV.pdf van. De app linkt naar dat adres.
 *
 * Wijzigt de tekst, verhoog dan ook TERMS_VERSION in de app (src/lib/legal.ts), zodat
 * partners de nieuwe versie aanvaarden. Een nieuwe subverwerker meld je 30 dagen vooraf
 * aan de partners (artikel 6).
 */
export const dpaNl: LegalDoc = {
  metaTitle: "Verwerkersovereenkomst · Remoria",
  metaDescription: "Verwerkersovereenkomst tussen Remoria en haar partners.",
  title: "Verwerkersovereenkomst",
  brand: "Remoria",
  updated:
    "Bijlage bij de Algemene Voorwaarden (Deel A) · versie van 22 december 2026 · geldt door aanvaarding van de Voorwaarden, afzonderlijke ondertekening is niet vereist",
  sections: [
    {
      heading: "Partijen en aanvaarding",
      blocks: [
        { type: "p", text: "Deze verwerkersovereenkomst (de “Verwerkersovereenkomst”) geldt tussen de Partner, zijnde de professionele afnemer die de partnerrelatie aangaat onder Deel A van de Algemene Voorwaarden, geïdentificeerd met de ondernemingsgegevens die hij bij de partneraanmelding heeft opgegeven (de “Verwerkingsverantwoordelijke”), en Wouters Yonik, handelend onder de namen “Remoria” en “econik”, Neptunusstraat 91 bus 1, 2600 Antwerpen, ondernemingsnummer 0774.952.893 (“Remoria”, de “Verwerker”)." },
        { type: "p", text: "De Verwerkersovereenkomst maakt integraal deel uit van de Algemene Voorwaarden en wordt aanvaard door het aangaan van de partnerrelatie; een afzonderlijke ondertekening is niet vereist. Zij geldt zolang de partnerrelatie duurt. Op eenvoudig verzoek stelt Remoria een ondertekenbare versie ter beschikking voor partners die dat wensen." },
      ],
    },
    {
      heading: "1. Rolverdeling en reikwijdte",
      blocks: [
        { type: "p", text: "De Partner treedt op als verwerkingsverantwoordelijke, en Remoria als verwerker, voor de persoonsgegevens die de Partner in het kader van zijn dienstverlening aan nabestaanden aan Remoria verstrekt of laat verwerken: de gegevens die de Partner invoert bij het aanmaken van een gedenkplek, waaronder gegevens van de contactpersoon van de familie en van de beheerder (de “Partnergegevens”)." },
        { type: "p", text: "Deze Verwerkersovereenkomst geldt niet voor verwerkingen waarvoor Remoria zelf verwerkingsverantwoordelijke is. Dat is onder meer het geval voor de accounts van beheerders en genodigden zodra zij het platform rechtstreeks gebruiken onder de voorwaarden en privacyverklaring van Remoria, voor de inhoud die gebruikers zelf plaatsen, en voor de facturatie- en partnergegevens die Remoria voor eigen doeleinden verwerkt. Op die verwerkingen is de privacyverklaring van Remoria van toepassing." },
      ],
    },
    {
      heading: "2. Voorwerp, duur, aard en doel",
      blocks: [
        { type: "p", text: "Remoria verwerkt de Partnergegevens uitsluitend om de dienst te leveren zoals beschreven in de Algemene Voorwaarden: het aanmaken en hosten van gedenkplekken, het uitnodigen en activeren van beheerders, en de daarbij horende communicatie. Een nadere beschrijving van de verwerking (categorieën betrokkenen, gegevens, doel en duur) staat in Bijlage A." },
      ],
    },
    {
      heading: "3. Instructies",
      blocks: [
        { type: "p", text: "Remoria verwerkt de Partnergegevens uitsluitend op basis van schriftelijke, gedocumenteerde instructies van de Partner, zoals vastgelegd in deze Verwerkersovereenkomst en in de normale werking van het platform. Meent Remoria dat een instructie in strijd is met de AVG of andere wetgeving, dan meldt zij dit onverwijld aan de Partner. Is Remoria op grond van Unierecht of Belgisch recht verplicht tot een verwerking, dan informeert zij de Partner vóór de verwerking, tenzij die wetgeving dit verbiedt." },
      ],
    },
    {
      heading: "4. Vertrouwelijkheid",
      blocks: [
        { type: "p", text: "Remoria waarborgt dat iedere persoon die onder haar gezag Partnergegevens verwerkt, zich tot vertrouwelijkheid heeft verbonden of aan een passende wettelijke geheimhoudingsplicht is onderworpen, en de gegevens uitsluitend verwerkt voor het leveren van de dienst." },
      ],
    },
    {
      heading: "5. Beveiliging",
      blocks: [
        { type: "p", text: "Remoria treft passende technische en organisatorische maatregelen zoals bedoeld in artikel 32 AVG, rekening houdend met de aard van de gegevens en de risico’s van de verwerking. De actuele maatregelen staan beschreven in Bijlage C. Remoria mag deze maatregelen aanpassen, mits het beschermingsniveau niet daalt." },
      ],
    },
    {
      heading: "6. Subverwerkers",
      blocks: [
        { type: "p", text: "De Partner verleent Remoria een algemene schriftelijke toestemming om subverwerkers in te schakelen voor het leveren van de dienst. De actuele lijst staat in Bijlage B. Remoria legt aan iedere subverwerker via een overeenkomst dezelfde verplichtingen op als in deze Verwerkersovereenkomst, en blijft jegens de Partner volledig aansprakelijk voor de nakoming door haar subverwerkers." },
        { type: "p", text: "Bij een voorgenomen toevoeging of vervanging van een subverwerker informeert Remoria de Partner ten minste dertig dagen vooraf. De Partner kan binnen die termijn schriftelijk en op redelijke, gedocumenteerde gronden bezwaar maken. Vinden partijen geen oplossing, dan kan de Partner de partnerrelatie beëindigen zonder vergoeding verschuldigd te zijn voor nog niet geleverde diensten." },
      ],
    },
    {
      heading: "7. Bijstand aan de Partner",
      blocks: [
        { type: "p", text: "Rekening houdend met de aard van de verwerking helpt Remoria de Partner met passende technische en organisatorische maatregelen bij het beantwoorden van verzoeken van betrokkenen (inzage, verbetering, verwijdering, beperking, overdraagbaarheid, bezwaar), en verleent zij redelijke bijstand bij de verplichtingen van de Partner onder de artikelen 32 tot en met 36 AVG (beveiliging, meldplicht datalekken, gegevensbeschermingseffectbeoordelingen en voorafgaande raadpleging). Ontvangt Remoria rechtstreeks een verzoek van een betrokkene dat de Partnergegevens betreft, dan stuurt zij dit onverwijld door aan de Partner." },
      ],
    },
    {
      heading: "8. Inbreuken in verband met persoonsgegevens",
      blocks: [
        { type: "p", text: "Remoria informeert de Partner zonder onredelijke vertraging, en uiterlijk binnen achtenveertig uur nadat zij er kennis van heeft gekregen, over een inbreuk in verband met persoonsgegevens die de Partnergegevens raakt. De melding bevat, voor zover op dat moment bekend, de aard van de inbreuk, de betrokken gegevens en betrokkenen, de waarschijnlijke gevolgen en de genomen of voorgestelde maatregelen. Remoria documenteert inbreuken en werkt redelijkerwijs mee aan de melding aan de toezichthouder of betrokkenen door de Partner. De melding aan de Gegevensbeschermingsautoriteit is en blijft de verantwoordelijkheid van de Partner als verwerkingsverantwoordelijke." },
      ],
    },
    {
      heading: "9. Audits en informatie",
      blocks: [
        { type: "p", text: "Remoria stelt de Partner alle informatie ter beschikking die redelijkerwijs nodig is om de nakoming van artikel 28 AVG aan te tonen, in eerste instantie via documentatie en schriftelijke antwoorden. De Partner mag maximaal éénmaal per jaar, mits dertig dagen voorafgaande kennisgeving en op eigen kosten, een audit (laten) uitvoeren tijdens kantooruren, zonder de dienstverlening of de vertrouwelijkheid van gegevens van andere klanten te verstoren." },
      ],
    },
    {
      heading: "10. Doorgifte buiten de EER",
      blocks: [
        { type: "p", text: "Remoria verwerkt de Partnergegevens binnen de Europese Economische Ruimte, behoudens waar een subverwerker gegevens daarbuiten verwerkt. In dat geval waarborgt Remoria passende waarborgen zoals een adequaatheidsbesluit of de Europese standaardcontractbepalingen. Verschillende subverwerkers in Bijlage B zijn Amerikaanse bedrijven of hebben een Amerikaans moederbedrijf." },
      ],
    },
    {
      heading: "11. Duur, beëindiging en gevolgen",
      blocks: [
        { type: "p", text: "Deze Verwerkersovereenkomst geldt zolang de partnerrelatie duurt. Na beëindiging verwijdert Remoria de Partnergegevens of bezorgt zij deze terug, naar keuze van de Partner, tenzij een wettelijke bewaarplicht geldt." },
        { type: "p", text: "Partijen erkennen dat gedenkplekken toebehoren aan de families die ze gebruiken. De beëindiging van de partnerrelatie verplicht Remoria niet tot het verwijderen van gedenkplekken, inhoud of accounts waarvoor Remoria als zelfstandig verwerkingsverantwoordelijke optreedt; die blijven bestaan volgens de voorwaarden en privacyverklaring van Remoria, in het belang van de betrokken families." },
      ],
    },
    {
      heading: "12. Aansprakelijkheid en slotbepalingen",
      blocks: [
        { type: "p", text: "Op deze Verwerkersovereenkomst zijn de aansprakelijkheidsbepalingen van de Algemene Voorwaarden van toepassing, onverminderd artikel 82 AVG. Bij tegenstrijdigheid over gegevensverwerking heeft deze Verwerkersovereenkomst voorrang op de Algemene Voorwaarden. Belgisch recht is van toepassing; de rechtbanken van het gerechtelijk arrondissement Antwerpen zijn bevoegd." },
      ],
    },
    {
      heading: "Bijlage A: Beschrijving van de verwerking",
      blocks: [
        {
          type: "ul",
          items: [
            "Categorieën betrokkenen: contactpersonen van families (nabestaanden), beheerders van gedenkplekken, en, voor zover door de Partner aangeleverd, de overledene (gegevens van overledenen vallen buiten de AVG, maar worden met dezelfde zorg behandeld);",
            "Categorieën persoonsgegevens: naam, e-mailadres, taalvoorkeur en contactgegevens van de beheerder of contactpersoon; naam, geboorte- en overlijdensdatum en foto van de overledene; het gekozen plan en subdomein;",
            "Bijzondere categorieën: geen. De Partner levert geen bijzondere categorieën van persoonsgegevens aan;",
            "Aard en doel: hosten, opslaan, weergeven en beheren van gedenkplekken; versturen van uitnodigings- en activatie-e-mails; ondersteuning;",
            "Duur: de looptijd van het gekozen plan, gevolgd door de archiverings- en verwijderingscyclus zoals beschreven in de Algemene Voorwaarden.",
          ],
        },
      ],
    },
    {
      heading: "Bijlage B: Subverwerkers",
      blocks: [
        { type: "p", text: "1. Subverwerkers die Partnergegevens kunnen verwerken" },
        {
          type: "defs",
          items: [
            { term: "Supabase", text: "Databank en authenticatie. Opslag van de Partnergegevens, accounts en toegangsrechten." },
            { term: "Cloudflare", text: "Opslag van bestanden, waaronder de foto van de overledene die de Partner toevoegt." },
            { term: "Hetzner", text: "Server waarop de applicatie draait, beheerd via xCloud." },
            { term: "Resend", text: "Versturen van uitnodigings-, activatie- en service-e-mails: naam, e-mailadres en inhoud van de e-mail." },
            { term: "Backblaze en GitHub", text: "Nachtelijke back-up van de databank. GitHub maakt en versleutelt de back-up, Backblaze bewaart de versleutelde kopie." },
            { term: "Sentry", text: "Foutmeldingen van de applicatie: technische gegevens over de fout. E-mailadressen, toegangscodes, cookies en foto’s worden niet meegestuurd." },
            { term: "AnyChat", text: "Chat op de pagina Help & support in het portaal, enkel als een medewerker van de Partner die pagina opent: technische gegevens en wat in de chat getypt wordt. Een AI-assistent beantwoordt de eerste vragen. Zet hier geen gegevens van families in." },
          ],
        },
        { type: "p", text: "Better Stack controleert de bereikbaarheid van het platform en ontvangt geen Partnergegevens." },
        { type: "p", text: "2. Diensten die enkel werken als de familie ze gebruikt" },
        { type: "p", text: "Voor de inhoud die families zelf plaatsen en voor hun aankopen is Remoria zelf verwerkingsverantwoordelijke (artikel 1). De Partner start deze verwerkingen niet. We noemen de diensten hier voor de volledigheid." },
        {
          type: "defs",
          items: [
            { term: "Stripe", text: "Betalingen door de familie, zoals een verlenging of een fotoboek. Kaartgegevens bereiken Remoria nooit." },
            { term: "Peecho", text: "Drukken en verzenden van een fotoboek dat de familie bestelt: naam, leveringsadres, e-mailadres en het boek." },
            { term: "Replicate", text: "AI-fotobewerking (scherper maken, inkleuren, herstellen, 3D-effect): enkel de foto die een beheerder van de familie daarvoor kiest." },
            { term: "Anthropic", text: "AI-schatting van het jaar van een foto: een verkleinde kopie van de foto die een beheerder van de familie kiest, en het geboorte- en overlijdensjaar van de overledene." },
          ],
        },
        { type: "p", text: "Wijzigingen in deze lijst worden meegedeeld volgens artikel 6. Vragen over een subverwerker stelt de Partner via hello@remoria.eu." },
      ],
    },
    {
      heading: "Bijlage C: Technische en organisatorische maatregelen",
      blocks: [
        {
          type: "ul",
          items: [
            "Versleutelde verbindingen (TLS) voor alle communicatie met het platform;",
            "Besloten gedenkplekken: toegang uitsluitend via persoonlijke uitnodigingen, toegangscodes of een goedgekeurde aanvraag; geen indexering door zoekmachines;",
            "Rolgebaseerde toegangscontrole op databankniveau (row level security): gebruikers zien uitsluitend de gegevens van gedenkplekken waartoe zij behoren. De Partner ziet van de foto’s enkel wat de familie met hem deelt;",
            "Toegang tot productiegegevens beperkt tot het strikt noodzakelijke (least privilege);",
            "Wachtwoorden worden nooit leesbaar opgeslagen; authenticatie via een beproefde identiteitsprovider;",
            "Dagelijkse, versleutelde back-up van de databank en een gedocumenteerde archiverings- en verwijderingscyclus, zodat gegevens niet onaangekondigd verloren gaan of langer bewaard worden dan nodig;",
            "Logging van beveiligingsrelevante gebeurtenissen en audittrails voor beheerhandelingen;",
            "Selectie van subverwerkers mede op basis van hun beveiligingsniveau.",
          ],
        },
      ],
    },
  ],
  companyLine: "econik · Wouters Yonik · Neptunusstraat 91 bus 1, 2600 Antwerpen · BTW BE 0774.952.893",
  seeAlsoLabel: "Zie ook",
  seeAlsoHref: "/algemene-voorwaarden",
  seeAlsoText: "Algemene voorwaarden",
};
