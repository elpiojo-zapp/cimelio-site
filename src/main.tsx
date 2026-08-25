import { createRoot } from "react-dom/client";
import { useEffect, useState, type ReactNode } from "react";
import "./site.css";

type Language = "it" | "en" | "fr" | "es" | "de";
type Section = { heading: string; paragraphs: string[] };

type SiteCopy = {
  languageLabel: string;
  nav: { support: string; privacy: string; terms: string };
  footer: string;
  home: {
    eyebrow: string;
    title: string;
    intro: string;
    contact: string;
    howItWorks: string;
    principlesLabel: string;
    principles: Array<{ title: string; body: string }>;
    stepsEyebrow: string;
    stepsTitle: string;
    steps: Array<{ title: string; body: string }>;
    supportEyebrow: string;
    supportTitle: string;
    supportBody: string;
  };
  support: {
    eyebrow: string;
    title: string;
    intro: string;
    cards: Array<{ title: string; body: string }>;
  };
  privacy: {
    eyebrow: string;
    title: string;
    updated: string;
    italianReference?: string;
    ownerHeading: string;
    ownerBefore: string;
    ownerAfter: string;
    sections: Section[];
  };
  terms: {
    eyebrow: string;
    title: string;
    updated: string;
    italianReference?: string;
    sections: Section[];
  };
};

const languageOptions: Array<{ code: Language; label: string }> = [
  { code: "it", label: "🇮🇹 Italiano" },
  { code: "en", label: "🇬🇧 English" },
  { code: "fr", label: "🇫🇷 Français" },
  { code: "es", label: "🇪🇸 Español" },
  { code: "de", label: "🇩🇪 Deutsch" },
];

