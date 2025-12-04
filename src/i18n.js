import { createI18n } from 'vue-i18n';

const messages = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      education: 'Education',
      experience: 'Experience',
      contact: 'Contact',
    },
    hero: {
      greeting: 'Hi, I\'m',
      name: 'Robin Chouker',
      role: 'Software / Web Developer',
      subtitle:
        'I build modern web applications with Vue, Node.js, and a strong focus on usability.',
      ctaPrimary: 'Contact me',
      ctaSecondary: 'Download CV',
    },
    about: {
      title: 'About Me',
      text: `I'm a web developer and student at HTL Rennweg. I love building clean, modern web
interfaces and applications. My current focus is on Vue and Node.js, and I enjoy helping
students improve how they learn with projects like TickTack.`,
    },
    skills: {
      title: 'Skills',
      subtitle: 'Technologies I use regularly',
      items: ['HTML', 'CSS', 'JavaScript', 'Vue', 'Node.js'],
    },
    education: {
      title: 'Education',
      school: 'HTL Rennweg',
      program: 'Student · Focus on Web Development',
      period: 'Since 2025',
      description:
        'Learning software engineering fundamentals with a strong emphasis on modern web technologies and project-based work.',
    },
    experience: {
      title: 'Experience',
      ticktackTitle: 'TickTack – Study Time Optimizer',
      ticktackRole: 'Personal project',
      ticktackDescription:
        'TickTack is a project where I help students study more effectively by improving how they manage and use their study time.',
    },
    contact: {
      title: 'Contact',
      subtitle: 'Feel free to reach out for projects, questions, or just to say hi.',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      submit: 'Send message',
      success: 'Thank you! Your message has been sent (demo).',
      errors: {
        required: 'This field is required.',
        email: 'Please enter a valid email address.',
        minMessage: 'Please write at least 10 characters.',
      },
    },
    footer: {
        text: `Imprint
      Robin Chouker
      Hauptstraße 14, 2211 Pillichsdorf
      Email: 2035@htl.rennweg.at
      
      Information according to § 5 ECG / § 14 UGB / § 24 MedienG
      
      No liability for external links. All content on this website is protected by copyright.`,
      },
    lang: {
      en: 'EN',
      de: 'DE',
    },
  },
  de: {
    nav: {
      home: 'Start',
      about: 'Über mich',
      skills: 'Fähigkeiten',
      education: 'Ausbildung',
      experience: 'Erfahrung',
      contact: 'Kontakt',
    },
    hero: {
      greeting: 'Hallo, ich bin',
      name: 'Robin Chouker',
      role: 'Software- / Webentwickler',
      subtitle:
        'Ich entwickle moderne Webanwendungen mit Vue, Node.js und einem starken Fokus auf Usability.',
      ctaPrimary: 'Schreib mir',
      ctaSecondary: 'Lebenslauf herunterladen',
    },
    about: {
      title: 'Über mich',
      text: `Ich bin Webentwickler und Schüler an der HTL Rennweg. Ich liebe es, klare, moderne Weboberflächen und Anwendungen zu bauen. 
Mein aktueller Fokus liegt auf Vue und Node.js, und ich helfe Schülern mit Projekten wie TickTack, besser zu lernen.`,
    },
    skills: {
      title: 'Fähigkeiten',
      subtitle: 'Technologien, die ich regelmäßig verwende',
      items: ['HTML', 'CSS', 'JavaScript', 'Vue', 'Node.js'],
    },
    education: {
      title: 'Ausbildung',
      school: 'HTL Rennweg',
      program: 'Schüler · Schwerpunkt Webentwicklung',
      period: 'Seit 2025',
      description:
        'Ich lerne die Grundlagen der Softwareentwicklung mit einem starken Fokus auf moderne Webtechnologien und praxisnahe Projekte.',
    },
    experience: {
      title: 'Erfahrung',
      ticktackTitle: 'TickTack – Lernzeit-Optimierer',
      ticktackRole: 'Eigenes Projekt',
      ticktackDescription:
        'TickTack ist ein Projekt, mit dem ich Schülern helfe, effektiver zu lernen, indem sie ihre Lernzeit besser planen und nutzen.',
    },
    contact: {
      title: 'Kontakt',
      subtitle:
        'Melde dich gerne für Projekte, Fragen oder einfach nur, um Hallo zu sagen.',
      name: 'Name',
      email: 'E-Mail',
      message: 'Nachricht',
      submit: 'Nachricht senden',
      success: 'Danke! Deine Nachricht wurde gesendet (Demo).',
      errors: {
        required: 'Dieses Feld ist erforderlich.',
        email: 'Bitte gib eine gültige E-Mail-Adresse ein.',
        minMessage: 'Bitte schreibe mindestens 10 Zeichen.',
      },
    },
    footer: {
        text: `Impressum
      Robin Chouker
      Haupstraße 14, 2211 Pillichsdorf
      E-Mail: 2035@htl.rennweg.at
      
      Angaben gemäß § 5 ECG / § 14 UGB / § 24 MedienG
      
      Keine Haftung für externe Links. Alle Inhalte dieser Website sind urheberrechtlich geschützt.`,
      },
    lang: {
      en: 'EN',
      de: 'DE',
    },
  },
};

export const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages,
});


