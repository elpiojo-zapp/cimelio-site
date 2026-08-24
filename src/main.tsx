import { createRoot } from "react-dom/client";
import type { ReactNode } from "react";
import "./site.css";

type PageShellProps = { children: ReactNode };

function PageShell({ children }: PageShellProps) {
  return (
    <div className="site-frame">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Cimelio, home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>Cimelio</span>
        </a>
        <nav aria-label="Navigazione principale">
          <a href="/support/">Supporto</a>
          <a href="/privacy/">Privacy</a>
          <a href="/terms/">Termini</a>
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <p>© 2026 Cimelio. Un archivio personale, locale per impostazione predefinita.</p>
        <div>
          <a href="/privacy/">Privacy</a>
          <a href="/terms/">Termini</a>
          <a href="/support/">Supporto</a>
        </div>
      </footer>
    </div>
  );
}

function LegalPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return <PageShell><main className="legal-page"><header className="legal-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="legal-updated">Ultimo aggiornamento: 24 agosto 2026</p><p className="draft-notice">Questa è una bozza locale in revisione: non verrà pubblicata finché non sarà completata la revisione legale finale.</p></header><article className="legal-content">{children}</article></main></PageShell>;
}

function HomePage() {
  return <PageShell><main><section className="hero" aria-labelledby="hero-title"><p className="eyebrow">Cimelio</p><h1 id="hero-title">La tua memoria, sul tuo dispositivo.</h1><p className="hero-copy">Salva ciò che conta per ritrovarlo quando serve: link, testi, immagini, PDF e note. Cimelio parte dal locale, non dal cloud.</p><div className="hero-actions"><a className="button button-primary" href="mailto:support@cimelio.app">Contatta il supporto</a><a className="button button-secondary" href="#come-funziona">Come funziona</a></div><p className="hero-note">Sito in preparazione. L&apos;app è attualmente in sviluppo privato.</p></section><section className="principles" aria-label="Principi di Cimelio"><article><span className="principle-number">01</span><h2>Locale per impostazione predefinita</h2><p>L&apos;archivio vive sul dispositivo su cui usi Cimelio. Non è un servizio di sincronizzazione tra telefono e computer.</p></article><article><span className="principle-number">02</span><h2>Portabilità sotto il tuo controllo</h2><p>Puoi esportare una copia cifrata del tuo archivio. La passphrase non viene conservata da Cimelio.</p></article><article><span className="principle-number">03</span><h2>Ricerca utile, consenso chiaro</h2><p>La ricerca classica resta disponibile offline. Ogni futura ricerca intelligente che richieda un servizio esterno sarà proposta con una spiegazione chiara prima dell&apos;attivazione.</p></article></section><section className="how-it-works" id="come-funziona" aria-labelledby="how-title"><div><p className="eyebrow">Come funziona</p><h2 id="how-title">Raccogli. Ritrova. Conserva.</h2></div><ol><li><strong>Condividi o aggiungi.</strong> Conserva un contenuto quando lo incontri, senza trasformarlo subito in un progetto.</li><li><strong>Annota il contesto.</strong> Titoli e note ti aiutano a ricordare perché una cosa era importante.</li><li><strong>Ritrova in seguito.</strong> Cerca fra i contenuti e il testo riconosciuto localmente, quando ne hai davvero bisogno.</li></ol></section><section className="support-panel" aria-labelledby="support-title"><div><p className="eyebrow">Hai bisogno di aiuto?</p><h2 id="support-title">Scrivici direttamente.</h2><p>Per assistenza, segnalazioni o feedback sul prodotto, usa l&apos;indirizzo ufficiale di Cimelio.</p></div><a className="email-link" href="mailto:support@cimelio.app">support@cimelio.app</a></section></main></PageShell>;
}