const copy: Record<Language, SiteCopy> = {
  it: {
    languageLabel: "Lingua",
    nav: { support: "Supporto", privacy: "Privacy", terms: "Termini" },
    footer: "© 2026 Cimelio. Un archivio personale, locale per impostazione predefinita.",
    home: {
      eyebrow: "Cimelio",
      title: "La tua memoria, sul tuo dispositivo.",
      intro: "Salva ciò che conta per ritrovarlo quando serve: link, testi, immagini, PDF e note. Cimelio parte dal locale, non dal cloud.",
      contact: "Contatta il supporto",
      howItWorks: "Come funziona",
      principlesLabel: "Principi di Cimelio",
      principles: [
        { title: "Locale per impostazione predefinita", body: "L'archivio vive sul dispositivo su cui usi Cimelio. Non è un servizio di sincronizzazione tra telefono e computer." },
        { title: "Portabilità sotto il tuo controllo", body: "Puoi esportare una copia cifrata del tuo archivio. La passphrase non viene conservata da Cimelio." },
        { title: "Ricerca locale, controllo tuo", body: "Cerca tra i contenuti e nel testo riconosciuto direttamente sul dispositivo. I tuoi file non vengono inviati a servizi esterni per questa ricerca." },
      ],
      stepsEyebrow: "Come funziona",
      stepsTitle: "Raccogli. Ritrova. Conserva.",
      steps: [
        { title: "Salva ciò che vuoi ricordare.", body: "Aggiungi un link, un testo, un'immagine, un PDF o una nota: lo ritroverai quando ti serve." },
        { title: "Annota il contesto.", body: "Titoli e note ti aiutano a ricordare perché una cosa era importante." },
        { title: "Ritrova in seguito.", body: "Cerca fra i contenuti e il testo riconosciuto localmente, quando ne hai davvero bisogno." },
      ],
      supportEyebrow: "Hai bisogno di aiuto?",
      supportTitle: "Scrivici direttamente.",
      supportBody: "Per assistenza, segnalazioni o feedback sul prodotto, usa l'indirizzo ufficiale di Cimelio.",
    },
    support: {
      eyebrow: "Supporto",
      title: "Come possiamo aiutarti?",
      intro: "Per assistenza, problemi tecnici o idee sul prodotto, scrivi all'indirizzo ufficiale di Cimelio. Più ci racconti cosa stavi facendo, più sarà semplice aiutarti.",
      cards: [
        { title: "Un problema con l'app", body: "Indica cosa stavi facendo, cosa è successo e, se puoi, il modello del telefono e la versione dell'app. Uno screenshot con i dati sensibili oscurati può essere utile." },
        { title: "Archivio, backup e passphrase", body: "Il supporto non può vedere o recuperare contenuti salvati solo sul tuo dispositivo e non può recuperare la passphrase di un backup. Conservala in un luogo sicuro." },
        { title: "Idee e feedback", body: "Cimelio è in evoluzione. Raccontaci cosa vorresti trovare, cosa risulta poco chiaro o quale attività dovrebbe richiedere meno passaggi." },
      ],
    },
    privacy: {
      eyebrow: "Privacy",
      title: "I tuoi dati, in breve",
      updated: "Ultimo aggiornamento: 24 agosto 2026",
      ownerHeading: "Titolare e contatto privacy",
      ownerBefore: "Il titolare del trattamento è",
      ownerAfter: "persona fisica. Per domande sulla privacy, per esercitare i tuoi diritti o per ricevere assistenza puoi scrivere a",
      sections: [
        { heading: "In breve", paragraphs: ["Cimelio è progettato per conservare l'archivio personale sul dispositivo dell'utente. Non crea un account Cimelio e non offre sincronizzazione automatica fra dispositivi. Questa informativa distingue l'app, il sito e i messaggi inviati volontariamente al supporto."] },
        { heading: "Dati trattati nell'app", paragraphs: ["I contenuti che scegli di aggiungere — come testo, link, immagini, PDF, testo riconosciuto e note — sono salvati localmente sul dispositivo. Lo stesso vale per le preferenze dell'app e le rappresentazioni necessarie alla ricerca locale.", "Puoi esportare un backup cifrato in un file da te scelto. La passphrase non viene inviata né conservata da Cimelio: se la perdi, il backup non potrà essere recuperato da noi."] },
        { heading: "Ricerca intelligente", paragraphs: ["La ricerca classica funziona localmente. Se una versione dell'app offrirà una ricerca intelligente basata su un servizio esterno, l'attivazione richiederà una comunicazione chiara nell'app prima dell'invio del testo necessario. I file originali restano sul dispositivo. L'informativa sarà aggiornata con il fornitore, le categorie di dati, i tempi di conservazione e le eventuali garanzie per trasferimenti internazionali prima del rilascio di quella funzione."] },
        { heading: "Finalità e base giuridica", paragraphs: ["I contenuti che restano esclusivamente sul dispositivo non vengono trattati da noi. Per i messaggi di supporto, trattiamo i dati per rispondere alla richiesta e gestire l'assistenza: la base giuridica è l'esecuzione di misure precontrattuali o del servizio richiesto dall'utente. Trattiamo inoltre i messaggi quando necessario per sicurezza e prevenzione di abusi, sulla base del nostro legittimo interesse."] },
        { heading: "Fornitori e destinatari", paragraphs: ["Per il servizio email utilizziamo Aruba S.p.A. Quando il sito sarà pubblicato, sarà ospitato tramite GitHub Pages. Questi fornitori possono trattare dati tecnici strettamente necessari al funzionamento delle rispettive infrastrutture, come indirizzi IP e registri tecnici, secondo le loro informative e gli accordi applicabili. Non vendiamo né comunichiamo i contenuti del tuo archivio personale a fini pubblicitari."] },
        { heading: "Sito e cookie", paragraphs: ["Il sito pubblico sarà statico e non usa moduli di registrazione, pubblicità comportamentale o strumenti di analisi proprietari. Non sono previsti cookie di profilazione. Il gestore dell'hosting e i fornitori di DNS possono trattare dati tecnici di connessione, come previsto dalle rispettive informative."] },
        { heading: "Supporto via email", paragraphs: ["Quando scrivi a support@cimelio.app, trattiamo il tuo indirizzo email e il contenuto del messaggio per rispondere, gestire segnalazioni e prevenire abusi. Conserviamo i messaggi fino a 12 mesi dalla chiusura della richiesta, salvo che sia necessario conservarli più a lungo per una segnalazione ancora aperta, sicurezza, prevenzione di abusi o obblighi di legge."] },
        { heading: "I tuoi diritti", paragraphs: ["Nei casi previsti dalla normativa applicabile, puoi chiedere accesso, rettifica, cancellazione, limitazione, opposizione e portabilità dei dati trattati dal titolare. Puoi anche proporre reclamo al Garante per la protezione dei dati personali. Per l'archivio che resta solo sul tuo dispositivo, hai il controllo diretto tramite le funzioni dell'app e le impostazioni del dispositivo."] },
      ],
    },
    terms: {
      eyebrow: "Termini",
      title: "Usare Cimelio",
      updated: "Ultimo aggiornamento: 24 agosto 2026",
      sections: [
        { heading: "Oggetto", paragraphs: ["Cimelio è uno strumento offerto da Antonio Di Tommaso per organizzare contenuti che scegli di salvare sul tuo dispositivo. L'app è in evoluzione e alcune funzioni possono variare prima di un rilascio pubblico."] },
        { heading: "Uso del servizio", paragraphs: ["Sei responsabile dei contenuti che aggiungi, del rispetto dei diritti di terzi e della custodia del tuo dispositivo. Non usare Cimelio per attività illecite o per archiviare contenuti per cui non disponi delle necessarie autorizzazioni."] },
        { heading: "Dati, backup e passphrase", paragraphs: ["L'archivio è locale al dispositivo. Un backup esportato è protetto dalla passphrase scelta dall'utente: Cimelio non la conosce e non può recuperarla. Mantieni copie e passphrase in modo sicuro. Il ripristino è progettato per proteggere i dati esistenti e può richiedere un archivio vuoto."] },
        { heading: "Nessuna sincronizzazione automatica", paragraphs: ["Cimelio non sincronizza automaticamente l'archivio fra telefono, computer o altri dispositivi. Eventuali versioni per dispositivi diversi restano archivi locali separati, salvo che una futura funzione esplicita comunichi diversamente."] },
        { heading: "Disponibilità e modifiche", paragraphs: ["Possiamo aggiornare l'app, il sito e questi termini per ragioni tecniche, di sicurezza o di conformità. Prima del rilascio pubblico saranno confermati la legge applicabile, il foro competente quando ammesso e la data di efficacia dei termini."] },
        { heading: "Contatti", paragraphs: ["Per domande sui termini o sul prodotto, scrivi a support@cimelio.app."] },
      ],
    },
  },
  en: {
    languageLabel: "Language",
    nav: { support: "Support", privacy: "Privacy", terms: "Terms" },
    footer: "© 2026 Cimelio. A personal archive, local by default.",
    home: {
      eyebrow: "Cimelio",
      title: "Your memory, on your device.",
      intro: "Save what matters so you can find it when you need it: links, text, images, PDFs and notes. Cimelio starts locally, not in the cloud.",
      contact: "Contact support",
      howItWorks: "How it works",
      principlesLabel: "Cimelio principles",
      principles: [
        { title: "Local by default", body: "Your archive lives on the device where you use Cimelio. It is not a synchronization service between phone and computer." },
        { title: "Portability under your control", body: "You can export an encrypted copy of your archive. Cimelio does not keep your passphrase." },
        { title: "Local search, your control", body: "Search through your content and recognized text directly on your device. Your files are not sent to external services for this search." },
      ],
      stepsEyebrow: "How it works",
      stepsTitle: "Collect. Find. Keep.",
      steps: [
        { title: "Save what you want to remember.", body: "Add a link, text, image, PDF or note, then find it again when you need it." },
        { title: "Add context.", body: "Titles and notes help you remember why something mattered." },
        { title: "Find it later.", body: "Search through your content and locally recognized text when you actually need it." },
      ],
      supportEyebrow: "Need help?",
      supportTitle: "Write to us directly.",
      supportBody: "For support, reports or product feedback, use Cimelio's official address.",
    },
    support: {
      eyebrow: "Support",
      title: "How can we help?",
      intro: "For support, technical issues or product ideas, write to Cimelio's official address. The more you can tell us about what you were doing, the easier it is to help.",
      cards: [
        { title: "A problem in the app", body: "Tell us what you were doing and what happened. If possible, include your phone model and app version. A screenshot with sensitive information hidden can help." },
        { title: "Archive, backup and passphrase", body: "Support cannot see or recover content stored only on your device, and cannot recover a backup passphrase. Keep it somewhere safe." },
        { title: "Ideas and feedback", body: "Cimelio is evolving. Tell us what you would like to find, what feels unclear or which activity should take fewer steps." },
      ],
    },
    privacy: {
      eyebrow: "Privacy",
      title: "Your data, at a glance",
      updated: "Last updated: 24 August 2026",
      italianReference: "The Italian version is the reference text for this privacy policy.",
      ownerHeading: "Controller and privacy contact",
      ownerBefore: "The data controller is",
      ownerAfter: "an individual. For privacy questions, to exercise your rights or to receive support, write to",
      sections: [
        { heading: "At a glance", paragraphs: ["Cimelio is designed to keep your personal archive on your device. It does not create a Cimelio account and does not provide automatic synchronization between devices. This policy distinguishes the app, the website and messages voluntarily sent to support."] },
        { heading: "Data handled in the app", paragraphs: ["Content you choose to add — such as text, links, images, PDFs, recognized text and notes — is stored locally on your device. The same applies to app preferences and representations needed for local search.", "You can export an encrypted backup to a file you choose. Your passphrase is neither sent to nor stored by Cimelio: if you lose it, we cannot recover the backup."] },
        { heading: "Smart search", paragraphs: ["Classic search works locally. If a version of the app offers smart search based on an external service, it will require a clear in-app explanation before the necessary text is sent. Original files remain on the device. Before that feature is released, this policy will be updated with the provider, data categories, retention periods and any safeguards for international transfers."] },
        { heading: "Purposes and legal basis", paragraphs: ["Content that remains exclusively on your device is not processed by us. For support messages, we process data to answer your request and provide assistance, based on steps requested before a contract or on the requested service. We also process messages when necessary for security and abuse prevention, based on our legitimate interest."] },
        { heading: "Providers and recipients", paragraphs: ["We use Aruba S.p.A. for email. Once published, the website will be hosted through GitHub Pages. These providers may process technical data needed to operate their infrastructure, such as IP addresses and technical logs, under their policies and applicable agreements. We do not sell or disclose the content of your personal archive for advertising purposes."] },
        { heading: "Website and cookies", paragraphs: ["The public website will be static and does not use registration forms, behavioural advertising or proprietary analytics. No profiling cookies are planned. The hosting operator and DNS providers may process technical connection data as described in their own policies."] },
        { heading: "Email support", paragraphs: ["When you write to support@cimelio.app, we process your email address and the message content to reply, handle reports and prevent abuse. We keep messages for up to 12 months after a request is closed, unless longer retention is necessary for an open report, security, abuse prevention or legal obligations."] },
        { heading: "Your rights", paragraphs: ["Where applicable law provides, you may request access, rectification, erasure, restriction, objection and portability of data processed by the controller. You may also lodge a complaint with the Italian data protection authority. For the archive that remains only on your device, you retain direct control through the app and device settings."] },
      ],
    },
    terms: {
      eyebrow: "Terms",
      title: "Using Cimelio",
      updated: "Last updated: 24 August 2026",
      italianReference: "The Italian version is the reference text for these terms.",
      sections: [
        { heading: "Purpose", paragraphs: ["Cimelio is a tool offered by Antonio Di Tommaso to organize content you choose to save on your device. The app is evolving and some features may change before public release."] },
        { heading: "Using the service", paragraphs: ["You are responsible for the content you add, for respecting third-party rights and for keeping your device safe. Do not use Cimelio for unlawful activities or to store content for which you lack the necessary authorization."] },
        { heading: "Data, backups and passphrase", paragraphs: ["The archive is local to the device. An exported backup is protected by the passphrase you choose: Cimelio does not know it and cannot recover it. Keep copies and passphrases safely. Restore is designed to protect existing data and may require an empty archive."] },
        { heading: "No automatic synchronization", paragraphs: ["Cimelio does not automatically synchronize your archive between phone, computer or other devices. Versions for different devices remain separate local archives unless a future feature explicitly states otherwise."] },
        { heading: "Availability and changes", paragraphs: ["We may update the app, the website and these terms for technical, security or compliance reasons. Before public release, the applicable law, competent court where permitted and effective date of these terms will be confirmed."] },
        { heading: "Contact", paragraphs: ["For questions about the terms or the product, write to support@cimelio.app."] },
      ],
    },
  },
  fr: {
    languageLabel: "Langue",
    nav: { support: "Assistance", privacy: "Confidentialité", terms: "Conditions" },
    footer: "© 2026 Cimelio. Une archive personnelle, locale par défaut.",
    home: {
      eyebrow: "Cimelio",
      title: "Votre mémoire, sur votre appareil.",
      intro: "Enregistrez ce qui compte pour le retrouver lorsque vous en avez besoin : liens, textes, images, PDF et notes. Cimelio commence en local, pas dans le cloud.",
      contact: "Contacter l'assistance",
      howItWorks: "Comment ça marche",
      principlesLabel: "Principes de Cimelio",
      principles: [
        { title: "Local par défaut", body: "Votre archive vit sur l'appareil où vous utilisez Cimelio. Ce n'est pas un service de synchronisation entre téléphone et ordinateur." },
        { title: "Portabilité sous votre contrôle", body: "Vous pouvez exporter une copie chiffrée de votre archive. Cimelio ne conserve pas votre phrase secrète." },
        { title: "Recherche locale, sous votre contrôle", body: "Recherchez dans vos contenus et le texte reconnu directement sur votre appareil. Vos fichiers ne sont pas envoyés à des services externes pour cette recherche." },
      ],
      stepsEyebrow: "Comment ça marche",
      stepsTitle: "Collectez. Retrouvez. Conservez.",
      steps: [
        { title: "Enregistrez ce que vous voulez retenir.", body: "Ajoutez un lien, un texte, une image, un PDF ou une note : vous le retrouverez quand vous en aurez besoin." },
        { title: "Ajoutez du contexte.", body: "Les titres et les notes vous aident à vous rappeler pourquoi quelque chose comptait." },
        { title: "Retrouvez-le plus tard.", body: "Recherchez dans vos contenus et dans le texte reconnu localement lorsque vous en avez réellement besoin." },
      ],
      supportEyebrow: "Besoin d'aide ?",
      supportTitle: "Écrivez-nous directement.",
      supportBody: "Pour l'assistance, les signalements ou les retours produit, utilisez l'adresse officielle de Cimelio.",
    },
    support: {
      eyebrow: "Assistance",
      title: "Comment pouvons-nous vous aider ?",
      intro: "Pour une aide, un problème technique ou une idée de produit, écrivez à l'adresse officielle de Cimelio. Plus vous décrivez ce que vous faisiez, plus il sera facile de vous aider.",
      cards: [
        { title: "Un problème dans l'application", body: "Indiquez ce que vous faisiez et ce qui s'est passé. Si possible, ajoutez le modèle du téléphone et la version de l'application. Une capture masquant les données sensibles peut aider." },
        { title: "Archive, sauvegarde et phrase secrète", body: "L'assistance ne peut ni voir ni récupérer un contenu stocké uniquement sur votre appareil, ni récupérer une phrase secrète de sauvegarde. Conservez-la en lieu sûr." },
        { title: "Idées et retours", body: "Cimelio évolue. Dites-nous ce que vous aimeriez retrouver, ce qui manque de clarté ou quelle action devrait demander moins d'étapes." },
      ],
    },
    privacy: {
      eyebrow: "Confidentialité",
      title: "Vos données, en bref",
      updated: "Dernière mise à jour : 24 août 2026",
      italianReference: "La version italienne est le texte de référence de cette politique de confidentialité.",
      ownerHeading: "Responsable du traitement et contact confidentialité",
      ownerBefore: "Le responsable du traitement est",
      ownerAfter: "personne physique. Pour toute question de confidentialité, pour exercer vos droits ou obtenir de l'aide, écrivez à",
      sections: [
        { heading: "En bref", paragraphs: ["Cimelio est conçu pour conserver votre archive personnelle sur votre appareil. Il ne crée pas de compte Cimelio et n'offre pas de synchronisation automatique entre appareils. Cette politique distingue l'application, le site et les messages envoyés volontairement à l'assistance."] },
        { heading: "Données traitées dans l'application", paragraphs: ["Les contenus que vous choisissez d'ajouter — textes, liens, images, PDF, texte reconnu et notes — sont stockés localement sur votre appareil. Il en va de même pour les préférences de l'application et les représentations nécessaires à la recherche locale.", "Vous pouvez exporter une sauvegarde chiffrée vers un fichier de votre choix. Votre phrase secrète n'est ni envoyée ni conservée par Cimelio : si vous la perdez, nous ne pouvons pas récupérer la sauvegarde."] },
        { heading: "Recherche intelligente", paragraphs: ["La recherche classique fonctionne localement. Si une version de l'application propose une recherche intelligente fondée sur un service externe, une explication claire sera affichée dans l'application avant l'envoi du texte nécessaire. Les fichiers originaux restent sur l'appareil. Cette politique sera mise à jour avant la sortie de cette fonction avec le fournisseur, les catégories de données, les durées de conservation et les garanties éventuelles pour les transferts internationaux."] },
        { heading: "Finalités et base juridique", paragraphs: ["Les contenus qui restent exclusivement sur votre appareil ne sont pas traités par nous. Pour les messages d'assistance, nous traitons les données afin de répondre à votre demande et de fournir l'assistance, sur la base de mesures précontractuelles ou du service demandé. Nous traitons également les messages si nécessaire pour la sécurité et la prévention des abus, sur la base de notre intérêt légitime."] },
        { heading: "Fournisseurs et destinataires", paragraphs: ["Nous utilisons Aruba S.p.A. pour le courrier électronique. Une fois publié, le site sera hébergé via GitHub Pages. Ces fournisseurs peuvent traiter les données techniques nécessaires au fonctionnement de leur infrastructure, telles que les adresses IP et journaux techniques, selon leurs politiques et accords applicables. Nous ne vendons ni ne communiquons le contenu de votre archive personnelle à des fins publicitaires."] },
        { heading: "Site et cookies", paragraphs: ["Le site public sera statique et n'utilise ni formulaires d'inscription, ni publicité comportementale, ni outil d'analyse propriétaire. Aucun cookie de profilage n'est prévu. L'hébergeur et les fournisseurs DNS peuvent traiter des données techniques de connexion selon leurs propres politiques."] },
        { heading: "Assistance par e-mail", paragraphs: ["Lorsque vous écrivez à support@cimelio.app, nous traitons votre adresse e-mail et le contenu du message pour répondre, gérer les signalements et prévenir les abus. Nous conservons les messages jusqu'à 12 mois après la clôture d'une demande, sauf si une conservation plus longue est nécessaire pour un signalement ouvert, la sécurité, la prévention des abus ou une obligation légale."] },
        { heading: "Vos droits", paragraphs: ["Lorsque la loi applicable le prévoit, vous pouvez demander l'accès, la rectification, l'effacement, la limitation, l'opposition et la portabilité des données traitées par le responsable. Vous pouvez également déposer une réclamation auprès de l'autorité italienne de protection des données. Pour l'archive qui reste uniquement sur votre appareil, vous conservez un contrôle direct via l'application et les réglages de l'appareil."] },
      ],
    },
    terms: {
      eyebrow: "Conditions",
      title: "Utiliser Cimelio",
      updated: "Dernière mise à jour : 24 août 2026",
      italianReference: "La version italienne est le texte de référence de ces conditions.",
      sections: [
        { heading: "Objet", paragraphs: ["Cimelio est un outil proposé par Antonio Di Tommaso pour organiser les contenus que vous choisissez d'enregistrer sur votre appareil. L'application évolue et certaines fonctions peuvent changer avant une sortie publique."] },
        { heading: "Utilisation du service", paragraphs: ["Vous êtes responsable des contenus que vous ajoutez, du respect des droits des tiers et de la sécurité de votre appareil. N'utilisez pas Cimelio pour des activités illicites ou pour stocker des contenus pour lesquels vous ne disposez pas des autorisations nécessaires."] },
        { heading: "Données, sauvegardes et phrase secrète", paragraphs: ["L'archive est locale à l'appareil. Une sauvegarde exportée est protégée par la phrase secrète que vous choisissez : Cimelio ne la connaît pas et ne peut pas la récupérer. Conservez vos copies et phrases secrètes en lieu sûr. La restauration est conçue pour protéger les données existantes et peut nécessiter une archive vide."] },
        { heading: "Aucune synchronisation automatique", paragraphs: ["Cimelio ne synchronise pas automatiquement votre archive entre téléphone, ordinateur ou autres appareils. Les versions pour différents appareils restent des archives locales distinctes, sauf indication explicite d'une future fonctionnalité."] },
        { heading: "Disponibilité et modifications", paragraphs: ["Nous pouvons mettre à jour l'application, le site et ces conditions pour des raisons techniques, de sécurité ou de conformité. Avant une sortie publique, la loi applicable, le tribunal compétent lorsque cela est permis et la date d'effet de ces conditions seront confirmés."] },
        { heading: "Contact", paragraphs: ["Pour toute question sur les conditions ou le produit, écrivez à support@cimelio.app."] },
      ],
    },
  },
  es: {
    languageLabel: "Idioma",
    nav: { support: "Soporte", privacy: "Privacidad", terms: "Términos" },
    footer: "© 2026 Cimelio. Un archivo personal, local por defecto.",
    home: {
      eyebrow: "Cimelio",
      title: "Tu memoria, en tu dispositivo.",
      intro: "Guarda lo que importa para encontrarlo cuando lo necesites: enlaces, textos, imágenes, PDF y notas. Cimelio empieza en local, no en la nube.",
      contact: "Contactar con soporte",
      howItWorks: "Cómo funciona",
      principlesLabel: "Principios de Cimelio",
      principles: [
        { title: "Local por defecto", body: "Tu archivo vive en el dispositivo donde usas Cimelio. No es un servicio de sincronización entre el teléfono y el ordenador." },
        { title: "Portabilidad bajo tu control", body: "Puedes exportar una copia cifrada de tu archivo. Cimelio no guarda tu frase de acceso." },
        { title: "Búsqueda local, bajo tu control", body: "Busca entre tus contenidos y el texto reconocido directamente en tu dispositivo. Tus archivos no se envían a servicios externos para esta búsqueda." },
      ],
      stepsEyebrow: "Cómo funciona",
      stepsTitle: "Recoge. Encuentra. Conserva.",
      steps: [
        { title: "Guarda lo que quieras recordar.", body: "Añade un enlace, texto, imagen, PDF o nota: lo encontrarás cuando lo necesites." },
        { title: "Añade contexto.", body: "Los títulos y las notas te ayudan a recordar por qué algo era importante." },
        { title: "Encuéntralo más tarde.", body: "Busca entre tus contenidos y el texto reconocido localmente cuando realmente lo necesites." },
      ],
      supportEyebrow: "¿Necesitas ayuda?",
      supportTitle: "Escríbenos directamente.",
      supportBody: "Para asistencia, avisos o comentarios sobre el producto, utiliza la dirección oficial de Cimelio.",
    },
    support: {
      eyebrow: "Soporte",
      title: "¿Cómo podemos ayudarte?",
      intro: "Para ayuda, problemas técnicos o ideas sobre el producto, escribe a la dirección oficial de Cimelio. Cuanto más nos cuentes qué estabas haciendo, más fácil será ayudarte.",
      cards: [
        { title: "Un problema en la aplicación", body: "Indica qué estabas haciendo y qué ocurrió. Si puedes, añade el modelo del teléfono y la versión de la aplicación. Una captura con los datos sensibles ocultos puede ayudar." },
        { title: "Archivo, copia de seguridad y frase de acceso", body: "El soporte no puede ver ni recuperar contenido guardado solo en tu dispositivo, ni recuperar la frase de acceso de una copia de seguridad. Guárdala en un lugar seguro." },
        { title: "Ideas y comentarios", body: "Cimelio está evolucionando. Cuéntanos qué te gustaría encontrar, qué resulta poco claro o qué actividad debería requerir menos pasos." },
      ],
    },
    privacy: {
      eyebrow: "Privacidad",
      title: "Tus datos, en resumen",
      updated: "Última actualización: 24 de agosto de 2026",
      italianReference: "La versión italiana es el texto de referencia de esta política de privacidad.",
      ownerHeading: "Responsable y contacto de privacidad",
      ownerBefore: "El responsable del tratamiento es",
      ownerAfter: "persona física. Para preguntas de privacidad, ejercer tus derechos o recibir asistencia, escribe a",
      sections: [
        { heading: "En resumen", paragraphs: ["Cimelio está diseñado para conservar tu archivo personal en tu dispositivo. No crea una cuenta de Cimelio ni ofrece sincronización automática entre dispositivos. Esta política distingue la aplicación, el sitio web y los mensajes enviados voluntariamente al soporte."] },
        { heading: "Datos tratados en la aplicación", paragraphs: ["El contenido que eliges añadir — como texto, enlaces, imágenes, PDF, texto reconocido y notas — se guarda localmente en tu dispositivo. Lo mismo se aplica a las preferencias de la aplicación y a las representaciones necesarias para la búsqueda local.", "Puedes exportar una copia de seguridad cifrada a un archivo que elijas. Tu frase de acceso no se envía ni se guarda en Cimelio: si la pierdes, no podremos recuperar la copia de seguridad."] },
        { heading: "Búsqueda inteligente", paragraphs: ["La búsqueda clásica funciona localmente. Si una versión de la aplicación ofrece búsqueda inteligente basada en un servicio externo, mostrará una explicación clara antes de enviar el texto necesario. Los archivos originales permanecen en el dispositivo. Antes de lanzar esa función, esta política se actualizará con el proveedor, las categorías de datos, los plazos de conservación y las garantías para transferencias internacionales."] },
        { heading: "Finalidades y base jurídica", paragraphs: ["El contenido que permanece exclusivamente en tu dispositivo no es tratado por nosotros. Para los mensajes de soporte, tratamos los datos para responder a tu solicitud y proporcionar asistencia, sobre la base de medidas precontractuales o del servicio solicitado. También tratamos mensajes cuando es necesario para seguridad y prevención de abusos, sobre la base de nuestro interés legítimo."] },
        { heading: "Proveedores y destinatarios", paragraphs: ["Usamos Aruba S.p.A. para el correo electrónico. Cuando se publique, el sitio se alojará mediante GitHub Pages. Estos proveedores pueden tratar datos técnicos necesarios para operar su infraestructura, como direcciones IP y registros técnicos, según sus políticas y acuerdos aplicables. No vendemos ni comunicamos el contenido de tu archivo personal con fines publicitarios."] },
        { heading: "Sitio y cookies", paragraphs: ["El sitio público será estático y no usa formularios de registro, publicidad comportamental ni herramientas de análisis propias. No se prevén cookies de elaboración de perfiles. El proveedor de alojamiento y los proveedores DNS pueden tratar datos técnicos de conexión según sus propias políticas."] },
        { heading: "Soporte por correo electrónico", paragraphs: ["Cuando escribes a support@cimelio.app, tratamos tu dirección de correo y el contenido del mensaje para responder, gestionar avisos y prevenir abusos. Conservamos los mensajes hasta 12 meses después del cierre de una solicitud, salvo que sea necesario conservarlos más tiempo por un aviso abierto, seguridad, prevención de abusos u obligaciones legales."] },
        { heading: "Tus derechos", paragraphs: ["Cuando la ley aplicable lo prevea, puedes solicitar acceso, rectificación, supresión, limitación, oposición y portabilidad de los datos tratados por el responsable. También puedes presentar una reclamación ante la autoridad italiana de protección de datos. Para el archivo que permanece solo en tu dispositivo, conservas el control directo mediante la aplicación y los ajustes del dispositivo."] },
      ],
    },
    terms: {
      eyebrow: "Términos",
      title: "Usar Cimelio",
      updated: "Última actualización: 24 de agosto de 2026",
      italianReference: "La versión italiana es el texto de referencia de estos términos.",
      sections: [
        { heading: "Objeto", paragraphs: ["Cimelio es una herramienta ofrecida por Antonio Di Tommaso para organizar contenido que eliges guardar en tu dispositivo. La aplicación evoluciona y algunas funciones pueden cambiar antes de un lanzamiento público."] },
        { heading: "Uso del servicio", paragraphs: ["Eres responsable del contenido que añades, del respeto de los derechos de terceros y de mantener seguro tu dispositivo. No uses Cimelio para actividades ilícitas ni para almacenar contenido para el que no tengas las autorizaciones necesarias."] },
        { heading: "Datos, copias de seguridad y frase de acceso", paragraphs: ["El archivo es local al dispositivo. Una copia de seguridad exportada está protegida por la frase de acceso que eliges: Cimelio no la conoce ni puede recuperarla. Guarda las copias y frases de acceso de forma segura. La restauración está diseñada para proteger los datos existentes y puede requerir un archivo vacío."] },
        { heading: "Sin sincronización automática", paragraphs: ["Cimelio no sincroniza automáticamente tu archivo entre teléfono, ordenador u otros dispositivos. Las versiones para distintos dispositivos siguen siendo archivos locales independientes, salvo que una función futura indique expresamente lo contrario."] },
        { heading: "Disponibilidad y cambios", paragraphs: ["Podemos actualizar la aplicación, el sitio y estos términos por motivos técnicos, de seguridad o cumplimiento. Antes de un lanzamiento público se confirmarán la ley aplicable, el tribunal competente cuando esté permitido y la fecha de entrada en vigor de estos términos."] },
        { heading: "Contacto", paragraphs: ["Para preguntas sobre los términos o el producto, escribe a support@cimelio.app."] },
      ],
    },
  },
  de: {
    languageLabel: "Sprache",
    nav: { support: "Support", privacy: "Datenschutz", terms: "Nutzungsbedingungen" },
    footer: "© 2026 Cimelio. Ein persönliches Archiv, standardmäßig lokal.",
    home: {
      eyebrow: "Cimelio",
      title: "Deine Erinnerung, auf deinem Gerät.",
      intro: "Speichere, was wichtig ist, um es bei Bedarf wiederzufinden: Links, Texte, Bilder, PDFs und Notizen. Cimelio beginnt lokal, nicht in der Cloud.",
      contact: "Support kontaktieren",
      howItWorks: "So funktioniert es",
      principlesLabel: "Cimelio-Prinzipien",
      principles: [
        { title: "Standardmäßig lokal", body: "Dein Archiv befindet sich auf dem Gerät, auf dem du Cimelio nutzt. Es ist kein Synchronisierungsdienst zwischen Telefon und Computer." },
        { title: "Portabilität unter deiner Kontrolle", body: "Du kannst eine verschlüsselte Kopie deines Archivs exportieren. Cimelio speichert deine Passphrase nicht." },
        { title: "Lokale Suche, deine Kontrolle", body: "Durchsuche deine Inhalte und erkannten Text direkt auf deinem Gerät. Deine Dateien werden für diese Suche nicht an externe Dienste gesendet." },
      ],
      stepsEyebrow: "So funktioniert es",
      stepsTitle: "Sammeln. Finden. Bewahren.",
      steps: [
        { title: "Speichere, woran du dich erinnern möchtest.", body: "Füge einen Link, Text, ein Bild, PDF oder eine Notiz hinzu: Du findest es wieder, wenn du es brauchst." },
        { title: "Füge Kontext hinzu.", body: "Titel und Notizen helfen dir, dich daran zu erinnern, warum etwas wichtig war." },
        { title: "Finde es später wieder.", body: "Durchsuche deine Inhalte und lokal erkannten Text genau dann, wenn du ihn brauchst." },
      ],
      supportEyebrow: "Brauchst du Hilfe?",
      supportTitle: "Schreib uns direkt.",
      supportBody: "Für Unterstützung, Meldungen oder Produktfeedback nutze die offizielle Adresse von Cimelio.",
    },
    support: {
      eyebrow: "Support",
      title: "Wie können wir helfen?",
      intro: "Bei Fragen, technischen Problemen oder Produktideen schreibe an die offizielle Adresse von Cimelio. Je genauer du beschreibst, was du gerade getan hast, desto leichter können wir helfen.",
      cards: [
        { title: "Ein Problem in der App", body: "Beschreibe, was du getan hast und was passiert ist. Wenn möglich, nenne auch Telefonmodell und App-Version. Ein Screenshot mit verdeckten sensiblen Daten kann helfen." },
        { title: "Archiv, Sicherung und Passphrase", body: "Der Support kann Inhalte, die nur auf deinem Gerät liegen, nicht sehen oder wiederherstellen und auch keine Passphrase einer Sicherung wiederherstellen. Bewahre sie sicher auf." },
        { title: "Ideen und Feedback", body: "Cimelio entwickelt sich weiter. Sag uns, was du gerne finden würdest, was unklar ist oder welcher Vorgang weniger Schritte brauchen sollte." },
      ],
    },
    privacy: {
      eyebrow: "Datenschutz",
      title: "Deine Daten, kurz erklärt",
      updated: "Letzte Aktualisierung: 24. August 2026",
      italianReference: "Die italienische Fassung ist der maßgebliche Text dieser Datenschutzerklärung.",
      ownerHeading: "Verantwortlicher und Datenschutzkontakt",
      ownerBefore: "Verantwortlicher ist",
      ownerAfter: "eine natürliche Person. Bei Datenschutzfragen, zur Ausübung deiner Rechte oder für Unterstützung schreibe an",
      sections: [
        { heading: "Kurz gesagt", paragraphs: ["Cimelio ist dafür ausgelegt, dein persönliches Archiv auf deinem Gerät zu speichern. Es erstellt kein Cimelio-Konto und bietet keine automatische Synchronisierung zwischen Geräten. Diese Erklärung unterscheidet zwischen App, Website und freiwillig an den Support gesendeten Nachrichten."] },
        { heading: "In der App verarbeitete Daten", paragraphs: ["Inhalte, die du hinzufügst — etwa Text, Links, Bilder, PDFs, erkannter Text und Notizen — werden lokal auf deinem Gerät gespeichert. Dasselbe gilt für App-Einstellungen und Darstellungen, die für die lokale Suche benötigt werden.", "Du kannst eine verschlüsselte Sicherung in eine von dir gewählte Datei exportieren. Deine Passphrase wird weder an Cimelio gesendet noch dort gespeichert: Wenn du sie verlierst, können wir die Sicherung nicht wiederherstellen."] },
        { heading: "Intelligente Suche", paragraphs: ["Die klassische Suche funktioniert lokal. Falls eine Version der App eine intelligente Suche über einen externen Dienst anbietet, wird vor dem Senden des benötigten Textes eine klare Erklärung in der App angezeigt. Originaldateien bleiben auf dem Gerät. Vor Veröffentlichung dieser Funktion wird diese Erklärung um Anbieter, Datenkategorien, Aufbewahrungsfristen und mögliche Garantien für internationale Übermittlungen ergänzt."] },
        { heading: "Zwecke und Rechtsgrundlage", paragraphs: ["Inhalte, die ausschließlich auf deinem Gerät bleiben, werden nicht von uns verarbeitet. Bei Supportnachrichten verarbeiten wir Daten, um deine Anfrage zu beantworten und Unterstützung zu leisten, auf Grundlage vorvertraglicher Maßnahmen oder des angeforderten Dienstes. Außerdem verarbeiten wir Nachrichten, wenn dies für Sicherheit und Missbrauchsprävention erforderlich ist, auf Grundlage unseres berechtigten Interesses."] },
        { heading: "Anbieter und Empfänger", paragraphs: ["Für E-Mail nutzen wir Aruba S.p.A. Nach Veröffentlichung wird die Website über GitHub Pages gehostet. Diese Anbieter können technische Daten verarbeiten, die für den Betrieb ihrer Infrastruktur nötig sind, etwa IP-Adressen und technische Protokolle, gemäß ihren Richtlinien und anwendbaren Vereinbarungen. Wir verkaufen oder übermitteln die Inhalte deines persönlichen Archivs nicht zu Werbezwecken."] },
        { heading: "Website und Cookies", paragraphs: ["Die öffentliche Website wird statisch sein und keine Registrierungsformulare, verhaltensbezogene Werbung oder eigenen Analysetools verwenden. Profiling-Cookies sind nicht vorgesehen. Hosting- und DNS-Anbieter können technische Verbindungsdaten gemäß ihren eigenen Richtlinien verarbeiten."] },
        { heading: "E-Mail-Support", paragraphs: ["Wenn du an support@cimelio.app schreibst, verarbeiten wir deine E-Mail-Adresse und den Nachrichteninhalt, um zu antworten, Meldungen zu bearbeiten und Missbrauch zu verhindern. Wir bewahren Nachrichten bis zu 12 Monate nach Abschluss einer Anfrage auf, sofern eine längere Aufbewahrung nicht für eine offene Meldung, Sicherheit, Missbrauchsprävention oder gesetzliche Pflichten erforderlich ist."] },
        { heading: "Deine Rechte", paragraphs: ["Soweit das anwendbare Recht dies vorsieht, kannst du Auskunft, Berichtigung, Löschung, Einschränkung, Widerspruch und Übertragbarkeit der vom Verantwortlichen verarbeiteten Daten verlangen. Du kannst außerdem Beschwerde bei der italienischen Datenschutzbehörde einlegen. Für das Archiv, das nur auf deinem Gerät bleibt, behältst du durch die App und Geräteeinstellungen direkte Kontrolle."] },
      ],
    },
    terms: {
      eyebrow: "Nutzungsbedingungen",
      title: "Cimelio nutzen",
      updated: "Letzte Aktualisierung: 24. August 2026",
      italianReference: "Die italienische Fassung ist der maßgebliche Text dieser Nutzungsbedingungen.",
      sections: [
        { heading: "Gegenstand", paragraphs: ["Cimelio ist ein von Antonio Di Tommaso angebotenes Werkzeug zum Organisieren von Inhalten, die du auf deinem Gerät speichern möchtest. Die App entwickelt sich weiter und einige Funktionen können sich vor einer öffentlichen Veröffentlichung ändern."] },
        { heading: "Nutzung des Dienstes", paragraphs: ["Du bist für die von dir hinzugefügten Inhalte, die Wahrung von Rechten Dritter und die Sicherheit deines Geräts verantwortlich. Nutze Cimelio nicht für rechtswidrige Aktivitäten oder zur Speicherung von Inhalten, für die dir die erforderlichen Berechtigungen fehlen."] },
        { heading: "Daten, Sicherungen und Passphrase", paragraphs: ["Das Archiv ist lokal auf dem Gerät. Eine exportierte Sicherung wird durch deine Passphrase geschützt: Cimelio kennt sie nicht und kann sie nicht wiederherstellen. Bewahre Kopien und Passphrasen sicher auf. Die Wiederherstellung soll vorhandene Daten schützen und kann ein leeres Archiv erfordern."] },
        { heading: "Keine automatische Synchronisierung", paragraphs: ["Cimelio synchronisiert dein Archiv nicht automatisch zwischen Telefon, Computer oder anderen Geräten. Versionen für unterschiedliche Geräte bleiben getrennte lokale Archive, sofern eine künftige Funktion nicht ausdrücklich etwas anderes mitteilt."] },
        { heading: "Verfügbarkeit und Änderungen", paragraphs: ["Wir können die App, die Website und diese Bedingungen aus technischen, Sicherheits- oder Compliance-Gründen aktualisieren. Vor einer öffentlichen Veröffentlichung werden anwendbares Recht, zuständiges Gericht soweit zulässig und das Wirksamkeitsdatum dieser Bedingungen bestätigt."] },
        { heading: "Kontakt", paragraphs: ["Bei Fragen zu den Bedingungen oder zum Produkt schreibe an support@cimelio.app."] },
      ],
    },
  },
};

