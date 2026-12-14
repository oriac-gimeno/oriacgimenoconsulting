// ===== DATOS DE CONTACTO: se cambian aqui y afectan a toda la web =====
export const EMAIL = 'oriac@oriacgimeno.com';
export const PHONE = '+34 614 16 54 16';
export const PHONE_RAW = '+34614165416';
export const NIF = '46361668Q';
export const ADDRESS = 'Calle Loreto 32, SA 2, 08029 Barcelona';

export const LANGS = ['en', 'es', 'fr', 'ca'];
export const LANG_NAMES = { en: 'English', es: 'Español', fr: 'Français', ca: 'Català' };
export const SLUGS = ['', 'about', 'services', 'experience', 'cases', 'credentials', 'blog', 'contact', 'privacy'];

// Páginas que aún no tienen contenido real: salen con noindex y fuera del sitemap.
export const DRAFT = ['about', 'experience', 'cases', 'credentials', 'blog'];

export const ui = {
  en: { nav: { '': 'Home', about: 'About', services: 'Services', experience: 'Experience', cases: 'Cases', credentials: 'Credentials', blog: 'Blog', contact: 'Contact', privacy: 'Privacy' },
        cta: "Let's talk", skip: 'Skip to content', elsewhere: 'Elsewhere', navigate: 'Navigate', services: 'Services',
        tagline: 'Commercial strategy and business development for international B2B companies. Barcelona, Spain.',
        bandH: "Let's find out what your numbers are telling you", bandP: 'A first conversation costs nothing and usually clarifies more than a proposal does.',
        rights: 'All rights reserved.', legalLink: 'Legal notice & privacy', edu: 'Education', role: 'Role' },
  es: { nav: { '': 'Inicio', about: 'Sobre mí', services: 'Servicios', experience: 'Experiencia', cases: 'Casos', credentials: 'Credenciales', blog: 'Blog', contact: 'Contacto', privacy: 'Privacidad' },
        cta: 'Hablemos', skip: 'Ir al contenido', elsewhere: 'En otros sitios', navigate: 'Navegación', services: 'Servicios',
        tagline: 'Estrategia comercial y desarrollo de negocio para empresas B2B internacionales. Barcelona, España.',
        bandH: 'Veamos qué te están diciendo tus números', bandP: 'Una primera conversación no cuesta nada y suele aclarar más que una propuesta.',
        rights: 'Todos los derechos reservados.', legalLink: 'Aviso legal y privacidad', edu: 'Formación', role: 'Puesto' },
  fr: { nav: { '': 'Accueil', about: 'À propos', services: 'Services', experience: 'Expérience', cases: 'Cas', credentials: 'Références', blog: 'Blog', contact: 'Contact', privacy: 'Confidentialité' },
        cta: 'Parlons-en', skip: 'Aller au contenu', elsewhere: 'Ailleurs', navigate: 'Navigation', services: 'Services',
        tagline: "Stratégie commerciale et développement d'affaires pour les entreprises B2B internationales. Barcelone, Espagne.",
        bandH: 'Voyons ce que vos chiffres vous disent', bandP: "Un premier échange ne coûte rien et clarifie souvent plus qu'une proposition.",
        rights: 'Tous droits réservés.', legalLink: 'Mentions légales et confidentialité', edu: 'Formation', role: 'Poste' },
  ca: { nav: { '': 'Inici', about: 'Sobre mi', services: 'Serveis', experience: 'Experiència', cases: 'Casos', credentials: 'Credencials', blog: 'Blog', contact: 'Contacte', privacy: 'Privacitat' },
        cta: 'Parlem-ne', skip: 'Vés al contingut', elsewhere: 'A altres llocs', navigate: 'Navegació', services: 'Serveis',
        tagline: 'Estratègia comercial i desenvolupament de negoci per a empreses B2B internacionals. Barcelona, Espanya.',
        bandH: 'Vegem què et diuen els teus números', bandP: 'Una primera conversa no costa res i sol aclarir més que una proposta.',
        rights: 'Tots els drets reservats.', legalLink: 'Avís legal i privacitat', edu: 'Formació', role: 'Càrrec' }
};

const TODO = (t) => ({ kind: 'todo', text: t });

