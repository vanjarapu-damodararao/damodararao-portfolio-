/* =========================================================
   EVERYTHING ON THE SITE COMES FROM THE RESUME.
   Update the resume first, then this file.
   ========================================================= */

export const person = {
  name: 'Vanjarapu Damodararao',
  role: 'Web developer',
  lede: '3 years building client websites and business applications with React, PHP (Laravel) and WordPress.',
  email: 'dhamuvanjarapu2002@gmail.com',
  phone: '+91 7729051654',
  resume: '/Vanjarapu_DamodaraRao_Resume.pdf',
  photo: { src: '/images/portrait-suit-cut.webp', width: 900, height: 1125 },
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/damodararao-vanjarapu' },
    { label: 'GitHub', url: 'https://github.com/vanjarapu-damodararao' },
  ],
};

/* Hero diagram: where each technology was used.
   `id` also picks the colour (--c-<id> in site.css). */
export const places = [
  { id: 'gtg', name: 'The Go-To Guy!', note: 'Current job', href: '#experience' },
  { id: 'big', name: 'Bigapple Lifestyle', note: 'Previous job', href: '#experience' },
  { id: 'own', name: 'Personal projects', note: '2026', href: '#projects' },
  { id: 'old', name: 'Earlier projects', note: 'ERP and time tracking', href: '#earlier' },
];
export const used = [
  ['Webflow', ['gtg']],
  ['WordPress', ['gtg', 'own']],
  ['PHP', ['gtg', 'big', 'own']],
  ['React', ['gtg', 'big', 'own', 'old']],
  ['Laravel', ['gtg', 'big', 'old']],
  ['REST APIs', ['big']],
  ['Postman', ['big']],
  ['PostgreSQL', ['own']],
  ['Supabase', ['own']],
  ['MSSQL', ['old']],
  ['Node.js', ['old']],
  ['Electron', ['old']],
  ['MongoDB', ['old']],
];

export const jobs = [
  {
    id: 'gtg', title: 'Web Developer', company: 'The Go-To Guy!', about: 'Creative digital agency',
    from: '06/2025', to: 'Present',
    duties: [
      'Build and maintain client websites in React, PHP, Laravel, WordPress and Webflow.',
      'Take sites from development through deployment, and fix technical and SEO issues after launch.',
      'Work with designers and stakeholders to turn brand requirements into responsive pages.',
    ],
  },
  {
    id: 'big', title: 'Software Developer', company: 'Bigapple Lifestyle Pvt. Ltd.', about: 'Product company building web applications and internal platforms',
    from: '12/2023', to: '06/2025',
    duties: [
      'Built and maintained web applications in React and Laravel, including backend features and REST APIs.',
      'Implemented role-based user management and improved application performance and reliability.',
      'Designed, tested (Postman) and delivered full-stack features with cross-functional teams.',
    ],
  },
];

export const skills = [
  ['Languages', ['JavaScript (ES6+)', 'PHP', 'SQL', 'HTML5', 'CSS3']],
  ['Frameworks and libraries', ['React', 'React Router', 'Laravel', 'jQuery', 'Bootstrap']],
  ['CMS and site builders', ['WordPress', 'WordPress plugins', 'Elementor', 'Webflow', 'Framer']],
  ['Databases and backend', ['PostgreSQL', 'MySQL', 'MSSQL', 'MongoDB', 'Supabase', 'REST APIs', 'AJAX', 'JSON']],
  ['Tools', ['Git', 'GitHub', 'Postman', 'Vite', 'Netlify']],
];

export const projects = [
  {
    id: 'leadpilot', name: 'LeadPilot', what: 'CRM and WordPress lead capture', year: 'Personal project, 2026',
    url: 'https://leadpilot-app-3648.netlify.app',
    stack: ['React', 'Supabase', 'PostgreSQL', 'PHP', 'WordPress'],
    points: [
      'A React pipeline for WordPress form enquiries with status, owner, notes, follow-ups and live updates.',
      'A PHP plugin for Contact Form 7, WPForms, Elementor and Gravity Forms. Contact Form 7 was tested on a live site.',
      'A 9-table PostgreSQL schema with row-level security and triggers that log status changes.',
      'Fixed lost leads on sites with broken mail by sending the lead before WordPress attempts its own email.',
    ],
    screens: [
      ['Dashboard', '/projects/leadpilot/dashboard.png', 'LeadPilot dashboard with pipeline summary and conversion chart, demo data'],
      ['Leads', '/projects/leadpilot/leads.png', 'LeadPilot leads table with search, status tabs and filters, demo data'],
      ['Lead', '/projects/leadpilot/lead-detail.png', 'LeadPilot lead page with stage stepper, enquiry and activity timeline, demo data'],
      ['WordPress', '/projects/leadpilot/wordpress.png', 'LeadPilot WordPress page with connection status and incoming enquiries, demo data'],
    ],
  },
  {
    id: 'proofline', name: 'Proofline', what: 'Client portal for design studios', year: 'Personal project, 2026',
    url: 'https://proofline-studio-14104.netlify.app',
    stack: ['React', 'Supabase Auth', 'PostgreSQL', 'Storage', 'Realtime'],
    points: [
      'A dashboard that shows whether the studio or the client must act next on each task, design and invoice.',
      'Design review with pinned comments, sign-off and new versions, updating live on both sides.',
      'Clients are restricted to their own projects with row-level security that hides drafts. File links expire in one hour.',
    ],
    screens: [
      ['Today', '/projects/proofline/today.jpg', 'Proofline Today screen split into On your desk and With clients, demo data'],
      ['Runway', '/projects/proofline/runway.jpg', 'Proofline project runway across ten weeks and a money ribbon, demo data'],
      ['Review', '/projects/proofline/review.jpg', 'Proofline design review with numbered comment pins on a menu page design, demo data'],
      ['Portal', '/projects/proofline/portal.jpg', 'Proofline client portal opening on Your sign-off is needed, demo data'],
      ['Project', '/projects/proofline/project.jpg', 'Proofline project page with stage path, designs and what is waiting, demo data'],
    ],
  },
];

export const earlier = [
  { name: 'DR.ERP', stack: 'React, Laravel, MSSQL', text: 'SaaS ERP with CRM, HRMS and administration modules and reports.' },
  { name: 'Actracker', stack: 'Node.js, Electron, MongoDB, AWS S3', text: 'Time-tracking app for desktop and web, with user dashboards.' },
];

/* Hero: what the rotating line can say. All from the resume. */
export const builds = ['websites', 'web applications', 'WordPress plugins'];

/* "What I can do", taken from the job duties above. */
export const abilities = [
  ['Client websites', 'Build and maintain sites in React, PHP, Laravel, WordPress and Webflow.'],
  ['Launch and after', 'Take sites from development to deployment, then fix technical and SEO issues.'],
  ['Responsive pages', 'Turn brand requirements from designers and stakeholders into responsive pages.'],
  ['Web applications', 'Build applications in React and Laravel, with backend features and REST APIs.'],
  ['User roles', 'Implement role-based user management and improve performance and reliability.'],
  ['Tested features', 'Design, test with Postman and deliver full-stack features with a team.'],
];

export const nav = [
  ['about', 'About'], ['skills', 'Skills'], ['experience', 'Experience'], ['projects', 'Work'], ['contact', 'Contact'],
];