function initialLanguage(): Language {
  const saved = window.localStorage.getItem("cimelio-site-language");
  if (saved && languageOptions.some(({ code }) => code === saved)) return saved as Language;
  const browserLanguage = navigator.language.toLowerCase();
  return languageOptions.find(({ code }) => browserLanguage.startsWith(code))?.code ?? "it";
}

function CimelioMark() {
  return <svg viewBox="0 0 108 108" focusable="false"><path fill="currentColor" d="M75.86 80.04A34 34 0 1 1 75.86 27.96L66.86 38.68A20 20 0 1 0 66.86 69.32Z" /><path fill="currentColor" d="M81 45 90 54 81 63 72 54Z" /></svg>;
}

type PageShellProps = { children: ReactNode; language: Language; onLanguageChange: (language: Language) => void; text: SiteCopy };

function PageShell({ children, language, onLanguageChange, text }: PageShellProps) {
  return <div className="site-frame">
    <header className="site-header">
      <a className="brand" href="/" aria-label="Cimelio, home"><span className="brand-mark" aria-hidden="true"><CimelioMark /></span><span>Cimelio</span></a>
      <div className="header-actions">
        <nav aria-label="Navigazione principale"><a href="/support/">{text.nav.support}</a><a href="/privacy/">{text.nav.privacy}</a><a href="/terms/">{text.nav.terms}</a></nav>
        <label className="language-picker"><span className="language-picker-label">🌐 {text.languageLabel}</span><select value={language} onChange={(event) => onLanguageChange(event.target.value as Language)} aria-label={text.languageLabel}>{languageOptions.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}</select></label>
      </div>
    </header>
    {children}
    <footer className="site-footer"><p>{text.footer}</p><div><a href="/privacy/">{text.nav.privacy}</a><a href="/terms/">{text.nav.terms}</a><a href="/support/">{text.nav.support}</a></div></footer>
  </div>;
}