const home = {
  en: { title: 'Oriac Gimeno Consulting | Commercial Strategy & AI Governance',
    desc: 'Business development and commercial strategy for international B2B companies. Twenty years across Europe, the Americas, the Middle East, the Maghreb and Africa. Based in Barcelona.',
    eyebrow: 'International B2B · Barcelona', h1: 'AI does not make commercial decisions. People do.',
    lead: 'I build the governance layer that turns what AI surfaces into revenue a company can defend. Twenty years opening and running B2B markets across five continents.',
    buttons: [{ t: "Let's talk", to: 'contact', primary: true }, { t: 'See services', to: 'services' }],
    sections: [
      { kind: 'chain', cream: true, eyebrow: 'The decision chain', items: ['AI surfaces the pattern.', 'Human judgment decides.', 'Revenue follows.', 'The organisation adapts.'] },
      { kind: 'cards', eyebrow: 'What I do', h2: 'Four ways I work with companies', ctaText: 'Request a personalised service', ctaTo: 'services', items: [
        { h: 'International Business Development & Go-to-Market', p: 'Market entry, distributor and OEM channel build-up, pricing and route to market.' },
        { h: 'Data-Driven Commercial Intelligence', p: 'Pipeline, margin and portfolio analytics that make the next commercial decision obvious.' },
        { h: 'Agile Transformation & Change Management', p: 'Operating rhythm, accountability and governance that survive the first difficult quarter.' },
        { h: 'Digital Transition', p: 'Tooling and process that fit the company you actually are, not the one on the slide.' } ] },
      { kind: 'split', cream: true, lEyebrow: 'My approach', lH2: 'Diagnose before prescribing',
        lLead: 'Most commercial problems are misdiagnosed before they are mismanaged. I start with the numbers you already have, establish what is actually happening, and only then recommend. Every recommendation carries the KPI that proves it worked.',
        rEyebrow: 'My process', rTicks: [['Diagnose before prescribing.', 'Evidence first, opinions later.'], ['AI-informed commercial strategy.', 'Machines surface patterns, people decide.'], ['Hands-on implementation.', 'I stay until it runs without me.'], ['Measurable governance.', 'Defined KPIs, owners and review cadence.']] },
      { kind: 'stats', eyebrow: 'Results', h2: 'What this has produced', items: [['20%', 'year-over-year growth delivered in the healthcare segment.'], ['80%', 'of stranded stock recovered and returned to revenue.']] },
      { kind: 'quotes', pending: true, cream: true, eyebrow: 'Clients', h2: 'Serving partners since 2021', items: ['Furniture importer, Spain', 'Interior design studio, Barcelona', 'Founder, Menorca'] } ] },
  es: { title: 'Oriac Gimeno Consulting | Estrategia comercial y gobernanza de la IA',
    desc: 'Desarrollo de negocio y estrategia comercial para empresas B2B internacionales. Veinte años en Europa, América, Oriente Medio, Magreb y África. Barcelona.',
    eyebrow: 'B2B internacional · Barcelona', h1: 'La IA no toma decisiones comerciales. Las personas sí.',
    lead: 'Construyo la capa de gobernanza que convierte lo que la IA detecta en ingresos que la empresa puede defender. Veinte años abriendo y dirigiendo mercados B2B en cinco continentes.',
    buttons: [{ t: 'Hablemos', to: 'contact', primary: true }, { t: 'Ver servicios', to: 'services' }],
    sections: [
      { kind: 'chain', cream: true, eyebrow: 'La cadena de decisión', items: ['La IA detecta el patrón.', 'El criterio humano decide.', 'El ingreso llega.', 'La organización se adapta.'] },
      { kind: 'cards', eyebrow: 'Qué hago', h2: 'Cuatro formas de trabajar contigo', ctaText: 'Solicitar un servicio personalizado', ctaTo: 'services', items: [
        { h: 'Desarrollo de negocio internacional y go-to-market', p: 'Entrada en mercado, red de distribuidores y cuentas OEM, precios y ruta al mercado.' },
        { h: 'Inteligencia comercial basada en datos', p: 'Analítica de pipeline, margen y cartera que hace evidente la siguiente decisión comercial.' },
        { h: 'Transformación ágil y gestión del cambio', p: 'Ritmo operativo, responsabilidades y gobernanza que aguantan el primer trimestre difícil.' },
        { h: 'Transición digital', p: 'Herramientas y procesos a la medida de la empresa que eres, no de la que sale en la diapositiva.' } ] },
      { kind: 'split', cream: true, lEyebrow: 'Mi enfoque', lH2: 'Diagnosticar antes de recetar',
        lLead: 'La mayoría de los problemas comerciales se diagnostican mal antes de gestionarse mal. Empiezo por los números que ya tienes, establezco qué está pasando de verdad y solo entonces recomiendo. Cada recomendación lleva el KPI que demuestra si funcionó.',
        rEyebrow: 'Mi proceso', rTicks: [['Diagnosticar antes de recetar.', 'Primero la evidencia, después las opiniones.'], ['Estrategia comercial informada por IA.', 'La máquina detecta patrones, las personas deciden.'], ['Implantación sobre el terreno.', 'Me quedo hasta que funciona sin mí.'], ['Gobernanza medible.', 'KPI definidos, responsables y cadencia de revisión.']] },
      { kind: 'stats', eyebrow: 'Resultados', h2: 'Qué ha producido esto', items: [['20%', 'de crecimiento interanual en el segmento sanitario.'], ['80%', 'del stock inmovilizado recuperado y devuelto a ingresos.']] },
      { kind: 'quotes', pending: true, cream: true, eyebrow: 'Clientes', h2: 'Acompañando a mis socios desde 2021', items: ['Importador de mobiliario, España', 'Estudio de interiorismo, Barcelona', 'Fundador, Menorca'] } ] },
  fr: { title: 'Oriac Gimeno Consulting | Stratégie commerciale et gouvernance de l’IA',
    desc: "Développement d'affaires et stratégie commerciale pour les entreprises B2B internationales. Vingt ans en Europe, Amériques, Moyen-Orient, Maghreb et Afrique. Barcelone.",
    eyebrow: 'B2B international · Barcelone', h1: "L’IA ne prend pas les décisions commerciales. Les personnes, si.",
    lead: "Je construis la couche de gouvernance qui transforme ce que l’IA révèle en revenus que l’entreprise peut défendre. Vingt ans à ouvrir et piloter des marchés B2B sur cinq continents.",
    buttons: [{ t: 'Parlons-en', to: 'contact', primary: true }, { t: 'Voir les services', to: 'services' }],
    sections: [
      { kind: 'chain', cream: true, eyebrow: 'La chaîne de décision', items: ["L’IA révèle le schéma.", 'Le jugement humain décide.', 'Le revenu suit.', "L’organisation s’adapte."] },
      { kind: 'cards', eyebrow: 'Ce que je fais', h2: 'Quatre façons de travailler ensemble', ctaText: 'Demander un service personnalisé', ctaTo: 'services', items: [
        { h: "Développement international et go-to-market", p: "Entrée sur le marché, réseau de distributeurs et comptes OEM, prix et route vers le marché." },
        { h: 'Intelligence commerciale fondée sur les données', p: 'Analyse du pipeline, de la marge et du portefeuille qui rend la décision suivante évidente.' },
        { h: 'Transformation agile et conduite du changement', p: 'Rythme opérationnel et gouvernance qui survivent au premier trimestre difficile.' },
        { h: 'Transition numérique', p: "Des outils et des processus adaptés à l’entreprise que vous êtes réellement." } ] },
      { kind: 'split', cream: true, lEyebrow: 'Mon approche', lH2: 'Diagnostiquer avant de prescrire',
        lLead: "La plupart des problèmes commerciaux sont mal diagnostiqués avant d’être mal gérés. Je pars des chiffres dont vous disposez déjà, j’établis ce qui se passe réellement, et seulement ensuite je recommande. Chaque recommandation porte le KPI qui prouve si elle a fonctionné.",
        rEyebrow: 'Mon processus', rTicks: [['Diagnostiquer avant de prescrire.', "Les faits d’abord, les avis ensuite."], ["Stratégie commerciale éclairée par l’IA.", 'La machine révèle, les personnes décident.'], ['Mise en œuvre sur le terrain.', "Je reste jusqu’à ce que cela tourne sans moi."], ['Gouvernance mesurable.', 'KPI définis, responsables et cadence de revue.']] },
      { kind: 'stats', eyebrow: 'Résultats', h2: 'Ce que cela a produit', items: [['20%', 'de croissance annuelle dans le segment de la santé.'], ['80%', 'du stock immobilisé récupéré et remis en vente.']] },
      { kind: 'quotes', pending: true, cream: true, eyebrow: 'Clients', h2: 'Aux côtés de mes partenaires depuis 2021', items: ['Importateur de mobilier, Espagne', "Studio d’architecture d’intérieur, Barcelone", 'Fondateur, Minorque'] } ] },
  ca: { title: 'Oriac Gimeno Consulting | Estratègia comercial i governança de la IA',
    desc: 'Desenvolupament de negoci i estratègia comercial per a empreses B2B internacionals. Vint anys a Europa, Amèrica, Orient Mitjà, Magrib i Àfrica. Barcelona.',
    eyebrow: 'B2B internacional · Barcelona', h1: 'La IA no pren decisions comercials. Les persones sí.',
    lead: 'Construeixo la capa de governança que converteix el que la IA detecta en ingressos que l’empresa pot defensar. Vint anys obrint i dirigint mercats B2B a cinc continents.',
    buttons: [{ t: 'Parlem-ne', to: 'contact', primary: true }, { t: 'Veure serveis', to: 'services' }],
    sections: [
      { kind: 'chain', cream: true, eyebrow: 'La cadena de decisió', items: ['La IA detecta el patró.', 'El criteri humà decideix.', 'L’ingrés arriba.', 'L’organització s’adapta.'] },
      { kind: 'cards', eyebrow: 'Què faig', h2: 'Quatre maneres de treballar plegats', ctaText: 'Sol·licitar un servei personalitzat', ctaTo: 'services', items: [
        { h: 'Desenvolupament de negoci internacional i go-to-market', p: 'Entrada al mercat, xarxa de distribuïdors i comptes OEM, preus i ruta al mercat.' },
        { h: 'Intel·ligència comercial basada en dades', p: 'Analítica de pipeline, marge i cartera que fa evident la següent decisió comercial.' },
        { h: 'Transformació àgil i gestió del canvi', p: 'Ritme operatiu i governança que aguanten el primer trimestre difícil.' },
        { h: 'Transició digital', p: 'Eines i processos a la mida de l’empresa que ets, no de la de la diapositiva.' } ] },
      { kind: 'split', cream: true, lEyebrow: 'El meu enfocament', lH2: 'Diagnosticar abans de receptar',
        lLead: 'La majoria dels problemes comercials es diagnostiquen malament abans de gestionar-se malament. Començo pels números que ja tens, estableixo què està passant de debò i només llavors recomano. Cada recomanació porta el KPI que demostra si va funcionar.',
        rEyebrow: 'El meu procés', rTicks: [['Diagnosticar abans de receptar.', 'Primer l’evidència, després les opinions.'], ['Estratègia comercial informada per IA.', 'La màquina detecta patrons, les persones decideixen.'], ['Implantació sobre el terreny.', 'Em quedo fins que funciona sense mi.'], ['Governança mesurable.', 'KPI definits, responsables i cadència de revisió.']] },
      { kind: 'stats', eyebrow: 'Resultats', h2: 'Què ha produït això', items: [['20%', 'de creixement interanual al segment sanitari.'], ['80%', 'de l’estoc immobilitzat recuperat i retornat a ingressos.']] },
      { kind: 'quotes', pending: true, cream: true, eyebrow: 'Clients', h2: 'Acompanyant els meus socis des del 2021', items: ['Importador de mobiliari, Espanya', 'Estudi d’interiorisme, Barcelona', 'Fundador, Menorca'] } ] }
};

export const pages = { '': home };

