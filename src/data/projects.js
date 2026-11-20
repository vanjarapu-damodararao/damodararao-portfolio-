/* =========================================================
   PROJECTS: the single place to add or edit your work.
   Only real projects go here. No placeholders.

   Every project chooses a `layout`, which decides how it is shown:
     'product'   → a full case-study sheet (screens, architecture,
                   feature status). Best for an app you built.
     'elevation' → big browser frame that scrolls the full page on hover
                   (best for WordPress / full websites; tall screenshot).
     'cut'       → split view: code on the left, result on the right.
     'motion'    → three frames that fan out like an animation sequence.
     'list'      → a row in the "More projects" list with a hover preview.

   Images: put files in /public/projects/ and reference them like
   '/projects/my-site-full.jpg'.
   ========================================================= */

export const projects = [
  {
    id: 'leadpilot',
    layout: 'product',
    title: 'LeadPilot',
    subtitle: 'Full-Stack CRM & WordPress Lead Automation Platform',
    kind: 'Independent project · not client work',
    status: 'In active development · live beta',
    meta: ['2026', 'Solo build'],

    summary:
      'A CRM for freelancers, agencies and small businesses. It catches every enquiry sent through a WordPress contact form, turns it into a lead, and helps a team follow it up until it is won or lost.',
    overview: [
      ['Problem', 'Website enquiries land in an inbox and get lost: no status, no owner, no follow-up date.'],
      ['Solution', 'A custom PHP plugin sends each form submission to LeadPilot, where it appears instantly in a shared pipeline.'],
      ['My role', 'Everything: product design, the React interface, the SQL schema and security rules, and the WordPress plugin.'],
    ],
    stack: ['React.js', 'React Router', 'Supabase', 'PostgreSQL', 'SQL', 'PHP', 'WordPress plugin', 'REST API'],

    // How an enquiry travels through the system (all of this is built)
    architecture: [
      { step: 'Website', name: 'WordPress form', text: 'Contact Form 7, WPForms, Elementor Forms or Gravity Forms' },
      { step: 'PHP', name: 'LeadPilot Connector', text: 'Custom plugin (v1.1.2) that hooks into form submissions' },
      { step: 'API', name: 'REST endpoint', text: 'Authenticated with a per-workspace API key' },
      { step: 'Data', name: 'PostgreSQL', text: 'SQL schema, row-level security, triggers that write the activity log' },
      { step: 'Interface', name: 'React dashboard', text: 'Pipeline, lead details and live updates' },
    ],

    // Honest status for every feature: 'built' | 'partial' | 'planned'
    features: [
      ['Lead collection from websites', 'built'],
      ['Customer management', 'built'],
      ['Lead status tracking', 'built'],
      ['Search and filtering', 'built'],
      ['Internal notes', 'built'],
      ['Dashboard analytics', 'built'],
      ['WordPress integration', 'built', 'plugin v1.1.2'],
      ['Follow-up scheduling', 'partial', 'dates built · reminders planned'],
      ['Email notifications', 'partial', 'email history built · automatic alerts planned'],
      ['Multi-step enquiry forms', 'planned'],
    ],

    // Screenshots: real app, fictional demo data only
    screens: [
      { src: '/projects/leadpilot/dashboard.png', label: 'Dashboard', alt: 'LeadPilot dashboard: pipeline summary, conversion chart and upcoming follow-ups, with demo data' },
      { src: '/projects/leadpilot/leads.png', label: 'Leads', alt: 'LeadPilot leads table with search, status tabs and filters, with demo data' },
      { src: '/projects/leadpilot/lead-detail.png', label: 'Lead details', alt: 'LeadPilot lead details: stage stepper, enquiry, activity timeline and follow-up, with demo data' },
      { src: '/projects/leadpilot/wordpress.png', label: 'WordPress', alt: 'LeadPilot WordPress integration page: connection status, incoming enquiries and plugin settings, with demo data' },
    ],
    mobileScreen: { src: '/projects/leadpilot/mobile.png', alt: 'LeadPilot dashboard on a phone, with demo data' },
    screensNote: 'Screens from the real app, filled with fictional demo data.',

    // Links: null shows a "coming soon" button that can't be clicked
    demoUrl: null, // public demo login: coming soon
    appUrl: 'https://leadpilot-app-3648.netlify.app', // the production app (sign-in required)
    githubUrl: null, // set when the repository is public
  },
];