function PrivacyPage() {
  return <LegalPage eyebrow="Privacy" title="Informativa privacy"><section><h2>In breve</h2><p>Cimelio è progettato per conservare l&apos;archivio personale sul dispositivo dell&apos;utente. Non crea un account Cimelio e non offre sincronizzazione automatica fra dispositivi. Questa informativa distingue l&apos;app, il sito e i messaggi inviati volontariamente al supporto.</p></section><section><h2>Titolare e contatto privacy</h2><p>Il titolare del trattamento è <strong>Antonio Di Tommaso</strong>, persona fisica. Per domande sulla privacy, per esercitare i tuoi diritti o per ricevere assistenza puoi scrivere a <a href="mailto:support@cimelio.app">support@cimelio.app</a>.</p></section><section><h2>Dati trattati nell&apos;app</h2><p>I contenuti che scegli di aggiungere — come testo, link, immagini, PDF, testo riconosciuto e note — sono salvati localmente sul dispositivo. Lo stesso vale per le preferenze dell&apos;app e le rappresentazioni necessarie alla ricerca locale.</p><p>Puoi esportare un backup cifrato in un file da te scelto. La passphrase non viene inviata né conservata da Cimelio: se la perdi, il backup non potrà essere recuperato da noi.</p></section><section><h2>Ricerca intelligente</h2><p>La ricerca classica funziona localmente. Se una versione dell&apos;app offrirà una ricerca intelligente basata su un servizio esterno, l&apos;attivazione richiederà una comunicazione chiara nell&apos;app prima dell&apos;invio del testo necessario. I file originali restano sul dispositivo. L&apos;informativa sarà aggiornata con il fornitore, le categorie di dati, i tempi di conservazione e le eventuali garanzie per trasferimenti internazionali prima del rilascio di quella funzione.</p></section><section><h2>Finalità e base giuridica</h2><p>I contenuti che restano esclusivamente sul dispositivo non vengono trattati da noi. Per i messaggi di supporto, trattiamo i dati per rispondere alla richiesta e gestire l&apos;assistenza: la base giuridica è l&apos;esecuzione di misure precontrattuali o del servizio richiesto dall&apos;utente. Trattiamo inoltre i messaggi quando necessario per sicurezza e prevenzione di abusi, sulla base del nostro legittimo interesse.</p></section><section><h2>Fornitori e destinatari</h2><p>Per il servizio email utilizziamo Aruba S.p.A. Quando il sito sarà pubblicato, sarà ospitato tramite GitHub Pages. Questi fornitori possono trattare dati tecnici strettamente necessari al funzionamento delle rispettive infrastrutture, come indirizzi IP e registri tecnici, secondo le loro informative e gli accordi applicabili. Non vendiamo né comunichiamo i contenuti del tuo archivio personale a fini pubblicitari.</p></section><section><h2>Sito e cookie</h2><p>Il sito pubblico sarà statico e non usa moduli di registrazione, pubblicità comportamentale o strumenti di analisi proprietari. Non sono previsti cookie di profilazione. Il gestore dell&apos;hosting e i fornitori di DNS possono trattare dati tecnici di connessione, come previsto dalle rispettive informative.</p></section><section><h2>Supporto via email</h2><p>Quando scrivi a support@cimelio.app, trattiamo il tuo indirizzo email e il contenuto del messaggio per rispondere, gestire segnalazioni e prevenire abusi. Conserviamo i messaggi fino a 12 mesi dalla chiusura della richiesta, salvo che sia necessario conservarli più a lungo per una segnalazione ancora aperta, sicurezza, prevenzione di abusi o obblighi di legge.</p></section><section><h2>I tuoi diritti</h2><p>Nei casi previsti dalla normativa applicabile, puoi chiedere accesso, rettifica, cancellazione, limitazione, opposizione e portabilità dei dati trattati dal titolare. Puoi anche proporre reclamo al Garante per la protezione dei dati personali. Per l&apos;archivio che resta solo sul tuo dispositivo, hai il controllo diretto tramite le funzioni dell&apos;app e le impostazioni del dispositivo.</p></section></LegalPage>;
}

function TermsPage() {
  return <LegalPage eyebrow="Termini" title="Termini di utilizzo"><section><h2>Oggetto</h2><p>Cimelio è uno strumento offerto da <strong>Antonio Di Tommaso</strong> per organizzare contenuti che scegli di salvare sul tuo dispositivo. L&apos;app è in evoluzione e alcune funzioni possono variare prima di un rilascio pubblico.</p></section><section><h2>Uso del servizio</h2><p>Sei responsabile dei contenuti che aggiungi, del rispetto dei diritti di terzi e della custodia del tuo dispositivo. Non usare Cimelio per attività illecite o per archiviare contenuti per cui non disponi delle necessarie autorizzazioni.</p></section><section><h2>Dati, backup e passphrase</h2><p>L&apos;archivio è locale al dispositivo. Un backup esportato è protetto dalla passphrase scelta dall&apos;utente: Cimelio non la conosce e non può recuperarla. Mantieni copie e passphrase in modo sicuro. Il ripristino è progettato per proteggere i dati esistenti e può richiedere un archivio vuoto.</p></section><section><h2>Nessuna sincronizzazione automatica</h2><p>Cimelio non sincronizza automaticamente l&apos;archivio fra telefono, computer o altri dispositivi. Eventuali versioni per dispositivi diversi restano archivi locali separati, salvo che una futura funzione esplicita comunichi diversamente.</p></section><section><h2>Disponibilità e modifiche</h2><p>Possiamo aggiornare l&apos;app, il sito e questi termini per ragioni tecniche, di sicurezza o di conformità. Prima del rilascio pubblico saranno confermati la legge applicabile, il foro competente quando ammesso e la data di efficacia dei termini.</p></section><section><h2>Contatti</h2><p>Per domande sui termini o sul prodotto, scrivi a <a href="mailto:support@cimelio.app">support@cimelio.app</a>.</p></section></LegalPage>;
}

function SupportPage() {
  return <PageShell><main className="support-page"><header className="support-intro"><p className="eyebrow">Supporto</p><h1>Parliamo di Cimelio.</h1><p>Per assistenza, bug report, idee o feedback, usa la mail ufficiale. Scrivi il modello del dispositivo e la versione dell&apos;app se ti serve aiuto su un problema tecnico.</p><a className="email-link large" href="mailto:support@cimelio.app">support@cimelio.app</a></header><section className="support-grid" aria-label="Informazioni di supporto"><article><h2>Prima di scrivere</h2><p>Evita di incollare documenti, password, codici di accesso o altri dati sensibili. Per capire un problema spesso bastano una descrizione, i passaggi e uno screenshot oscurato dove necessario.</p></article><article><h2>Archivio e backup</h2><p>Il supporto non può recuperare contenuti locali né la passphrase di un backup. Conserva quest&apos;ultima in un luogo sicuro prima di esportare.</p></article><article><h2>Tempi di risposta</h2><p>Cimelio è attualmente un progetto in sviluppo. Le richieste vengono lette con attenzione, ma il supporto non offre ancora tempi garantiti.</p></article></section></main></PageShell>;
}

const route = window.location.pathname.replace(/\/+$/, "") || "/";
const page = route === "/privacy" ? <PrivacyPage /> : route === "/terms" ? <TermsPage /> : route === "/support" ? <SupportPage /> : <HomePage />;

createRoot(document.getElementById("root")!).render(page);