type PageProps = Omit<PageShellProps, "children">;

function LegalPage({ title, updated, reference, children, ...shell }: PageProps & { eyebrow: string; title: string; updated: string; reference?: string; children: ReactNode }) {
  return <PageShell {...shell}><main className="legal-page"><header className="legal-intro"><h1>{title}</h1><p className="legal-updated">{updated}</p>{reference ? <p className="legal-reference">{reference}</p> : null}</header><article className="legal-content">{children}</article></main></PageShell>;
}

function HomePage({ text, ...shell }: PageProps) {
  const { home } = text;
  const principleIcons = ["📱", "🔒", "🔎"];
  return <PageShell {...shell} text={text}><main><section className="hero" aria-labelledby="hero-title"><p className="eyebrow">{home.eyebrow}</p><h1 id="hero-title">{home.title}</h1><p className="hero-copy">{home.intro}</p><div className="hero-actions"><a className="button button-primary" href="mailto:support@cimelio.app">{home.contact}</a><a className="button button-secondary" href="#come-funziona">{home.howItWorks}</a></div></section><section className="principles" aria-label={home.principlesLabel}>{home.principles.map((principle, index) => <article key={principle.title}><span className="principle-icon" aria-hidden="true">{principleIcons[index]}</span><h2>{principle.title}</h2><p>{principle.body}</p></article>)}</section><section className="how-it-works" id="come-funziona" aria-labelledby="how-title"><div><p className="eyebrow">{home.stepsEyebrow}</p><h2 id="how-title">{home.stepsTitle}</h2></div><ol>{home.steps.map((step) => <li key={step.title}><strong>{step.title}</strong> {step.body}</li>)}</ol></section><section className="support-panel" aria-labelledby="support-title"><div><p className="eyebrow">{home.supportEyebrow}</p><h2 id="support-title">{home.supportTitle}</h2><p>{home.supportBody}</p></div><a className="email-link" href="mailto:support@cimelio.app">support@cimelio.app</a></section></main></PageShell>;
}