// ---- Páginas pendientes de contenido real (esqueleto + aviso) ----
const draftCopy = {
  about: { en: ['About', 'Twenty years opening and running B2B markets', 'I am Oriac Gimeno Lozano. I work with industrial and distribution companies that need their commercial function to produce results they can defend with numbers.'],
           es: ['Sobre mí', 'Veinte años abriendo y dirigiendo mercados B2B', 'Soy Oriac Gimeno Lozano. Trabajo con empresas industriales y de distribución que necesitan que su función comercial produzca resultados defendibles con números.'],
           fr: ['À propos', 'Vingt ans à ouvrir et piloter des marchés B2B', "Je suis Oriac Gimeno Lozano. J’accompagne les entreprises industrielles et de distribution dont la fonction commerciale doit produire des résultats défendables par les chiffres."],
           ca: ['Sobre mi', 'Vint anys obrint i dirigint mercats B2B', 'Sóc Oriac Gimeno Lozano. Treballo amb empreses industrials i de distribució que necessiten que la seva funció comercial produeixi resultats defensables amb números.'] },
  experience: { en: ['Experience', 'Roles, markets and sectors', 'Commercial leadership across FMCG, home appliances, electrical material and lighting, OEM accounts, medical services and MedTech.'],
           es: ['Experiencia', 'Puestos, mercados y sectores', 'Dirección comercial en gran consumo, electrodomésticos, material eléctrico e iluminación, cuentas OEM, servicios médicos y MedTech.'],
           fr: ['Expérience', 'Postes, marchés et secteurs', 'Direction commerciale en grande consommation, électroménager, matériel électrique et éclairage, comptes OEM, services médicaux et MedTech.'],
           ca: ['Experiència', 'Càrrecs, mercats i sectors', 'Direcció comercial en gran consum, electrodomèstics, material elèctric i il·luminació, comptes OEM, serveis mèdics i MedTech.'] },
  cases: { en: ['Cases', 'What this has produced', "Selected results from commercial engagements. Figures are the client's own and anonymised where required."],
           es: ['Casos', 'Qué ha producido esto', 'Resultados seleccionados de proyectos comerciales. Las cifras son del propio cliente y se anonimizan cuando hace falta.'],
           fr: ['Cas', 'Ce que cela a produit', "Résultats choisis de missions commerciales. Les chiffres sont ceux du client et anonymisés si nécessaire."],
           ca: ['Casos', 'Què ha produït això', 'Resultats seleccionats de projectes comercials. Les xifres són del propi client i s’anonimitzen quan cal.'] },
  credentials: { en: ['Credentials', 'Training and tools', 'Commercial analytics in Power BI, Python and SQL. Agile methodology and change management. Working languages: Spanish, Catalan, English and French.'],
           es: ['Credenciales', 'Formación y herramientas', 'Analítica comercial en Power BI, Python y SQL. Metodología ágil y gestión del cambio. Idiomas de trabajo: español, catalán, inglés y francés.'],
           fr: ['Références', 'Formation et outils', 'Analyse commerciale en Power BI, Python et SQL. Méthode agile et conduite du changement. Langues de travail : espagnol, catalan, anglais et français.'],
           ca: ['Credencials', 'Formació i eines', 'Analítica comercial en Power BI, Python i SQL. Metodologia àgil i gestió del canvi. Idiomes de treball: espanyol, català, anglès i francès.'] },
  blog: { en: ['Blog', '#TheExecutionGap', 'Notes on the distance between what companies decide and what they actually execute.'],
           es: ['Blog', '#TheExecutionGap', 'Apuntes sobre la distancia entre lo que las empresas deciden y lo que de verdad ejecutan.'],
           fr: ['Blog', '#TheExecutionGap', "Notes sur l’écart entre ce que les entreprises décident et ce qu’elles exécutent vraiment."],
           ca: ['Blog', '#TheExecutionGap', 'Apunts sobre la distància entre el que les empreses decideixen i el que de debò executen.'] }
};

const TODO_TXT = {
  about: 'PEGA AQUÍ tu texto real de la página About de Framer. Mientras esta página esté incompleta sale con noindex y fuera del sitemap, así que Google no la indexa vacía. Quita la página de DRAFT en content.js cuando la termines.',
  experience: 'PEGA AQUÍ tus cinco puestos desde 2007 con empresa, años, mercado y resultado. Está en noindex hasta que la completes.',
  cases: 'PEGA AQUÍ los tres casos completos con contexto, intervención y resultado, y las frases exactas de los testimonios. Está en noindex hasta que la completes.',
  credentials: 'PEGA AQUÍ tus certificaciones y formación exactas. Está en noindex hasta que la completes.',
  blog: 'Decide si traes los artículos aquí o enlazas a los de Framer. Está en noindex hasta que la completes.'
};

for (const slug of Object.keys(draftCopy)) {
  pages[slug] = {};
  for (const l of LANGS) {
    const [eyebrow, h1, lead] = draftCopy[slug][l];
    pages[slug][l] = { title: `${eyebrow} | Oriac Gimeno Consulting`, desc: lead, eyebrow, h1, lead,
      sections: [{ kind: 'todo', text: TODO_TXT[slug] }] };
  }
}

