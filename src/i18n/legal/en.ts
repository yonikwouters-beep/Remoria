import type { LegalDoc } from './types';

export const privacyEn: LegalDoc = {
  metaTitle: "Privacy Policy · Remoria",
  metaDescription:
    "How Remoria handles your personal data: what we process, why, for how long, and the rights you have, written to be clear even without a legal background.",
  title: "Privacy Policy",
  brand: "Remoria",
  updated: "Last updated on 2 January 2027",
  intro:
    "Remoria is built for something deeply personal: the memories of those you hold dear. Handling your data with care is therefore not an afterthought, but a foundation. In this policy you can read which data we process, why, for how long, and which rights you have. We've written it so you can understand it even without a legal background.",
  sections: [
    {
      heading: "1. Who is responsible for your data?",
      blocks: [
        {
          type: "p",
          text: "The data controller is Wouters Yonik, trading under the names “Remoria” and “econik”, established at Neptunusstraat 91 bus 1, 2600 Antwerp (Belgium), company number 0774.952.893. You can ask privacy questions via hello@remoria.eu.",
        },
      ],
    },
    {
      heading: "2. Who does this policy apply to?",
      blocks: [
        {
          type: "p",
          text: "This policy applies to everyone whose data we process:",
        },
        {
          type: "ul",
          items: [
            "Administrators and buyers: anyone who creates or purchases a memorial;",
            "Invitees: family and friends who are invited to contribute or read along;",
            "Guests without an account: anyone who sends in photos for a memorial via a link or QR code;",
            "Professional partners: funeral directors and their staff;",
            "Funeral directors who are not partners yet and whom we contact ourselves;",
            "Website visitors: anyone who visits remoria.eu or uses the contact form or the newsletter.",
          ],
        },
      ],
    },
    {
      heading: "3. Which data do we process?",
      blocks: [
        {
          type: "ul",
          items: [
            "Account data: name, email address, language preference, login credentials;",
            "Memorial data: the name and details of the deceased, photos, videos, audio, stories, tributes and messages that users post (“Content”);",
            "Payment and invoicing data: chosen plan, payment status and invoicing details. Your card or account details are processed by our payment provider and never reach our servers;",
            "Photo book and photo print order data: delivery address and order contents when you order a printed photo book or photo prints;",
            "Partner data: business details, contact persons and billing information of partners;",
            "Communication: messages sent via the contact form, email or the newsletter subscription;",
            "Photos sent in: the photos, your name, how you knew the deceased, and your message and email address if you enter them. To prevent abuse, we also keep an unreadable code derived from your internet address and your device;",
            "Withdrawals: your name, your email address, what you are withdrawing from, for which memorial, and the time;",
            "Data of funeral directors we contact: name, address, email address, telephone number and contact person, as published on their website or in a public directory, and our notes about the contact;",
            "Technical data: limited log and security data needed to keep the platform working safely and reliably.",
          ],
        },
      ],
    },
    {
      heading: "4. What do we use your data for, and on what grounds?",
      blocks: [
        {
          type: "p",
          text: "We process data solely for the following purposes, each on a legal basis under the GDPR:",
        },
        {
          type: "ul",
          items: [
            "Providing the service (creating memorials, showing Content to invitees, processing photo books): performance of the contract;",
            "Invoicing and accounting: legal obligation;",
            "Service emails (invitations, reminders when a plan is about to expire, important changes): performance of the contract or legitimate interest;",
            "The newsletter: your consent, which you can withdraw at any time via the unsubscribe link in every email;",
            "Security and abuse prevention: legitimate interest;",
            "Showing photos sent in by guests to the administrators, who choose what is added to the memorial: legitimate interest of the family and of Remoria;",
            "Handling a withdrawal and refunding: legal obligation;",
            "Contacting funeral directors about Remoria ourselves: legitimate interest. You can object at any time and without giving a reason. A single reply is enough, and we will not write to you again;",
            "Answering questions via the contact form: legitimate interest or pre-contractual steps.",
          ],
        },
        {
          type: "p",
          text: "We never use your data for advertising, we never sell it to third parties, and we do not train any AI models with it.",
        },
      ],
    },
    {
      heading: "5. Data of deceased persons",
      blocks: [
        {
          type: "p",
          text: "The GDPR protects the data of living persons. Even so, we treat the data and images of the deceased with the same care and discretion as those of the living, out of respect for them and for those who love them. Next of kin can always contact us with questions or objections about their loved one's memorial, for example on the basis of the right to one's own image, which in Belgium rests with the next of kin for up to twenty years after death.",
        },
      ],
    },
    {
      heading: "6. Photos featuring other people",
      blocks: [
        {
          type: "p",
          text: "Anyone who posts Content featuring other (living) people who are identifiable is themselves responsible for ensuring this is allowed (see also our terms and conditions). Are you identifiable on a memorial and would you rather not be? Let us know via hello@remoria.eu; we'll review it together with the administrator and remove images where that is justified. Memorials are, incidentally, entirely private: only invitees have access, and search engines cannot read along.",
        },
      ],
    },
    {
      heading: "7. Who do we share data with?",
      blocks: [
        {
          type: "p",
          text: "We only share data with service providers we need to make Remoria work, or when the law requires us to. Below you can read who they are and what they receive. The GDPR requires us to have a data processing agreement with every provider that processes personal data on our behalf.",
        },
        {
          type: "p",
          text: "These services are needed to run the platform:",
        },
        {
          type: "defs",
          items: [
            { term: "Supabase", text: "The database and login: accounts, the details of the memorial, tributes and messages." },
            { term: "Cloudflare", text: "Storage of photos, videos, audio and the print files of photo books and photo prints. This website also runs on Cloudflare." },
            { term: "Hetzner", text: "The server the app runs on. We manage that server through xCloud." },
            { term: "Resend", text: "Sending emails: your name, your email address and the content of the email. The newsletter and the contact form also run through Resend." },
            { term: "Backblaze and GitHub", text: "The nightly backup of the database. GitHub creates and encrypts it, Backblaze keeps the encrypted copy. The photo, video and audio files are not part of it." },
            { term: "Sentry", text: "Error reports, so we can fix problems: what went wrong, on which page and in which browser. We don't send photos or cookies, and we filter out email addresses and access codes." },
            { term: "Better Stack", text: "Checks whether the platform is reachable. We don't send any user data to it." },
          ],
        },
        {
          type: "p",
          text: "These services only receive data if you use them yourself:",
        },
        {
          type: "defs",
          items: [
            { term: "Stripe", text: "When you pay: your email address, the amount and your payment details." },
            { term: "Peecho", text: "When you have a photo book or photos printed: your name, delivery address and email address, and the book or photos themselves." },
            { term: "Replicate", text: "When an administrator uses AI to sharpen, colorize or restore a photo or give it a 3D effect: that one photo." },
            { term: "Anthropic", text: "When an administrator asks AI to estimate the year of a photo: a reduced copy of that photo, and the years of birth and death of the person who died." },
            { term: "AnyChat", text: "When you open the Help & support page in the app: technical data such as the page you are on, and what you type in the chat. An AI assistant answers first." },
            { term: "Google", text: "If you choose to log in with Google, or when we speak online through Google Meet." },
            { term: "Yuki", text: "Our accounting software, for partners only: company and invoicing details." },
          ],
        },
        {
          type: "p",
          text: "AI editing never happens by itself. An administrator chooses the photos and starts the edit. We don't send names along with the photo, but the people in it are of course visible. The original is always kept. If you don't want a photo to go to an AI service, simply don't use those features: everything else keeps working.",
        },
        {
          type: "p",
          text: "If your memorial runs through a funeral home, it sees the details it entered itself, the status and figures of the memorial (such as how many memories there are), and what you share with it: the photos an administrator chooses for the farewell service and the messages you send it. It does not see the other photos, the tributes or the conversations between invitees.",
        },
      ],
    },
    {
      heading: "8. Transfers outside the European Economic Area",
      blocks: [
        {
          type: "p",
          text: "We keep the memorials themselves, meaning the database and the photos, videos and audio, in Europe. Several providers in section 7 are American companies, however, including Replicate and Anthropic for AI editing and Resend for emails. They may process data outside the European Economic Area. The GDPR only allows that with appropriate safeguards, such as the European Standard Contractual Clauses or an adequacy decision by the European Commission. If you want to know which safeguard applies to a particular service, ask us at hello@remoria.eu.",
        },
      ],
    },
    {
      heading: "9. How long do we keep your data?",
      blocks: [
        {
          type: "ul",
          items: [
            "Memorial content: for as long as the plan is active. The memorial is then archived and the Content is kept for another six months. During that time an administrator can download the photos, videos and audio, or the memorial can be extended. After that, the Content is permanently deleted. Content never disappears without notice;",
            "A photo, video, audio recording or document that you delete yourself: it immediately stops being visible in the memorial. We keep the file for another 30 days so it can be restored. After that we erase it permanently during the next daily cleanup. Anyone who already had the direct internet address of the file can still open it until then. An administrator can also permanently delete a file right away.",
            "Account data: for as long as your account exists, and afterwards for as long as needed to wind things down;",
            "Invoicing data: seven years, as required by accounting law;",
            "Newsletter data: until you unsubscribe;",
            "Contact messages: for as long as needed to handle your question;",
            "Photos sent in: what an administrator declines is erased after 30 days. What is added to the memorial stays there for as long as the other Content;",
            "Withdrawals: seven years, together with the invoicing data;",
            "Funeral directors who do not become partners: at most two years after the last contact. If you do not want any more messages, we only keep your name and email address, so that we do not write to you again;",
            "Database backups: deleted data can remain in them for a short while, until the backup itself is erased.",
          ],
        },
      ],
    },
    {
      heading: "10. How do we secure your data?",
      blocks: [
        {
          type: "p",
          text: "Memorials are private environments: access is granted through personal invitations or access codes, and connections are encrypted. We limit access to data to what is strictly necessary, and our service providers meet common security standards. No system is perfect, but we treat your memories the way we would want someone to treat ours.",
        },
      ],
    },
    {
      heading: "11. Your rights",
      blocks: [
        {
          type: "p",
          text: "You have the right to access, rectification, erasure, restriction of processing, portability of your data and to object to certain processing. Consent (such as for the newsletter) can always be withdrawn. Email us at hello@remoria.eu; we respond within the legal period of one month.",
        },
        {
          type: "p",
          text: "If you are not satisfied with how we handle your data, you can lodge a complaint with the Belgian Data Protection Authority (gegevensbeschermingsautoriteit.be). We would appreciate it if you tried to resolve it with us first.",
        },
      ],
    },
    {
      heading: "12. Cookies",
      blocks: [
        {
          type: "p",
          text: "Remoria only uses cookies and similar techniques that are necessary to make the website and the platform work, such as login sessions, your language preference and your cookie choice itself. No consent is required for these necessary cookies. We do not use advertising cookies. Only if you agree, we count through Cloudflare how many visitors our website has and which pages they view. You can change your choice at any time via \"Cookie preferences\" at the bottom of every page. On the platform we count a few events ourselves, such as a paid extension or an ordered photo book. The website's fonts are served by ourselves, so no data goes to third parties for them.",
        },
        {
          type: "p",
          text: "If you arrive through the personal link of a Remoria ambassador, we ask whether we may remember for 60 days who sent you. We only place a cookie for this if you agree. That way they receive their fee, even if you buy a memorial later. Without your consent, the code only travels along while you browse the website. When you pay in the app, or open Help & support there, we load Stripe or AnyChat. These services may set their own cookies.",
        },
        {
          type: "p",
          text: "When you book an appointment on our website, we keep what you enter in our own system, to honour the appointment and follow up afterwards. The calendar sets no cookies.",
        },
      ],
    },
    {
      heading: "13. Remoria as a processor for partners",
      blocks: [
        {
          type: "p",
          text: "When a funeral director creates a memorial for their clients, the director may, for certain data, act as data controller and Remoria as processor. In that case, we process that data according to the partner's instructions and the arrangements set out in the data processing agreement. To exercise your rights, you can always turn to us and to the partner concerned.",
        },
      ],
    },
    {
      heading: "14. Changes",
      blocks: [
        {
          type: "p",
          text: "We may amend this policy, for example when new features are added or legislation changes. The date at the top tells you when the last change took place. In the event of material changes, we will inform you actively.",
        },
      ],
    },
    {
      heading: "15. Contact",
      blocks: [
        {
          type: "p",
          text: "Questions about this policy or about your data? Email hello@remoria.eu or write to: econik · Wouters Yonik, Neptunusstraat 91 bus 1, 2600 Antwerp, Belgium.",
        },
      ],
    },
  ],
  companyLine:
    "econik · Wouters Yonik · Neptunusstraat 91 bus 1, 2600 Antwerp · VAT BE 0774.952.893",
  seeAlsoLabel: "See also",
  seeAlsoHref: "/algemene-voorwaarden",
  seeAlsoText: "Terms and Conditions",
};