function PrivacyPage({ text, ...shell }: PageProps) {
  const privacy = text.privacy;
  return <LegalPage {...shell} text={text} eyebrow={privacy.eyebrow} title={privacy.title} updated={privacy.updated} reference={privacy.italianReference}><section><h2>{privacy.ownerHeading}</h2><p>{privacy.ownerBefore} <strong>Antonio Di Tommaso</strong>, {privacy.ownerAfter} <a href="mailto:support@cimelio.app">support@cimelio.app</a>.</p></section>{privacy.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</LegalPage>;
}

function TermsPage({ text, ...shell }: PageProps) {
  const terms = text.terms;
  return <LegalPage {...shell} text={text} eyebrow={terms.eyebrow} title={terms.title} updated={terms.updated} reference={terms.italianReference}>{terms.sections.map((section) => <section key={section.heading}><h2>{section.heading}</h2>{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</section>)}</LegalPage>;
}

function SupportPage({ text, ...shell }: PageProps) {
  const support = text.support;
  return <PageShell {...shell} text={text}><main className="support-page"><header className="support-intro"><h1>{support.title}</h1><p>{support.intro}</p><a className="email-link large" href="mailto:support@cimelio.app">support@cimelio.app</a></header><section className="support-grid" aria-label={support.title}>{support.cards.map((card) => <article key={card.title}><h2>{card.title}</h2><p>{card.body}</p></article>)}</section></main></PageShell>;
}

const route = window.location.pathname.replace(/\/+$/, "") || "/";
const pageTitle = route === "/privacy" ? "privacy" : route === "/terms" ? "terms" : route === "/support" ? "support" : "home";

function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const text = copy[language];

  useEffect(() => {
    window.localStorage.setItem("cimelio-site-language", language);
    document.documentElement.lang = language;
    const titles = { home: text.home.title, support: text.support.title, privacy: text.privacy.title, terms: text.terms.title };
    document.title = `${titles[pageTitle]} · Cimelio`;
  }, [language, text]);

  const shell = { language, onLanguageChange: setLanguage, text };
  if (route === "/privacy") return <PrivacyPage {...shell} />;
  if (route === "/terms") return <TermsPage {...shell} />;
  if (route === "/support") return <SupportPage {...shell} />;
  return <HomePage {...shell} />;
}

createRoot(document.getElementById("root")!).render(<App />);