// ---- Services ----
const sv = {
  en: { eyebrow: 'Services', h1: 'Four ways I work with companies',
    lead: 'Each engagement starts with a diagnosis and ends with a KPI that proves whether it worked. No retainers for activity that cannot be measured.',
    langs: ['Working languages', 'Spanish, Catalan, English and French', 'Commercial work across Europe, the Americas, the Middle East, the Maghreb and Africa, handled in the language the counterpart negotiates in.'],
    items: [
      ['International Business Development & Go-to-Market', 'Entering a market, or fixing one that was entered badly. Distributor and OEM channel selection, partner agreements, pricing architecture and the route to market that fits your margin.', ['Market and channel assessment', 'Distributor and OEM search and negotiation', 'Pricing and margin structure by market', 'First-year commercial plan with owners and dates']],
      ['Data-Driven Commercial Intelligence', 'Your commercial data already contains the answer. I build the reporting that makes the next decision obvious, and I teach your team to read it.', ['Pipeline, margin and portfolio dashboards', 'Customer and product profitability analysis', 'Sales compensation and incentive modelling', 'KPI framework with review cadence']],
      ['Agile Transformation & Change Management', 'Operating rhythm that holds after the consultant leaves. Clear accountability, short cycles and governance that makes drift visible early.', ['Commercial operating rhythm design', 'Role clarity and accountability mapping', 'Forecast and review discipline', 'Team coaching through the first cycles']],
      ['Digital Transition', 'Tooling that matches the company you actually are. Most mid-sized firms do not need more software, they need the software they have to be used properly.', ['Commercial tool stack assessment', 'CRM and reporting implementation', 'Process automation where it pays back', 'Adoption plan and training']] ] },
  es: { eyebrow: 'Servicios', h1: 'Cuatro formas de trabajar contigo',
    lead: 'Cada proyecto empieza con un diagnóstico y termina con un KPI que demuestra si funcionó. Sin iguala por actividad que no se pueda medir.',
    langs: ['Idiomas de trabajo', 'Español, catalán, inglés y francés', 'Trabajo comercial en Europa, América, Oriente Medio, Magreb y África, en el idioma en que negocia la otra parte.'],
    items: [
      ['Desarrollo de negocio internacional y go-to-market', 'Entrar en un mercado, o arreglar uno en el que se entró mal. Selección de distribuidores y cuentas OEM, acuerdos con socios, arquitectura de precios y ruta al mercado acorde a tu margen.', ['Análisis de mercado y canal', 'Búsqueda y negociación de distribuidores y OEM', 'Estructura de precios y margen por mercado', 'Plan comercial del primer año con responsables y fechas']],
      ['Inteligencia comercial basada en datos', 'Tus datos comerciales ya contienen la respuesta. Construyo el reporting que hace evidente la siguiente decisión y enseño a tu equipo a leerlo.', ['Cuadros de mando de pipeline, margen y cartera', 'Análisis de rentabilidad por cliente y producto', 'Modelización de planes de comisiones e incentivos', 'Marco de KPI con cadencia de revisión']],
      ['Transformación ágil y gestión del cambio', 'Ritmo operativo que aguanta cuando el consultor se va. Responsabilidades claras, ciclos cortos y gobernanza que hace visible la desviación pronto.', ['Diseño del ritmo operativo comercial', 'Claridad de roles y mapa de responsabilidades', 'Disciplina de forecast y revisión', 'Acompañamiento del equipo en los primeros ciclos']],
      ['Transición digital', 'Herramientas a la medida de la empresa que eres. La mayoría de las medianas no necesitan más software, necesitan usar bien el que ya tienen.', ['Diagnóstico del stack comercial', 'Implantación de CRM y reporting', 'Automatización donde tiene retorno', 'Plan de adopción y formación']] ] },
  fr: { eyebrow: 'Services', h1: 'Quatre façons de travailler ensemble',
    lead: "Chaque mission commence par un diagnostic et se termine par un KPI qui prouve si elle a fonctionné. Pas de forfait pour une activité non mesurable.",
    langs: ['Langues de travail', 'Espagnol, catalan, anglais et français', "Missions commerciales en Europe, Amériques, Moyen-Orient, Maghreb et Afrique, dans la langue de négociation de l’interlocuteur."],
    items: [
      ["Développement international et go-to-market", "Entrer sur un marché, ou corriger une entrée ratée. Sélection de distributeurs et comptes OEM, accords partenaires, architecture de prix et route vers le marché adaptée à votre marge.", ['Analyse de marché et de canal', 'Recherche et négociation de distributeurs et OEM', 'Structure de prix et de marge par marché', "Plan commercial de la première année avec responsables et dates"]],
      ['Intelligence commerciale fondée sur les données', "Vos données contiennent déjà la réponse. Je construis le reporting qui rend la décision suivante évidente et j’apprends à vos équipes à le lire.", ['Tableaux de bord pipeline, marge et portefeuille', 'Analyse de rentabilité par client et produit', "Modélisation des plans de commissions", 'Cadre de KPI avec cadence de revue']],
      ['Transformation agile et conduite du changement', "Un rythme opérationnel qui tient après le départ du consultant. Responsabilités claires, cycles courts et gouvernance qui rend la dérive visible tôt.", ['Conception du rythme opérationnel commercial', 'Clarté des rôles et des responsabilités', 'Discipline de prévision et de revue', "Accompagnement de l’équipe sur les premiers cycles"]],
      ['Transition numérique', "Des outils adaptés à l’entreprise que vous êtes. La plupart des PME n’ont pas besoin de plus de logiciels, mais d’utiliser correctement ceux dont elles disposent.", ['Diagnostic des outils commerciaux', 'Mise en place du CRM et du reporting', "Automatisation là où elle est rentable", "Plan d’adoption et formation"]] ] },
  ca: { eyebrow: 'Serveis', h1: 'Quatre maneres de treballar plegats',
    lead: 'Cada projecte comença amb un diagnòstic i acaba amb un KPI que demostra si va funcionar. Sense iguala per activitat que no es pugui mesurar.',
    langs: ['Idiomes de treball', 'Espanyol, català, anglès i francès', 'Treball comercial a Europa, Amèrica, Orient Mitjà, Magrib i Àfrica, en la llengua en què negocia l’altra part.'],
    items: [
      ['Desenvolupament de negoci internacional i go-to-market', 'Entrar en un mercat, o arreglar-ne un on es va entrar malament. Selecció de distribuïdors i comptes OEM, acords amb socis, arquitectura de preus i ruta al mercat segons el teu marge.', ['Anàlisi de mercat i canal', 'Cerca i negociació de distribuïdors i OEM', 'Estructura de preus i marge per mercat', 'Pla comercial del primer any amb responsables i dates']],
      ['Intel·ligència comercial basada en dades', 'Les teves dades ja contenen la resposta. Construeixo el reporting que fa evident la següent decisió i ensenyo l’equip a llegir-lo.', ['Quadres de comandament de pipeline, marge i cartera', 'Anàlisi de rendibilitat per client i producte', 'Modelització de plans de comissions', 'Marc de KPI amb cadència de revisió']],
      ['Transformació àgil i gestió del canvi', 'Ritme operatiu que aguanta quan el consultor marxa. Responsabilitats clares, cicles curts i governança que fa visible la desviació aviat.', ['Disseny del ritme operatiu comercial', 'Claredat de rols i mapa de responsabilitats', 'Disciplina de forecast i revisió', 'Acompanyament de l’equip en els primers cicles']],
      ['Transició digital', 'Eines a la mida de l’empresa que ets. La majoria de mitjanes no necessiten més programari, necessiten fer servir bé el que ja tenen.', ['Diagnòstic de l’stack comercial', 'Implantació de CRM i reporting', 'Automatització on té retorn', 'Pla d’adopció i formació']] ] }
};
pages['services'] = {};
for (const l of LANGS) {
  const s = sv[l];
  pages['services'][l] = { title: `${s.eyebrow} | Oriac Gimeno Consulting`, desc: s.lead, eyebrow: s.eyebrow, h1: s.h1, lead: s.lead,
    sections: [ { kind: 'servicecards', items: s.items },
                { kind: 'rich', cream: true, eyebrow: s.langs[0], h2: s.langs[1], lead: s.langs[2] } ] };
}

// ---- Contact ----
const ct = {
  en: ['Contact', "Let's talk", 'Tell me what is not working commercially and what you have already tried. If I am not the right person, I will say so and point you somewhere better.', 'Direct', 'Send a message', ['Email', 'Phone', 'LinkedIn', 'Based in'], ['Name', 'Email', 'Company', 'What are you trying to solve?', 'Send'], 'I accept the', 'privacy policy'],
  es: ['Contacto', 'Hablemos', 'Cuéntame qué no está funcionando en lo comercial y qué has probado ya. Si no soy la persona adecuada te lo diré y te orientaré hacia alguien mejor.', 'Directo', 'Envíame un mensaje', ['Email', 'Teléfono', 'LinkedIn', 'Ubicación'], ['Nombre', 'Email', 'Empresa', '¿Qué estás intentando resolver?', 'Enviar'], 'Acepto la', 'política de privacidad'],
  fr: ['Contact', 'Parlons-en', "Dites-moi ce qui ne fonctionne pas commercialement et ce que vous avez déjà essayé. Si je ne suis pas la bonne personne, je vous le dirai et vous orienterai.", 'Direct', 'Envoyer un message', ['Email', 'Téléphone', 'LinkedIn', 'Basé à'], ['Nom', 'Email', 'Entreprise', 'Que cherchez-vous à résoudre ?', 'Envoyer'], "J’accepte la", 'politique de confidentialité'],
  ca: ['Contacte', 'Parlem-ne', 'Explica’m què no funciona en l’àmbit comercial i què has provat ja. Si no sóc la persona adequada t’ho diré i t’orientaré cap a algú millor.', 'Directe', 'Envia’m un missatge', ['Email', 'Telèfon', 'LinkedIn', 'Ubicació'], ['Nom', 'Email', 'Empresa', 'Què estàs intentant resoldre?', 'Enviar'], 'Accepto la', 'política de privacitat']
};
pages['contact'] = {};
for (const l of LANGS) {
  const c = ct[l];
  pages['contact'][l] = { title: `${c[0]} | Oriac Gimeno Consulting`, desc: c[2], eyebrow: c[0], h1: c[1], lead: c[2],
    sections: [{ kind: 'contact', noForm: true, directH: c[3], formH: c[4], labels: c[5], fields: c[6], accept: c[7], privacy: c[8],
      todo: 'El formulario necesita un servicio que reciba los envíos. Formspree tiene plan gratuito: crea cuenta, copia tu ID y sustituye TU_ID en src/data/content.js. Si prefieres, borra el bloque del formulario y deja solo email y teléfono.' }] };
}