export const termsEn: LegalDoc = {
  metaTitle: "Terms and Conditions · Remoria",
  metaDescription:
    "The terms and conditions for using Remoria, including special parts for professional partners, consumers, and next of kin and invitees.",
  title: "Terms and Conditions",
  brand: "Remoria",
  updated: "Last updated on 28 December 2026",
  sections: [
    {
      heading: "1. Who we are and what these Terms apply to",
      blocks: [
        {
          type: "p",
          text: "Remoria is a trade name of the sole proprietorship of Wouters Yonik, with an establishment unit under the name “econik”, established at Neptunusstraat 91 bus 1, 2600 Antwerp (Belgium), registered in the Belgian Crossroads Bank for Enterprises under company number 0774.952.893, VAT BE 0774.952.893 (hereinafter “Remoria”, “we” or “us”).",
        },
        {
          type: "p",
          text: "Remoria offers an online platform (the “Platform”) that allows memorials for deceased persons to be created and managed, and on which next of kin can share and preserve memories, photos, videos, stories and tributes.",
        },
        {
          type: "p",
          text: "These terms and conditions (the “Terms”) apply to any use of the Platform and to any agreement with Remoria. They consist of a general part (which applies to everyone) and three special parts, each aimed at a specific user:",
        },
        {
          type: "ul",
          items: [
            "Part A: for professional partners (funeral directors and other B2B customers) who purchase the Platform and offer it to their clients;",
            "Part B: for consumers who purchase a memorial directly from Remoria;",
            "Part C: for next of kin and invitees who use a memorial without entering into a paid agreement themselves, or who only pay for a renewal.",
          ],
        },
        {
          type: "p",
          text: "In the event of a conflict between the general part and a special part, the special part prevails for the user concerned.",
        },
      ],
    },
    {
      heading: "2. Definitions",
      blocks: [
        {
          type: "ul",
          items: [
            "Platform: the website, application and underlying services of Remoria, accessible via remoria.eu and its associated (sub)domains.",
            "Memorial: an individual remembrance page for a deceased person, created via the Platform.",
            "Administrator: the natural person who manages a Memorial and can invite others.",
            "Partner: a professional customer (e.g. a funeral director) who purchases the Platform and offers it to their own clients (see Part A).",
            "Consumer: a natural person who purchases directly from Remoria outside their commercial, business or professional activity (see Part B).",
            "Content: all data that users post on a Memorial, including photos, videos, audio, texts, tributes and messages.",
            "Plan: the chosen package, which determines how long a Memorial stays active and how many AI credits are included. A Plan is not a subscription: it is not renewed automatically.",
            "Renewal: a paid extension of the term of an existing Memorial.",
          ],
        },
      ],
    },
    {
      heading: "3. Formation and duration of the agreement",
      blocks: [
        {
          type: "p",
          text: "An agreement is formed when a Memorial is created and the chosen Plan is confirmed, either directly with Remoria or via a Partner. Remoria may refuse or remove an order or a Memorial if it conflicts with these Terms or with the law.",
        },
        {
          type: "p",
          text: "The Plans are offered with a fixed term (of your choice and as indicated at the time of the order, for example 4 months, 1 year or 3 years). After the term expires, the Plan can be renewed. If it is not renewed, the Memorial follows the retention and archiving procedure described in article 9.",
        },
      ],
    },
    {
      heading: "4. Prices and payment",
      blocks: [
        {
          type: "p",
          text: "The applicable prices are stated at the time of ordering. Direct purchases by Consumers are paid in advance via the offered payment methods. Invoicing to Partners takes place in accordance with Part A.",
        },
        {
          type: "p",
          text: "VAT scheme. Remoria falls under the special exemption scheme for small enterprises (article 56bis of the Belgian VAT Code). So no VAT is charged and there is no VAT to deduct. For Consumers, the price shown is always the total price. If Remoria later moves to the normal VAT regime, a Consumer pays the total price shown at the time of their order, and nothing changes for what has already been paid. For Partners, the applicable VAT is then added to the agreed purchase price.",
        },
      ],
    },
    {
      heading: "5. Withdrawal and “not satisfied, money back” within 14 days",
      blocks: [],
    },
    {
      heading: "5.1 Voluntary satisfaction guarantee",
      blocks: [
        {
          type: "p",
          text: "To keep the threshold low, Remoria offers a voluntary satisfaction guarantee: within 14 calendar days of creating the Memorial, a refund can be requested of the amount paid for that Memorial. The Memorial is then archived (see article 9), after which the Content can still be downloaded or requested back for a short period before it is permanently deleted.",
        },
        {
          type: "p",
          text: "This guarantee applies per Memorial and can be invoked only once per Memorial. It is separate from the Consumer's statutory right of withdrawal set out below, which also applies to Renewals and AI credits.",
        },
      ],
    },
    {
      heading: "5.2 The Consumer's statutory right of withdrawal",
      blocks: [
        {
          type: "p",
          text: "A Consumer who buys a Memorial, a Renewal or AI credits directly from Remoria can withdraw from that contract within 14 days after the day of purchase, without giving a reason.",
        },
        {
          type: "p",
          text: "There are three ways to do so:",
        },
        {
          type: "ul",
          items: [
            "via the page “Withdraw from the contract here” at app.remoria.eu/herroepen. Remoria then immediately sends an acknowledgement of receipt by email, stating the date and time;",
            "by email to hello@remoria.eu, clearly stating that the Consumer is withdrawing from the contract;",
            "using the model form in article 5.5. That form is not mandatory.",
          ],
        },
        {
          type: "p",
          text: "The Consumer is on time if the statement is sent before the 14 days have passed. Remoria refunds within 14 days of receiving the statement, using the same means of payment as for the purchase and at no cost, unless the Consumer expressly agrees to another method.",
        },
        {
          type: "p",
          text: "A Memorial, a Renewal and AI credits are available right after payment. Before paying, the Consumer therefore expressly asks Remoria to start immediately. That request does not end the right of withdrawal. In the event of withdrawal, Remoria also does not charge for the days on which the Memorial was already used.",
        },
      ],
    },
    {
      heading: "5.3 Consequences of withdrawal",
      blocks: [
        {
          type: "ul",
          items: [
            "Memorial: Remoria refunds the full amount. The Memorial is archived (see article 9).",
            "Renewal: Remoria refunds the full amount. The Memorial goes back to the end date it had before the Renewal. AI credits that were given as a gift with the Renewal and have not been used yet lapse.",
            "AI credits: Remoria refunds the credits that have not been used yet. An edit carried out with credits has been fully delivered at the Consumer's request. The right of withdrawal no longer applies to those credits.",
          ],
        },
      ],
    },
    {
      heading: "5.4 Photo books and photo prints",
      blocks: [
        {
          type: "p",
          text: "Photo books and photo prints are made to order, according to the Consumer's choices. The statutory right of withdrawal in article 5.2 does not apply to such personalised products. The voluntary satisfaction guarantee in article 5.1 does not apply to them either. The Consumer expressly confirms this before payment.",
        },
        {
          type: "p",
          text: "If an order arrives damaged or misprinted, or does not arrive, the Consumer reports this to Remoria as soon as possible, preferably within 14 days and with a photo. Remoria will then have the order reprinted free of charge or refund it. The Consumer's statutory rights in the event of defective or non-conforming products remain fully applicable.",
        },
      ],
    },
    {
      heading: "5.5 Model withdrawal form",
      blocks: [
        {
          type: "p",
          text: "You only need to complete and return this form if you wish to withdraw from the contract.",
        },
        {
          type: "p",
          text: "To: Wouters Yonik (Remoria), Neptunusstraat 91 bus 1, 2600 Antwerp, Belgium, hello@remoria.eu",
        },
        {
          type: "p",
          text: "I hereby give notice that I withdraw from our contract for the following purchase:",
        },
        {
          type: "ul",
          items: [
            "what you bought (Memorial, Renewal or AI credits) and for which Memorial;",
            "ordered on (date);",
            "your name;",
            "your address;",
            "your signature (only if you send this form on paper);",
            "date.",
          ],
        },
      ],
    },
    {
      heading: "6. Use of the Platform and rules of conduct",
      blocks: [
        {
          type: "p",
          text: "Users undertake to use the Platform respectfully, in keeping with its nature as a place of remembrance. It is not permitted to:",
        },
        {
          type: "ul",
          items: [
            "post unlawful, offensive, hateful, threatening or otherwise inappropriate Content;",
            "post Content that infringes the rights of third parties, including copyrights, image rights or privacy;",
            "use the Memorial or the Platform for commercial, misleading or fraudulent purposes;",
            "disrupt or circumvent the technical operation or security of the Platform.",
          ],
        },
        {
          type: "p",
          text: "Remoria may remove Content that breaches these rules and, in serious cases, restrict or terminate access to a Memorial. Remoria does not carry out any prior supervision of Content, but acts upon a report or finding.",
        },
      ],
    },
    {
      heading: "7. Content, ownership and licences",
      blocks: [
        {
          type: "p",
          text: "The user retains all rights to the Content they post. The user declares that they have the necessary rights and permissions to post and share that Content, in particular where other people are identifiable in it.",
        },
        {
          type: "p",
          text: "The user grants Remoria a limited, non-exclusive licence to host, display and technically process the Content, solely for the purpose of providing the service. Remoria does not use the Content for other purposes and does not sell it to third parties.",
        },
        {
          type: "p",
          text: "The Platform itself, including the software, the design, the brand name and the logo, remains the property of Remoria and may not be copied or reused without permission.",
        },
      ],
    },
    {
      heading: "8. Protection of personal data (GDPR)",
      blocks: [
        {
          type: "p",
          text: "Remoria processes personal data in accordance with the General Data Protection Regulation (GDPR) and Belgian privacy legislation. A separate Privacy Policy describes which data are processed, for what purpose and for how long.",
        },
        {
          type: "p",
          text: "Allocation of roles. For the data of its own customers and users, Remoria acts as data controller. When Remoria processes Content via a Partner that is supplied by that Partner's clients, Remoria and the Partner may act as processor and data controller respectively; in that case, the data processing agreement in Part A applies.",
        },
        {
          type: "p",
          text: "Users can exercise their statutory rights (access, rectification, erasure, restriction, portability and objection) via the contact details at the bottom of these Terms.",
        },
      ],
    },
    {
      heading: "9. Retention, archiving and deletion",
      blocks: [
        {
          type: "p",
          text: "For as long as a Plan is active, the Memorial remains accessible. After the Plan expires without renewal, or after a refund under article 5, the Memorial is archived: it is then no longer publicly accessible, but the Content is kept for another six months. During that period the Administrator can download the photos, videos and audio, or the Memorial can be made active again with a Renewal of at least three months. After that period, the Content is permanently deleted.",
        },
        {
          type: "p",
          text: "Remoria deliberately applies this phased approach: given the sensitive nature of remembrance content, Content is never deleted abruptly or without notice.",
        },
      ],
    },
    {
      heading: "10. Availability and maintenance",
      blocks: [
        {
          type: "p",
          text: "Remoria strives for high availability of the Platform, but cannot guarantee uninterrupted or error-free operation. Maintenance, updates or technical failures may temporarily limit the service. Remoria makes every effort to keep inconvenience to a minimum and, where possible, to announce planned maintenance in advance.",
        },
        {
          type: "p",
          text: "If a technical failure makes the Platform unavailable for more than 24 consecutive hours, Remoria will extend the term of the affected active Memorials free of charge by at least the duration of the interruption.",
        },
        {
          type: "p",
          text: "Should unforeseen circumstances ever require Remoria to end the service, it will notify Administrators and Partners by email at least three months in advance, to the extent this is reasonably within its control. During that period the Content is retained and every Administrator can download the photos, videos and audio of their Memorial.",
        },
      ],
    },
    {
      heading: "11. Liability",
      blocks: [
        {
          type: "p",
          text: "Remoria provides the Platform with due care. Except in the event of intent, gross negligence or failure to perform one of its essential obligations, Remoria's liability is limited to the amount paid for the Memorial concerned in the twelve months preceding the damaging event. Remoria is not liable for indirect damage, consequential damage, loss of data caused by the user, or for Content posted by users.",
        },
        {
          type: "p",
          text: "Nothing in these Terms limits liability that cannot be excluded under mandatory law, including liability for death or personal injury caused by a fault of Remoria, and the mandatory rights of Consumers.",
        },
      ],
    },
    {
      heading: "12. Amendment of the Terms",
      blocks: [
        {
          type: "p",
          text: "Remoria may amend these Terms, for example when new features are added or legislation changes. Material changes are communicated in advance. The version in force at the time of the order remains applicable to that order, unless a change is legally required.",
        },
      ],
    },
    {
      heading: "13. Applicable law and competent court",
      blocks: [
        {
          type: "p",
          text: "These Terms are governed by Belgian law. Disputes are preferably settled by mutual agreement. If no amicable solution can be found, the courts of the judicial district of Antwerp have jurisdiction, without prejudice to the mandatory provisions that give a Consumer the right to bring the matter before the court of their place of residence. If a Consumer and Remoria cannot find a solution together, the Consumer can also turn to the Belgian Consumer Mediation Service (consumerombudsman.be).",
        },
      ],
    },
    {
      heading: "Part A: Special terms for professional partners (B2B)",
      blocks: [],
    },
    {
      heading: "A.1 Subject matter",
      blocks: [
        {
          type: "p",
          text: "These provisions apply between Remoria and professional Partners who purchase the Platform in order to offer it to their clients (next of kin) as part of their own services. The Partner acts within the scope of its professional activity; the consumer provisions of Part B do not apply to the Partner.",
        },
      ],
    },
    {
      heading: "A.2 Purchase, prices and monthly invoicing",
      blocks: [
        {
          type: "p",
          text: "The Partner purchases Plans at the agreed purchase prices (excluding VAT) and offers them to its clients at a retail price determined by the Partner. The difference constitutes the Partner's margin.",
        },
        {
          type: "p",
          text: "Remoria invoices the Memorials and Renewals created by the Partner in a calendar month via a consolidated invoice, issued in the first days of the following month. Each invoice line states the date, the subdomain and the chosen Plan. Invoices are payable within the term stated on the invoice.",
        },
      ],
    },
    {
      heading: "A.2bis Start period for new Partners",
      blocks: [
        {
          type: "p",
          text: "Remoria can grant a new Partner a start period. During the start period the Partner pays no purchase price for Memorials with the Gather together Plan (4 months). Unless agreed otherwise, the start period lasts three months and covers no more than 30 Memorials. The end date and the maximum are shown in the partner portal.",
        },
        {
          type: "p",
          text: "Longer Plans are invoiced at the regular purchase price, also during the start period. The start period ends on the end date, or earlier if the maximum has been reached. After that, the regular purchase prices apply to new Memorials. No purchase price is charged afterwards for Memorials created at no cost during the start period. The start period does not oblige the Partner to purchase Memorials afterwards.",
        },
      ],
    },
    {
      heading: "A.2ter Credit on Renewals",
      blocks: [
        {
          type: "p",
          text: "When a Consumer purchases a Renewal directly from Remoria for a Memorial created by the Partner, the Partner receives a credit of 15% of the amount paid, excluding VAT. The same applies when the Consumer reopens the Memorial or moves to a longer Plan. Photo books and AI credits do not earn this credit.",
        },
        {
          type: "p",
          text: "The credit is a discount on the Partner's own purchases. Remoria deducts it from the next consolidated invoice, up to the amount of that invoice. Any remainder stays available for later purchases. The credit is not paid out in money, and the Partner does not need to send an invoice for it. If Remoria refunds the Consumer, the credit on that payment is cancelled; if it has already been deducted, it is taken off the next credit. The credit balance is shown in the partner portal.",
        },
      ],
    },
    {
      heading: "A.3 Satisfaction guarantee via the Partner (14 days)",
      blocks: [
        {
          type: "p",
          text: "If a client of the Partner wishes to withdraw from the purchase within 14 calendar days of creating the Memorial, this is handled via the Partner. The Partner reports this to Remoria; Remoria then archives the Memorial concerned and does not charge the amount for that Memorial, or refunds it if it has already been invoiced. The Partner arranges the relationship with its own client. This arrangement does not apply to Renewals. If a Consumer pays for a Renewal at Remoria themselves, article 5.2 applies.",
        },
      ],
    },
    {
      heading: "A.4 Obligations of the Partner",
      blocks: [
        {
          type: "ul",
          items: [
            "the Partner provides correct and complete business details, including its company number, for the purpose of valid invoicing;",
            "the Partner correctly informs its clients about the service, the price and these Terms;",
            "the Partner uses Remoria's brand name and materials only as permitted and in accordance with any brand guidelines;",
            "the Partner is responsible for the lawful supply of its clients' data.",
          ],
        },
      ],
    },
    {
      heading: "A.5 Data processing between the Partner and Remoria",
      blocks: [
        {
          type: "p",
          text: "Where Remoria processes personal data on behalf of the Partner in performing the service, it does so as a processor within the meaning of the GDPR, according to the Partner's documented instructions and solely for the purpose of providing the service. To this end, the parties conclude a data processing agreement which, in the event of a conflict regarding data processing, prevails over these Terms.",
        },
      ],
    },
    {
      heading: "Part B: Special terms for consumers (direct purchase)",
      blocks: [],
    },
    {
      heading: "B.1 Application",
      blocks: [
        {
          type: "p",
          text: "These provisions apply when a Consumer purchases a Memorial or a Renewal directly from Remoria, that is, not via a Partner. They supplement the general part and provide the protection that applies mandatorily to consumers.",
        },
      ],
    },
    {
      heading: "B.2 Satisfaction guarantee, withdrawal and renewals",
      blocks: [
        {
          type: "p",
          text: "The voluntary 14-day satisfaction guarantee (article 5.1) applies in full to the Consumer when creating a Memorial. In addition, for a Memorial, a Renewal and AI credits the Consumer has the statutory right of withdrawal of article 5.2, with the consequences set out in article 5.3.",
        },
      ],
    },
    {
      heading: "B.3 Legal guarantee and complaints",
      blocks: [
        {
          type: "p",
          text: "The Consumer enjoys the statutory guarantees in the event of non-conforming delivery. Complaints can be addressed to the contact details at the bottom. Remoria strives to handle complaints quickly and reasonably.",
        },
      ],
    },
    {
      heading: "Part C: Terms for next of kin and invitees",
      blocks: [],
    },
    {
      heading: "C.1 Use without your own purchase",
      blocks: [
        {
          type: "p",
          text: "Next of kin and invitees who are invited by an Administrator to view or contribute to a Memorial use the Platform without entering into a paid agreement themselves. Their use is governed by the general part and this Part C.",
        },
      ],
    },
    {
      heading: "C.2 Payment of a Renewal by an invitee",
      blocks: [
        {
          type: "p",
          text: "A relative or invitee who did not purchase the Memorial themselves may nonetheless choose to pay for a Renewal in order to keep the Memorial available for longer. Such a Renewal takes effect as soon as it is paid. The person who paid can withdraw from it within 14 days in accordance with article 5.2 and then receives a full refund. The voluntary satisfaction guarantee of article 5.1 does not apply to Renewals.",
        },
      ],
    },
    {
      heading: "C.3 Contributions and respectful use",
      blocks: [
        {
          type: "p",
          text: "Anyone who adds Content to a Memorial declares that they are entitled to do so and that they comply with the rules of conduct in article 6. The Administrator of the Memorial can manage, organize or remove contributions. Remoria can remove Content that breaches the rules of conduct or the law.",
        },
      ],
    },
    {
      heading: "C.4 Data of invitees",
      blocks: [
        {
          type: "p",
          text: "Remoria processes the data of invitees solely to enable access to and the operation of the Memorial, in accordance with article 8 and the Privacy Policy.",
        },
      ],
    },
    {
      heading: "14. Contact",
      blocks: [
        {
          type: "p",
          text: "Questions about these Terms or about your data? Contact us via the contact form on remoria.eu, or in writing: econik · Wouters Yonik, Neptunusstraat 91 bus 1, 2600 Antwerp, Belgium.",
        },
      ],
    },
  ],
  companyLine:
    "econik · Wouters Yonik · Neptunusstraat 91 bus 1, 2600 Antwerp · VAT BE 0774.952.893",
  seeAlsoLabel: "See also",
  seeAlsoHref: "/privacy",
  seeAlsoText: "Privacy Policy",
};
