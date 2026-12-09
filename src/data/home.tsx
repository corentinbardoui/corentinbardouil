// Textes de la page d'accueil, repris tels quels des maquettes.
import type { ReactNode } from "react";
import { PROFILES, SHOW_CONTENT, type Lang } from "./site";

type Door = { title: string; desc: string };
type Item = { label: string; title: string; text: string };
type Card = { cover: ReactNode; format: string; title: string; url: string };

type HomeCopy = {
  // Haut de page : le statut dans l'étiquette, puis la promesse en titre (comme la bannière LinkedIn).
  statut: string;
  promesse: string;
  doorsLabel: string;
  contentTag: string;
  companyTag: string;
  price: string;
  doors: { content: Door; company: Door; session: Door };
  portraitAlt: string;
  aboutTitle: string;
  aboutLead: string;
  story: ReactNode[];
  quote: string;
  today: ReactNode;
  sharing: {
    title: string;
    lead: string;
    linkedinTitle: string;
    linkedinText: string;
    follow: string;
    // Contenus mis en avant. Renseigner les « url » avant d'activer la section :
    // sans adresse, une carte s'affiche sans lien.
    featured: { kicker: string; coverTitle: string; format: string; title: string; text: string; cta: string; url: string };
    cards: Card[];
  };
  band: {
    kicker: string;
    title: string;
    problem: string;
    method: string;
    answer: string;
    cta: string;
    note: string;
    examplesLabel: string;
    examples: Item[];
  };
  session: {
    title: string;
    lead: string;
    formatLabel: string;
    format: string[];
    topics: { title: string; items: string[] }[];
    howTitle: string;
    steps: { title: string; text: string }[];
    book: string;
    priceNote: string;
  };
};