// ---- Privacy / legal ----
const pv = {
  en: { eyebrow: 'Legal', h1: 'Legal notice & privacy', l1: 'Legal notice', l1p: 'In compliance with Law 34/2002 on information society services and electronic commerce (LSSI-CE).',
    rows: [['Owner', 'Oriac Gimeno Lozano'], ['Trade name', 'Oriac Gimeno Consulting'], ['Tax ID (NIF)', NIF], ['Registered address', ADDRESS], ['Email', EMAIL], ['Phone', PHONE], ['Activity', 'Commercial strategy and business development consulting services']],
    l2: 'Privacy policy', l2p: 'In compliance with Regulation (EU) 2016/679 (GDPR) and Organic Law 3/2018 (LOPDGDD).',
    priv: [['Data controller', 'Oriac Gimeno Lozano, contactable at ' + EMAIL + ''], ['Purpose', 'to respond to enquiries submitted through this website and, where applicable, to manage a professional relationship.'], ['Legal basis', 'the consent of the data subject and the performance of a contract or pre-contractual measures.'], ['Recipients', 'data is not transferred to third parties except where legally required or to processors.'], ['Retention', 'for as long as the professional relationship lasts and thereafter for the periods required by law.'], ['Rights', 'access, rectification, erasure, objection, restriction and portability, by writing to the email above. You may also lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).']],
    l3: 'Cookies', l3p: 'This website uses no analytics, advertising or tracking cookies. Only strictly necessary technical cookies may be used to serve the site.' },
  es: { eyebrow: 'Legal', h1: 'Aviso legal y privacidad', l1: 'Aviso legal', l1p: 'En cumplimiento de la Ley 34/2002 de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE).',
    rows: [['Titular', 'Oriac Gimeno Lozano'], ['Nombre comercial', 'Oriac Gimeno Consulting'], ['NIF', NIF], ['Domicilio', ADDRESS], ['Email', EMAIL], ['Teléfono', PHONE], ['Actividad', 'Servicios de consultoría de estrategia comercial y desarrollo de negocio']],
    l2: 'Política de privacidad', l2p: 'En cumplimiento del Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).',
    priv: [['Responsable', 'Oriac Gimeno Lozano, contacto en ' + EMAIL + ''], ['Finalidad', 'atender las consultas enviadas a través de esta web y, en su caso, gestionar la relación profesional.'], ['Base jurídica', 'el consentimiento del interesado y la ejecución de un contrato o medidas precontractuales.'], ['Destinatarios', 'no se ceden datos a terceros salvo obligación legal o a encargados del tratamiento.'], ['Conservación', 'mientras dure la relación profesional y después durante los plazos legalmente exigidos.'], ['Derechos', 'acceso, rectificación, supresión, oposición, limitación y portabilidad, escribiendo al email anterior. También puede reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).']],
    l3: 'Cookies', l3p: 'Esta web no utiliza cookies de analítica, publicidad ni seguimiento. Solo pueden usarse cookies técnicas estrictamente necesarias para servir el sitio.' },
  fr: { eyebrow: 'Légal', h1: 'Mentions légales et confidentialité', l1: 'Mentions légales', l1p: "Conformément à la loi espagnole 34/2002 relative aux services de la société de l’information et au commerce électronique (LSSI-CE).",
    rows: [['Titulaire', 'Oriac Gimeno Lozano'], ['Nom commercial', 'Oriac Gimeno Consulting'], ['NIF', NIF], ['Adresse', ADDRESS], ['Email', EMAIL], ['Téléphone', PHONE], ['Activité', "Services de conseil en stratégie commerciale et développement d’affaires"]],
    l2: 'Politique de confidentialité', l2p: "Conformément au Règlement (UE) 2016/679 (RGPD) et à la loi organique 3/2018 (LOPDGDD).",
    priv: [['Responsable', 'Oriac Gimeno Lozano, contact : ' + EMAIL + ''], ['Finalité', "répondre aux demandes envoyées via ce site et, le cas échéant, gérer la relation professionnelle."], ['Base légale', "le consentement de la personne concernée et l’exécution d’un contrat ou de mesures précontractuelles."], ['Destinataires', "aucune donnée n’est cédée à des tiers sauf obligation légale ou sous-traitants."], ['Conservation', "pendant la durée de la relation professionnelle puis selon les délais légaux."], ['Droits', "accès, rectification, effacement, opposition, limitation et portabilité, en écrivant à l’email ci-dessus. Vous pouvez aussi saisir l’Agence espagnole de protection des données (www.aepd.es)."]],
    l3: 'Cookies', l3p: "Ce site n’utilise aucun cookie d’analyse, de publicité ou de suivi. Seuls des cookies techniques strictement nécessaires peuvent être utilisés." },
  ca: { eyebrow: 'Legal', h1: 'Avís legal i privacitat', l1: 'Avís legal', l1p: 'En compliment de la Llei 34/2002 de serveis de la societat de la informació i de comerç electrònic (LSSI-CE).',
    rows: [['Titular', 'Oriac Gimeno Lozano'], ['Nom comercial', 'Oriac Gimeno Consulting'], ['NIF', NIF], ['Domicili', ADDRESS], ['Email', EMAIL], ['Telèfon', PHONE], ['Activitat', 'Serveis de consultoria d’estratègia comercial i desenvolupament de negoci']],
    l2: 'Política de privacitat', l2p: 'En compliment del Reglament (UE) 2016/679 (RGPD) i la Llei Orgànica 3/2018 (LOPDGDD).',
    priv: [['Responsable', 'Oriac Gimeno Lozano, contacte a ' + EMAIL + ''], ['Finalitat', 'atendre les consultes enviades a través d’aquest web i, si escau, gestionar la relació professional.'], ['Base jurídica', 'el consentiment de la persona interessada i l’execució d’un contracte o mesures precontractuals.'], ['Destinataris', 'no es cedeixen dades a tercers excepte obligació legal o encarregats del tractament.'], ['Conservació', 'mentre duri la relació professional i després durant els terminis legalment exigits.'], ['Drets', 'accés, rectificació, supressió, oposició, limitació i portabilitat, escrivint a l’email anterior. També podeu reclamar davant l’Agència Espanyola de Protecció de Dades (www.aepd.es).']],
    l3: 'Cookies', l3p: 'Aquest web no utilitza cookies d’analítica, publicitat ni seguiment. Només es poden fer servir cookies tècniques estrictament necessàries.' }
};
pages['privacy'] = {};
for (const l of LANGS) {
  const p = pv[l];
  pages['privacy'][l] = { title: `${p.h1} | Oriac Gimeno Consulting`, desc: p.l1p, eyebrow: p.eyebrow, h1: p.h1, lead: '', noBand: true,
    sections: [{ kind: 'legal', ...p, todo: 'Datos fiscales ya completados. Para cambiar email, telefono, NIF o domicilio, edita las constantes del principio de este archivo.' }] };
}

// ================= CONTENIDO REAL (desde la web de Framer) =================

