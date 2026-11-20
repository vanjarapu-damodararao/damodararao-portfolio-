/* =========================================================
   SITE DETAILS: edit this file to update your personal info.
   Social links with url: null show as "link to be added".
   ========================================================= */

export const site = {
  name: 'Damodara Rao',
  title: 'Creative Web Developer · React.js Developer',
  shortTitle: 'Creative Web Developer',
  tagline: ['Websites & web applications,', 'from interface to database.'],
  intro:
    '2+ years building client websites and business web applications with React, PHP and WordPress. Currently a Web Developer at The Go-To Guy!',

  // Facts shown under the intro: who I work for, and the featured project
  proof: [
    { label: 'Now', text: 'Web Developer, The Go-To Guy!' },
    { label: 'Before', text: 'Software Developer, Bigapple' },
    { label: 'Featured', text: 'LeadPilot ↓', href: '#work' },
  ],

  // Résumé PDF: put the file in /public (e.g. /Damodara-Rao-Resume.pdf) and set the path.
  // While null, the button shows as "coming soon" and is not clickable.
  resumeUrl: null,

  // Set to false to hide the "Available" badge in the hero
  available: true,
  availabilityText: 'Open to developer roles & freelance work',

  email: 'dhamuvanjarapu2002@gmail.com',
  emailIsPlaceholder: false,
  phone: '+91 77290 51654',
  location: 'Vizianagaram, India',

  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/damodararao-vanjarapu' },
    { label: 'GitHub', url: 'https://github.com/vanjarapu-damodararao' },
    { label: '+91 77290 51654', url: 'tel:+917729051654' },
  ],
};

// Main navigation (order shown in the menu bar)
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];