function Linkedin({ children }: { children: ReactNode }) {
  return (
    <a href={PROFILES.linkedin} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

export const home: Record<Lang, HomeCopy> = {
  fr: {
    statut: "Ingénieur et fondateur",
    promesse: "Je relie la tech aux vrais enjeux des entreprises.",
    doorsLabel: "Par où continuer",
    contentTag: "Contenus",
    companyTag: "Pour votre entreprise",
    price: "199 €",
    doors: {
      content: { title: "L’IA, vue du terrain", desc: "Comment l’IA change nos métiers, et comment l’utiliser concrètement." },
      company: { title: "Mettez l’IA au travail", desc: "Intégrée à vos process, avec vos équipes, là où elle fait gagner du temps." },
      session: { title: "Avancez en une heure", desc: "Un sujet précis, et vous repartez avec vos prochaines étapes, par écrit." },
    },
    portraitAlt: "Portrait de Corentin Bardouil",
    aboutTitle: "Qui je suis",
    aboutLead: "Aujourd’hui, j’intègre l’IA directement dans les process métiers des équipes. Mon ambition est de relier la tech aux vrais enjeux des entreprises, pour déployer ce qui leur apporte une valeur réelle.",
    story: [
      <>
        Depuis l’enfance, <strong>j’ai besoin de comprendre comment fonctionne le monde qui m’entoure</strong>. Cette curiosité m’a conduit à IMT Atlantique, où j’ai travaillé à la conception d’un nanosatellite avec le CNES, avant de me spécialiser en ingénierie biomédicale à Madrid. C’est au CEA que j’ai découvert l’intelligence artificielle, en l’appliquant à l’analyse d’images du ciel nocturne de La Réunion. ChatGPT n’existait pas encore, et j’étais loin d’imaginer que cette technologie transformerait un jour mon métier.
      </>,
      <>
        J’ai ensuite rejoint un cabinet de conseil en stratégie et en organisation, où j’ai accompagné pendant près de trois ans des banques et des assureurs. J’y ai appris à éclairer les décisions d’un comité de direction et à fédérer directions, équipes métiers et techniques autour d’un même projet. J’y ai aussi vu des mois de réunions s’écouler sans résultat tangible. Cette expérience m’a convaincu <strong>qu’on consacre trop de temps à parler de la technologie, et pas assez à s’en servir</strong>.
      </>,
      <>
        J’ai alors choisi de construire. Avec deux amis, nous avons fondé <a href="https://orya.care">Orya</a>, un bracelet connecté dédié à la sécurité des enfants. Je n’avais jamais développé d’application, et <strong>cinq mois plus tard, toute la technologie était en production</strong>. Ce projet m’a tout appris. J’ai depuis lancé <a href="https://intake.fr">Intake</a>, une application de préparation de course pour le trail, et plusieurs entreprises m’ont confié leurs projets tech.
      </>,
      <>
        En menant ces projets, j’ai vu l’IA transformer profondément ma façon de travailler. Pourtant, dans beaucoup d’entreprises, elle reste cantonnée à une fenêtre de discussion, et <strong>le quotidien des équipes n’a presque pas changé</strong>.
      </>,
    ],
    quote: "Avec l’IA, presque tout est devenu faisable. Reste à savoir où elle fera vraiment gagner du temps et de l’argent à votre entreprise.",
    today: (
      <>
        À mes yeux, la suite se joue maintenant. <strong>L’IA quitte cette fenêtre de discussion pour s’intégrer aux process</strong>, et travaille aux côtés des équipes comme un nouveau collaborateur, que l’on forme et que l’on encadre. C’est pourquoi j’en ai fait mon métier. Je pars du quotidien des équipes, j’avance par étapes, et je construis des solutions qui durent.{" "}
        {SHOW_CONTENT ? (
          <>Et ici, je partage ce que j’apprends en chemin, y compris ce qui ne fonctionne pas.</>
        ) : (
          <>
            Et sur <Linkedin>LinkedIn</Linkedin>, je partage ce que j’apprends en chemin, y compris ce qui ne fonctionne pas.
          </>
        )}
      </>
    ),
    sharing: {
      title: "Ce que je partage",
      lead: "Comment l’IA change nos métiers, les choix qu’elle impose aux dirigeants, et comment l’utiliser concrètement.",
      linkedinTitle: "Sur LinkedIn",
      linkedinText: "Des posts, des carrousels et des vidéos, tirés du terrain.",
      follow: "Suivre sur LinkedIn",
      featured: {
        kicker: "La méthode",
        coverTitle: "Construire ou brancher ?",
        format: "LinkedIn, vidéo",
        title: "Construire ou brancher : la question à poser avant tout projet IA",
        text: "Utiliser, brancher, construire : trois options, dans cet ordre. Et le coût qu’on oublie toujours, l’entretien.",
        cta: "Regarder la vidéo",
        url: "",
      },
      cards: [
        { cover: <>La maison <br />de l’IA</>, format: "LinkedIn, carrousel", title: "L’IA est une ressource : modèle, harness, outils et contexte", url: "" },
        { cover: <>Le MCP, <br />la prise universelle</>, format: "LinkedIn, vidéo", title: "Comment une IA se branche sur vos logiciels, sans tout redévelopper", url: "" },
        { cover: <>Une journée <br />au garage</>, format: "LinkedIn, carrousel", title: "Trois frictions du quotidien, ce que l’IA fait à chaque étape, et ce qui reste humain", url: "" },
      ],
    },
    band: {
      kicker: "Pour votre entreprise",
      title: "Intégrer l’IA dans vos process métiers internes.",
      problem: "Beaucoup d’entreprises utilisent déjà ChatGPT, Claude ou Copilot. Pourtant, au quotidien, presque rien n’a changé : on copie, on colle, on relance à la main.",
      method: "Les outils sont là, il manque la méthode.",
      answer: "Nous partons de vos process pour repérer où l’IA fait vraiment gagner du temps, puis la mettre en place avec vos équipes.",
      cta: "Parlons de votre entreprise",
      note: "Premier échange de 15 minutes, offert.",
      examplesLabel: "Exemples de tâches",
      examples: [
        { label: "Pilotage", title: "Préparer le reporting mensuel", text: "Chiffres réunis, écarts commentés" },
        { label: "Commercial", title: "Préparer la fiche prospect", text: "Avant chaque rendez-vous" },
        { label: "Service client", title: "Répondre aux demandes clients", text: "Triées, avec une réponse à valider" },
      ],
    },
    session: {
      title: "Un échange 1:1",
      lead: "Une heure avec moi pour avancer sur un sujet précis. Vous arrivez avec votre question, on la travaille ensemble, et vous repartez avec une décision plus claire et les prochaines étapes, par écrit.",
      formatLabel: "Le format",
      format: ["1 heure", "En visio", "Compte rendu sous 24 heures", "199 €"],
      topics: [
        { title: "Entreprendre", items: ["Lancer un projet, de l’idée au premier client", "Construire seul, recruter ou s’associer", "Tenir dans la durée"] },
        { title: "L’IA dans votre activité", items: ["Ce que l’IA change pour votre métier", "Vos outils et vos usages au quotidien", "Challenger une idée de produit IA"] },
        { title: "Votre vision tech et business", items: ["Relire votre feuille de route produit", "Arbitrer un choix technique structurant", "Aligner la tech sur votre modèle économique"] },
      ],
      howTitle: "Comment ça se passe",
      steps: [
        { title: "Choisissez un créneau", text: "Dans l’agenda, selon vos disponibilités." },
        { title: "Présentez votre sujet", text: "En quelques lignes, avec vos documents si besoin." },
        { title: "Réglez pour confirmer", text: "Le paiement valide le rendez-vous." },
        { title: "Recevez le compte rendu", text: "Sous 24 heures, les pistes et les prochaines étapes, par écrit." },
      ],
      book: "Réserver un échange",
      priceNote: "199 €, réservé aux professionnels.",
    },
  },
  en: {
    statut: "Engineer and founder",
    promesse: "I connect tech to the real challenges businesses face.",
    doorsLabel: "Where to go next",
    contentTag: "Content",
    companyTag: "For your company",
    price: "€199",
    doors: {
      content: { title: "AI, from the field", desc: "How AI is changing our jobs, and how to put it to use in practice." },
      company: { title: "Put AI to work", desc: "Built into your processes, with your teams, where it truly saves time." },
      session: { title: "Move forward in an hour", desc: "One specific topic, and you leave with your next steps, in writing." },
    },
    portraitAlt: "Portrait of Corentin Bardouil",
    aboutTitle: "About me",
    aboutLead: "Today, I integrate AI directly into teams’ business processes. My ambition is to connect tech to the real challenges businesses face, and to deploy what brings them real value.",
    story: [
      <>
        Since childhood, <strong>I’ve needed to understand how the world around me works</strong>. That curiosity led me to IMT Atlantique, where I worked on the design of a nanosatellite with CNES, the French space agency, before specializing in biomedical engineering in Madrid. It was at CEA that I discovered artificial intelligence, applying it to the analysis of night-sky images over Réunion Island. ChatGPT didn’t exist yet, and I was far from imagining that this technology would one day transform my work.
      </>,
      <>
        I then joined a strategy and organization consulting firm, where I spent nearly three years working with banks and insurers. I learned to inform the decisions of an executive committee and to bring leadership, business and technical teams together around a shared project. I also saw months of meetings go by without tangible results. That experience convinced me that <strong>we spend too much time talking about technology, and not enough time using it</strong>.
      </>,
      <>
        So I chose to build. With two friends, we founded <a href="https://orya.care">Orya</a>, a connected bracelet designed for children’s safety. I had never developed an app, and <strong>five months later, all the technology was in production</strong>. That project taught me everything. Since then, I’ve launched <a href="https://intake.fr">Intake</a>, a race preparation app for trail running, and several companies have entrusted me with their tech projects.
      </>,
      <>
        Leading these projects, I saw AI profoundly transform the way I work. Yet in many companies, it remains confined to a chat window, and <strong>teams’ day-to-day work has barely changed</strong>.
      </>,
    ],
    quote: "With AI, almost anything has become possible. Now the question is where it will truly save your company time and money.",
    today: (
      <>
        To me, what comes next is happening now. <strong>AI is leaving that chat window to become part of processes</strong>, working alongside teams like a new team member you train and supervise. That’s why I’ve made it my profession. I start from how teams actually work, move forward step by step, and build solutions that last.{" "}
        {SHOW_CONTENT ? (
          <>And here, I share what I learn along the way, including what doesn’t work.</>
        ) : (
          <>
            And on <Linkedin>LinkedIn</Linkedin>, I share what I learn along the way, including what doesn’t work.
          </>
        )}
      </>
    ),
    sharing: {
      title: "What I share",
      lead: "How AI is changing our jobs, the choices it puts in front of leaders, and how to put it to use in practice.",
      linkedinTitle: "On LinkedIn",
      linkedinText: "Posts, carousels and videos, drawn from the field.",
      follow: "Follow on LinkedIn",
      featured: {
        kicker: "The method",
        coverTitle: "Build or plug in?",
        format: "LinkedIn, video",
        title: "Build or plug in: the question to ask before any AI project",
        text: "Use, plug in, build: three options, in that order. And the cost everyone forgets: maintenance.",
        cta: "Watch the video",
        url: "",
      },
      cards: [
        { cover: <>The house <br />of AI</>, format: "LinkedIn, carousel", title: "AI as a resource: model, harness, tools and context", url: "" },
        { cover: <>MCP, <br />the universal plug</>, format: "LinkedIn, video", title: "How AI plugs into your software without rebuilding everything", url: "" },
        { cover: <>A day <br />at the garage</>, format: "LinkedIn, carousel", title: "Three everyday frictions, what AI does at each step, and what stays human", url: "" },
      ],
    },
    band: {
      kicker: "For your company",
      title: "Bring AI into your internal business processes.",
      problem: "Many companies already use ChatGPT, Claude or Copilot. Yet day to day, almost nothing has changed: people copy, paste and chase things up by hand.",
      method: "The tools are there. What’s missing is the method.",
      answer: "We start from your processes to find where AI really saves time, then put it in place with your teams.",
      cta: "Let’s talk about your company",
      note: "Free 15-minute first call.",
      examplesLabel: "Example tasks",
      examples: [
        { label: "Management", title: "Prepare the monthly report", text: "Figures gathered, variances explained" },
        { label: "Sales", title: "Prepare the prospect brief", text: "Before every meeting" },
        { label: "Customer service", title: "Answer customer requests", text: "Sorted, with a reply ready to approve" },
      ],
    },
    session: {
      title: "A 1:1 session",
      lead: "One hour with me to move forward on a specific topic. You bring your question, we work on it together, and you leave with a clearer decision and the next steps, in writing.",
      formatLabel: "The format",
      format: ["1 hour", "Video call, in French", "Written summary within 24 hours", "€199"],
      topics: [
        { title: "Entrepreneurship", items: ["Launching a project, from idea to first customer", "Going solo, hiring or teaming up", "Going the distance"] },
        { title: "AI in your business", items: ["What AI changes in your line of work", "Your tools and day-to-day practices", "Stress-testing an AI product idea"] },
        { title: "Your tech and business vision", items: ["Reviewing your product roadmap", "Making a major technical call", "Aligning tech with your business model"] },
      ],
      howTitle: "How it works",
      steps: [
        { title: "Pick a time slot", text: "In the calendar, whenever suits you." },
        { title: "Describe your topic", text: "In a few lines, with your documents if needed." },
        { title: "Pay to confirm", text: "Payment confirms the booking." },
        { title: "Get your summary", text: "Within 24 hours, the options and next steps, in writing." },
      ],
      book: "Book a session",
      priceNote: "€199, for professionals only.",
    },
  },
};