const aboutC = {
  en: { eyebrow:'About', h1:'AI does not close deals. People do. I govern the chain between the two.',
    lead:'Twenty years opening international markets, running a thirty-person team and a full P&L, and since 2021 a deliberate shift towards data, business intelligence and AI governance.',
    story:['My story','Two decades opening and running international B2B markets across five continents, from export management to full P&L responsibility for a team of thirty. Since 2021 I have moved deliberately towards data analytics, business intelligence and the governance of AI in commercial decisions, building a profile that is equally at home in a negotiation and in a dataset.'],
    mission:['Mission','Applying commercial AI governance to turn strategy into measurable growth, combining data intelligence, decision-making frameworks and the capacity to execute.'],
    vision:['Vision','To be the strategic advisor for companies that need analytical rigour, adaptive methods and execution, not just advice.'],
    valuesH:'Values', values:[['Rigour','Evidence before opinion.'],['Execution','Plans that reach the field.'],['Measurable impact','Every recommendation carries its KPI.'],['Continuous iteration','Adjust on data, not on instinct.'],['Executive trust','Straight answers, including the uncomfortable ones.']],
    figsH:'Key figures', figs:[['20','years of B2B experience'],['€8M','B2B portfolio managed'],['5','continents with active markets'],['30+','team led at peak']] },
  es: { eyebrow:'Sobre mí', h1:'La IA no cierra operaciones. Las personas sí. Yo gobierno la cadena entre ambas.',
    lead:'Veinte años abriendo mercados internacionales, dirigiendo un equipo de treinta personas y una cuenta de resultados completa, y desde 2021 un giro deliberado hacia los datos, el business intelligence y la gobernanza de la IA.',
    story:['Mi historia','Dos décadas abriendo y dirigiendo mercados B2B internacionales en cinco continentes, desde la dirección de exportación hasta la responsabilidad completa sobre la cuenta de resultados de un equipo de treinta personas. Desde 2021 he girado de forma deliberada hacia la analítica de datos, el business intelligence y la gobernanza de la IA en las decisiones comerciales, construyendo un perfil igual de cómodo en una negociación que en un conjunto de datos.'],
    mission:['Misión','Aplicar la gobernanza comercial de la IA para convertir la estrategia en crecimiento medible, combinando inteligencia de datos, marcos de decisión y capacidad de ejecución.'],
    vision:['Visión','Ser el asesor estratégico de las empresas que necesitan rigor analítico, métodos adaptativos y ejecución, no solo consejo.'],
    valuesH:'Valores', values:[['Rigor','La evidencia antes que la opinión.'],['Ejecución','Planes que llegan al terreno.'],['Impacto medible','Cada recomendación lleva su KPI.'],['Iteración continua','Ajustar con datos, no por intuición.'],['Confianza ejecutiva','Respuestas claras, también las incómodas.']],
    figsH:'Cifras clave', figs:[['20','años de experiencia B2B'],['8 M€','de cartera B2B gestionada'],['5','continentes con mercados activos'],['30+','personas en el equipo en su punto álgido']] },
  fr: { eyebrow:'À propos', h1:"L’IA ne conclut pas les affaires. Les personnes, si. Je gouverne la chaîne entre les deux.",
    lead:"Vingt ans à ouvrir des marchés internationaux, à diriger une équipe de trente personnes et un compte de résultat complet, et depuis 2021 un virage délibéré vers la donnée, la business intelligence et la gouvernance de l’IA.",
    story:['Mon parcours',"Deux décennies à ouvrir et piloter des marchés B2B internationaux sur cinq continents, de la direction export à la responsabilité complète du compte de résultat d’une équipe de trente personnes. Depuis 2021, j’ai pris un virage délibéré vers l’analyse de données, la business intelligence et la gouvernance de l’IA dans les décisions commerciales."],
    mission:['Mission',"Appliquer la gouvernance commerciale de l’IA pour transformer la stratégie en croissance mesurable, en combinant intelligence des données, cadres de décision et capacité d’exécution."],
    vision:['Vision',"Être le conseiller stratégique des entreprises qui ont besoin de rigueur analytique, de méthodes adaptatives et d’exécution, pas seulement de conseils."],
    valuesH:'Valeurs', values:[['Rigueur',"Les faits avant l’opinion."],['Exécution','Des plans qui atteignent le terrain.'],['Impact mesurable','Chaque recommandation porte son KPI.'],['Itération continue',"Ajuster sur les données, pas à l’instinct."],['Confiance exécutive','Des réponses franches, y compris les inconfortables.']],
    figsH:'Chiffres clés', figs:[['20',"ans d’expérience B2B"],['8 M€','de portefeuille B2B géré'],['5','continents avec marchés actifs'],['30+',"personnes dans l’équipe au plus fort"]] },
  ca: { eyebrow:'Sobre mi', h1:'La IA no tanca operacions. Les persones sí. Jo governo la cadena entre totes dues.',
    lead:'Vint anys obrint mercats internacionals, dirigint un equip de trenta persones i un compte de resultats complet, i des del 2021 un gir deliberat cap a les dades, el business intelligence i la governança de la IA.',
    story:['La meva història','Dues dècades obrint i dirigint mercats B2B internacionals a cinc continents, des de la direcció d’exportació fins a la responsabilitat completa sobre el compte de resultats d’un equip de trenta persones. Des del 2021 he girat de manera deliberada cap a l’analítica de dades, el business intelligence i la governança de la IA en les decisions comercials.'],
    mission:['Missió','Aplicar la governança comercial de la IA per convertir l’estratègia en creixement mesurable, combinant intel·ligència de dades, marcs de decisió i capacitat d’execució.'],
    vision:['Visió','Ser l’assessor estratègic de les empreses que necessiten rigor analític, mètodes adaptatius i execució, no només consell.'],
    valuesH:'Valors', values:[['Rigor','L’evidència abans que l’opinió.'],['Execució','Plans que arriben al terreny.'],['Impacte mesurable','Cada recomanació porta el seu KPI.'],['Iteració contínua','Ajustar amb dades, no per intuïció.'],['Confiança executiva','Respostes clares, també les incòmodes.']],
    figsH:'Xifres clau', figs:[['20','anys d’experiència B2B'],['8 M€','de cartera B2B gestionada'],['5','continents amb mercats actius'],['30+','persones a l’equip en el punt àlgid']] }
};

for (const l of LANGS) {
  const a = aboutC[l];
  pages['about'][l] = { title:`${a.eyebrow} | Oriac Gimeno Consulting`, desc:a.lead, eyebrow:a.eyebrow, h1:a.h1, lead:a.lead,
    sections:[
      { kind:'rich', eyebrow:a.story[0], h2:a.story[0], lead:a.story[1] },
      { kind:'split', cream:true, lEyebrow:a.mission[0], lH2:a.mission[0], lLead:a.mission[1], rEyebrow:a.vision[0], rTicks:[[a.vision[0]+'.', a.vision[1]]] },
      { kind:'cards', eyebrow:a.valuesH, h2:a.valuesH, items:a.values.map(v=>({h:v[0],p:v[1]})) },
      { kind:'stats', cream:true, eyebrow:a.figsH, h2:a.figsH, items:a.figs }
    ] };
}

// ---- Experience (cronología real; cargos e instituciones sin traducir) ----
const expEntries = [
  ['2003-2007','Bachelor of Business Administration','IQS Ramon Llull','edu'],
  ['2006','Junior Accounting Auditor','Audigest','job'],
  ['2007-2009','Export Manager & International Marketing Director','FNP Group','job'],
  ['2009-2011','Export Area Manager & KAM','Grupo Rayen','job'],
  ['2011','Export Area Manager & KAM, Americas & UK','CNA Group','job'],
  ['2012-2013','Executive Master in Marketing & Sales','ESADE Business School','edu'],
  ['2013','Executive Business Course, Digital Marketing','Santa Clara University, Leavey School of Business','edu'],
  ['2012-2021','Managing Director','Clínica Corachan, Institut Dr. Gimeno','job'],
  ['2021-','BD Consultant & Strategic Advisor','Oriac Gimeno Consulting','job'],
  ['2024','Big Data Pathway Certificate','CIFO','edu'],
  ['2025','Bootcamp Data Analytics','IT Academy, Barcelona Activa','edu'],
  ['2025-2026','Data Analyst Certificate','Universitat Politècnica de Catalunya','edu']
];
const expDesc = {
  en:['Economic and financial specialisation, the base for P&L management and commercial analysis.','Statutory audits of large Spanish companies across several sectors, under Spanish GAAP and IFRS.','International business development across 25 countries. Won a major Scandinavian retailer as a strategic key account.','Americas, Maghreb and Middle East. Portfolio of about 20% of group turnover, entry into large US and Middle Eastern retail chains, around 15% annual growth.','A €8M portfolio, about 9% of group revenue. Turned around the Mexican market after a subsidiary closure, with a 20% sales increase.','Go-to-market strategy, key account management, B2B sales and pricing.','Digital marketing strategy, with company visits and conferences in Silicon Valley.','Full P&L for a team growing from 8 to 30. Over 20% yearly revenue growth, digital transformation across ERP, digital radiology and Power BI, and a patient base above 30,000.','Deliberate shift towards data analytics, BI and AI, with a hybrid commercial and analytical profile. Python, SQL, Power BI and Azure AI.','Big data algorithms, Python, AI foundations, Spark, Hadoop and machine learning basics.','End-to-end analytics workflow, including visualisation, machine learning and generative AI tools.','Statistical analysis, Python, SQL and Power BI, with official university certification.'],
  es:['Especialización económico-financiera, base para la gestión de la cuenta de resultados y el análisis comercial.','Auditorías de cuentas de grandes empresas españolas en varios sectores, bajo PGC e IFRS.','Desarrollo de negocio internacional en 25 países. Captación de un gran distribuidor escandinavo como cuenta clave estratégica.','América, Magreb y Oriente Medio. Cartera de en torno al 20% de la facturación del grupo, entrada en grandes cadenas de EE. UU. y Oriente Medio y crecimiento anual cercano al 15%.','Cartera de 8 M€, en torno al 9% de los ingresos del grupo. Reconducción del mercado mexicano tras el cierre de la filial, con un 20% más de ventas.','Estrategia go-to-market, gestión de cuentas clave, venta B2B y pricing.','Estrategia de marketing digital, con visitas a empresas y conferencias en Silicon Valley.','Cuenta de resultados completa de un equipo que pasó de 8 a 30 personas. Más de un 20% de crecimiento anual de ingresos, transformación digital en ERP, radiología digital y Power BI, y una base de más de 30.000 pacientes.','Giro deliberado hacia la analítica de datos, el BI y la IA, con un perfil híbrido comercial y analítico. Python, SQL, Power BI y Azure AI.','Algoritmos de big data, Python, fundamentos de IA, Spark, Hadoop y bases de machine learning.','Flujo analítico de principio a fin, con visualización, machine learning y herramientas de IA generativa.','Análisis estadístico, Python, SQL y Power BI, con certificación universitaria oficial.'],
  fr:["Spécialisation économique et financière, base de la gestion du compte de résultat et de l’analyse commerciale.","Audits légaux de grandes entreprises espagnoles dans plusieurs secteurs, selon les normes espagnoles et IFRS.","Développement international dans 25 pays. Acquisition d’un grand distributeur scandinave comme compte clé stratégique.","Amériques, Maghreb et Moyen-Orient. Portefeuille représentant environ 20% du chiffre d’affaires du groupe, entrée dans de grandes chaînes américaines et moyen-orientales, croissance annuelle proche de 15%.","Portefeuille de 8 M€, environ 9% des revenus du groupe. Redressement du marché mexicain après la fermeture de la filiale, avec 20% de ventes en plus.","Stratégie go-to-market, gestion des comptes clés, vente B2B et pricing.","Stratégie de marketing digital, avec visites d’entreprises et conférences dans la Silicon Valley.","Compte de résultat complet d’une équipe passée de 8 à 30 personnes. Plus de 20% de croissance annuelle, transformation digitale en ERP, radiologie numérique et Power BI, et plus de 30 000 patients.","Virage délibéré vers l’analyse de données, la BI et l’IA, avec un profil hybride commercial et analytique. Python, SQL, Power BI et Azure AI.","Algorithmes big data, Python, fondamentaux de l’IA, Spark, Hadoop et bases du machine learning.","Chaîne analytique complète, visualisation, machine learning et outils d’IA générative.","Analyse statistique, Python, SQL et Power BI, avec certification universitaire officielle."],
  ca:['Especialització economicofinancera, base per a la gestió del compte de resultats i l’anàlisi comercial.','Auditories de comptes de grans empreses espanyoles en diversos sectors, sota PGC i IFRS.','Desenvolupament de negoci internacional a 25 països. Captació d’un gran distribuïdor escandinau com a compte clau estratègic.','Amèrica, Magrib i Orient Mitjà. Cartera al voltant del 20% de la facturació del grup, entrada en grans cadenes dels EUA i Orient Mitjà i creixement anual proper al 15%.','Cartera de 8 M€, al voltant del 9% dels ingressos del grup. Redreçament del mercat mexicà després del tancament de la filial, amb un 20% més de vendes.','Estratègia go-to-market, gestió de comptes clau, venda B2B i pricing.','Estratègia de màrqueting digital, amb visites a empreses i conferències a Silicon Valley.','Compte de resultats complet d’un equip que va passar de 8 a 30 persones. Més d’un 20% de creixement anual d’ingressos, transformació digital en ERP, radiologia digital i Power BI, i una base de més de 30.000 pacients.','Gir deliberat cap a l’analítica de dades, el BI i la IA, amb un perfil híbrid comercial i analític. Python, SQL, Power BI i Azure AI.','Algoritmes de big data, Python, fonaments d’IA, Spark, Hadoop i bases de machine learning.','Flux analític de principi a fi, amb visualització, machine learning i eines d’IA generativa.','Anàlisi estadística, Python, SQL i Power BI, amb certificació universitària oficial.']
};
const expHead = { en:['Experience','Twenty years, five continents','From export management to full P&L responsibility, and from there to data and AI governance.'],
  es:['Experiencia','Veinte años, cinco continentes','De la dirección de exportación a la responsabilidad completa sobre la cuenta de resultados, y de ahí a los datos y la gobernanza de la IA.'],
  fr:['Expérience','Vingt ans, cinq continents',"De la direction export à la responsabilité complète du compte de résultat, puis vers la donnée et la gouvernance de l’IA."],
  ca:['Experiència','Vint anys, cinc continents','De la direcció d’exportació a la responsabilitat completa sobre el compte de resultats, i d’aquí a les dades i la governança de la IA.'] };

for (const l of LANGS) {
  const h = expHead[l];
  pages['experience'][l] = { title:`${h[0]} | Oriac Gimeno Consulting`, desc:h[2], eyebrow:h[0], h1:h[1], lead:h[2],
    sections:[{ kind:'timeline', items: expEntries.map((e,i)=>({ year:e[0], title:e[1], org:e[2], type:e[3], desc:expDesc[l][i] })) }] };
}

// ---- Cases ----
const caseItems = [
  ['Institut Dr. Gimeno','P&L, 20% YoY growth and full digital transformation','20%'],
  ['Walmart USA','Market entry via bottom-up strategy',''],
  ['CNA Group','Market turnaround, €400K recovery and 20% growth in 12 months','€400K'],
  ['FNP Group','25-country export network and Biltema as strategic key account','25'],
  ['IBS Implant','EU market entry, AEMPS authorisation and EC-REP representation',''],
  ['Berta Lozano Interiors','Artisan furniture supply chain from West Africa','']
];
const caseDesc = {
  en:['Full profit and loss responsibility, sustained growth above 20% year on year and digital transformation across ERP, digital radiology and Power BI.','Market entry into the United States built from the ground up rather than through a central listing.','Market turnaround after a subsidiary closure, recovering €400K of stranded stock and delivering 20% growth within twelve months.','Export network built across 25 countries, with Biltema won as a strategic key account.','Entry into the European Union market, including AEMPS authorisation and European authorised representative status.','Supply chain for artisan furniture sourced from West Africa.'],
  es:['Responsabilidad completa sobre la cuenta de resultados, crecimiento sostenido por encima del 20% interanual y transformación digital en ERP, radiología digital y Power BI.','Entrada en el mercado de Estados Unidos construida desde abajo en lugar de por referenciación central.','Reconducción del mercado tras el cierre de la filial, con recuperación de 400 K€ de stock inmovilizado y un 20% de crecimiento en doce meses.','Red de exportación construida en 25 países, con Biltema captado como cuenta clave estratégica.','Entrada en el mercado de la Unión Europea, con autorización de la AEMPS y representación como EC-REP.','Cadena de suministro de mobiliario artesanal desde África Occidental.'],
  fr:["Responsabilité complète du compte de résultat, croissance soutenue supérieure à 20% par an et transformation digitale en ERP, radiologie numérique et Power BI.","Entrée sur le marché des États-Unis construite par le bas plutôt que par un référencement central.","Redressement du marché après la fermeture de la filiale, avec récupération de 400 K€ de stock immobilisé et 20% de croissance en douze mois.","Réseau export construit dans 25 pays, avec Biltema comme compte clé stratégique.","Entrée sur le marché de l’Union européenne, avec autorisation de l’AEMPS et statut de représentant autorisé européen.","Chaîne d’approvisionnement de mobilier artisanal depuis l’Afrique de l’Ouest."],
  ca:['Responsabilitat completa sobre el compte de resultats, creixement sostingut per sobre del 20% interanual i transformació digital en ERP, radiologia digital i Power BI.','Entrada al mercat dels Estats Units construïda des de baix en lloc de per referenciació central.','Redreçament del mercat després del tancament de la filial, amb recuperació de 400 K€ d’estoc immobilitzat i un 20% de creixement en dotze mesos.','Xarxa d’exportació construïda a 25 països, amb Biltema captat com a compte clau estratègic.','Entrada al mercat de la Unió Europea, amb autorització de l’AEMPS i representació com a EC-REP.','Cadena de subministrament de mobiliari artesanal des d’Àfrica Occidental.']
};
const caseHead = { en:['Cases','What this has produced','Selected results from commercial engagements across healthcare, retail, industry and medical devices.'],
  es:['Casos','Qué ha producido esto','Resultados seleccionados de proyectos comerciales en sanidad, retail, industria y producto sanitario.'],
  fr:['Cas','Ce que cela a produit','Résultats choisis de missions commerciales dans la santé, le retail, l’industrie et le dispositif médical.'],
  ca:['Casos','Què ha produït això','Resultats seleccionats de projectes comercials en sanitat, retail, indústria i producte sanitari.'] };
for (const l of LANGS) {
  const h = caseHead[l];
  pages['cases'][l] = { title:`${h[0]} | Oriac Gimeno Consulting`, desc:h[2], eyebrow:h[0], h1:h[1], lead:h[2],
    sections:[
      { kind:'caselist', items: caseItems.map((c,i)=>({ org:c[0], headline:c[1], desc:caseDesc[l][i] })) },
      { kind:'quotes', pending:true, cream:true, eyebrow:h[0], h2:'Clients', items:['Furniture importer, Spain','Interior design studio, Barcelona','Founder, Menorca'] }
    ] };
}

// ---- Credentials ----
const credItems = [
  ['Bachelor in Business Administration','IQS Ramon Llull'],['Executive Master in Marketing & Sales','ESADE Business School'],
  ['Executive Business Course','Santa Clara University, Leavey School of Business'],['Data Analyst Certificate','Universitat Politècnica de Catalunya'],
  ['Bootcamp Data Analytics','IT Academy, Barcelona Activa'],['Big Data Specialist Certificate','CIFO'],
  ['Negotiation Professional Certificate','ANI'],['Advanced Business Development: Communication and Negotiation','NASBA'],
  ['Business Development: Strategic Planning','LinkedIn'],['AI for Organizational Leaders','Microsoft'],
  ['Generative AI Professional Certificate','Microsoft'],['Microsoft Azure AI Professional Certificate','Microsoft'],
  ['Business Analysis Professional Certificate','Microsoft'],['AI Regulations for Business Leaders (EU AI Act)','LinkedIn'],
  ['Building AI Competencies in Business Development Teams','NASBA'],['Atlassian Agile Project Management Professional','Atlassian']
];
const credDesc = {
  en:['Economic and financial specialisation, covering P&L and commercial analysis.','Go-to-market design, pricing, key account management and B2B sales management.','Digital marketing strategy, focused on acquisition and performance.','Power BI, Python, SQL and statistical analysis.','SQL, Python, Power BI, ETL, EDA and predictive modelling.','Big data algorithms, Python and AI foundations.','B2B deal frameworks, distributor agreements and stakeholder alignment.','Negotiation applied to international business development.','Market entry, growth levers and opportunity mapping.','AI governance, adoption strategy and leadership decision frameworks.','Generative AI foundations, model selection and applied business use.','Model deployment, cognitive services and AI integration in workflows.','Turning business requirements into analytical solutions and process improvements.','Compliance framework for business and data roles.','AI tool integration and capability building in commercial teams.','Scrum and Kanban for cross-functional projects.'],
  es:['Especialización económico-financiera, con cuenta de resultados y análisis comercial.','Diseño go-to-market, pricing, gestión de cuentas clave y dirección de ventas B2B.','Estrategia de marketing digital, centrada en captación y rendimiento.','Power BI, Python, SQL y análisis estadístico.','SQL, Python, Power BI, ETL, EDA y modelización predictiva.','Algoritmos de big data, Python y fundamentos de IA.','Marcos de acuerdo B2B, contratos de distribución y alineación de interlocutores.','Negociación aplicada al desarrollo de negocio internacional.','Entrada en mercado, palancas de crecimiento y mapa de oportunidades.','Gobernanza de la IA, estrategia de adopción y marcos de decisión directiva.','Fundamentos de IA generativa, selección de modelos y uso aplicado al negocio.','Despliegue de modelos, servicios cognitivos e integración de IA en los flujos de trabajo.','Convertir requisitos de negocio en soluciones analíticas y mejoras de proceso.','Marco de cumplimiento para perfiles de negocio y de datos.','Integración de herramientas de IA y desarrollo de capacidades en equipos comerciales.','Scrum y Kanban para proyectos transversales.'],
  fr:["Spécialisation économique et financière, compte de résultat et analyse commerciale.","Conception go-to-market, pricing, gestion des comptes clés et direction des ventes B2B.","Stratégie de marketing digital, acquisition et performance.","Power BI, Python, SQL et analyse statistique.","SQL, Python, Power BI, ETL, EDA et modélisation prédictive.","Algorithmes big data, Python et fondamentaux de l’IA.","Cadres d’accord B2B, contrats de distribution et alignement des parties prenantes.","Négociation appliquée au développement international.","Entrée sur le marché, leviers de croissance et cartographie des opportunités.","Gouvernance de l’IA, stratégie d’adoption et cadres de décision.","Fondamentaux de l’IA générative, choix de modèles et usage métier.","Déploiement de modèles, services cognitifs et intégration de l’IA.","Transformer les besoins métier en solutions analytiques et améliorations de processus.","Cadre de conformité pour les fonctions métier et data.","Intégration d’outils d’IA et montée en compétence des équipes commerciales.","Scrum et Kanban pour des projets transverses."],
  ca:['Especialització economicofinancera, amb compte de resultats i anàlisi comercial.','Disseny go-to-market, pricing, gestió de comptes clau i direcció de vendes B2B.','Estratègia de màrqueting digital, centrada en captació i rendiment.','Power BI, Python, SQL i anàlisi estadística.','SQL, Python, Power BI, ETL, EDA i modelització predictiva.','Algoritmes de big data, Python i fonaments d’IA.','Marcs d’acord B2B, contractes de distribució i alineació d’interlocutors.','Negociació aplicada al desenvolupament de negoci internacional.','Entrada al mercat, palanques de creixement i mapa d’oportunitats.','Governança de la IA, estratègia d’adopció i marcs de decisió directiva.','Fonaments d’IA generativa, selecció de models i ús aplicat al negoci.','Desplegament de models, serveis cognitius i integració d’IA als fluxos de treball.','Convertir requisits de negoci en solucions analítiques i millores de procés.','Marc de compliment per a perfils de negoci i de dades.','Integració d’eines d’IA i desenvolupament de capacitats en equips comercials.','Scrum i Kanban per a projectes transversals.']
};
const credHead = { en:['Credentials','The academic and professional foundation','Every credential here reflects commercial execution backed by data, governance and technical rigour.'],
  es:['Credenciales','La base académica y profesional','Cada credencial responde a ejecución comercial respaldada por datos, gobernanza y rigor técnico.'],
  fr:['Références','La base académique et professionnelle',"Chaque référence reflète une exécution commerciale appuyée sur la donnée, la gouvernance et la rigueur technique."],
  ca:['Credencials','La base acadèmica i professional','Cada credencial respon a execució comercial recolzada per dades, governança i rigor tècnic.'] };
for (const l of LANGS) {
  const h = credHead[l];
  pages['credentials'][l] = { title:`${h[0]} | Oriac Gimeno Consulting`, desc:h[2], eyebrow:h[0], h1:h[1], lead:h[2],
    sections:[{ kind:'credlist', items: credItems.map((c,i)=>({ name:c[0], org:c[1], desc:credDesc[l][i] })) }] };
}

// Ya tienen contenido real: solo el blog sigue pendiente.
DRAFT.length = 0;
DRAFT.push('blog');
