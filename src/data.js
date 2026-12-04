/**
 * All portfolio project content lives here, not in the JSX.
 *
 * - The Projects page maps over `projects` to draw one card per project.
 * - Each `id` becomes a detail page URL: /projects/case-study/<id>.
 * - Projects with a `caseStudy` get the full case study on their detail page;
 *   the others get a shorter summary page built from the card fields.
 *
 * Image and PDF paths are relative to the public/ folder. Components turn them
 * into full URLs with asset() in src/asset.js.
 */

export const projects = [
  {
    id: 'recipeplan',
    title: 'RecipePlan',
    subtitle: 'Recipe Finder & Meal Planner · October – November 2026',
    category: 'Full Stack Development',
    image: 'images/recipeplan.png',
    imageAlt: 'RecipePlan home page with recipe search and feature cards',
    imagePosition: 'top',
    techStack: ['JavaScript', 'Firebase', 'Tailwind CSS', 'TheMealDB API'],
    description: [
      'Built sign-up, login and Google sign-in, the two-step diet and allergy onboarding, and the profile page as team lead.',
      'Implemented diet and allergy warnings that flag or hide clashing recipes, and a language switcher supporting 130+ languages.',
      'Wrote the Firestore security rules and led integration, merging the team’s work and fixing bugs across features.',
    ],
    githubLink: 'https://github.com/kahlen2008/webprogproject',
    demoLink: 'https://kahlen2008.github.io/webprogproject/',
    caseStudy: {
      kicker: 'Full Stack Web App Case Study',
      intro:
        'As the team lead and one of the full-stack developers on this project, I was tasked with building the Accounts & Preferences Module — the part of the platform that keeps every recipe safe for each user’s diet and allergies.',
      stats: [
        { icon: 'fas fa-utensils', label: 'Project', value: 'RecipePlan Platform' },
        { icon: 'fas fa-user-tie', label: 'Role', value: 'Team Lead & Full-Stack Developer' },
        { icon: 'fas fa-bullseye', label: 'Focus', value: 'Diet & Allergy Safety' },
        { icon: 'fas fa-layer-group', label: 'My Scope', value: 'Accounts & Preferences Module' },
      ],
      overview: {
        heading: 'Find Recipes. Plan Meals. Cook With Confidence.',
        text: 'RecipePlan brings searching, saving and planning meals into one place. Users set their diet and allergies once, and every recipe is checked against them. They can save favourites, rate recipes, plan breakfast, lunch and dinner for the week, and get one combined shopping list. It all syncs to their account, so it follows them from phone to laptop.',
      },
      techIntro: 'Every technology behind RecipePlan and how I used it.',
      tech: [
        { icon: 'fab fa-js', name: 'JavaScript', sub: 'ES Modules', text: 'Plain HTML, CSS and JavaScript with no framework or build step. Each page has its own module, and I wrote the shared modules for accounts, preferences, languages and data that every other page imports.' },
        { icon: 'fas fa-wind', name: 'Tailwind CSS', sub: 'Styling & Tailwind CLI', text: 'Kept every page on the same colours, spacing and components. I also set up the Tailwind CLI to pre-build the stylesheet for the busiest pages, so they no longer wait on the CDN to load.' },
        { icon: 'fas fa-user-shield', name: 'Firebase Authentication', sub: 'Email & Google Sign-in', text: 'Email and password accounts with an enforced password policy, Google sign-in, password reset and account deletion, with every Firebase error turned into a plain-English message.' },
        { icon: 'fas fa-database', name: 'Cloud Firestore', sub: 'NoSQL Database', text: 'Stores each user’s profile, favourites, weekly plans, shopping lists and reviews. I designed the schema and wrote the read and write helpers the rest of the team built their features on.' },
        { icon: 'fas fa-shield-alt', name: 'Firestore Security Rules', sub: 'Data Protection', text: 'Server-side rules so users can only ever touch their own data, and reviews are rejected unless they have exactly the right fields, 1 to 5 stars and a comment under 300 characters.' },
        { icon: 'fas fa-utensils', name: 'TheMealDB API', sub: 'Recipe Data', text: 'The source of every recipe. It has no allergen data, so my checker reads the ingredient names it returns to work out which recipes clash with a user’s diet or allergies.' },
        { icon: 'fas fa-language', name: 'Google Translate', sub: 'Language Switcher', text: 'Translates the whole site into 130+ languages. Searches typed in other languages are translated to English before they reach TheMealDB, and cached so repeat searches are instant.' },
        { icon: 'fas fa-hard-drive', name: 'Web Storage API', sub: 'Local Caching', text: 'A local copy of the account and preferences lets pages draw straight away while Firebase is still loading, and keeps preferences working even when the connection is slow.' },
        { icon: 'fab fa-github', name: 'GitHub Actions', sub: 'CI/CD & Hosting', text: 'I set up the workflows that deploy the site to GitHub Pages and Firebase Hosting on every merge to main, plus preview deploys for pull requests.' },
      ],
      toolkitIntro: 'The responsibilities I owned and the skills I used on this project.',
      responsibilities: [
        { icon: 'fas fa-users-cog', label: 'Team Lead' },
        { icon: 'fas fa-key', label: 'Accounts & Sign-in' },
        { icon: 'fas fa-list-check', label: 'Onboarding & Profile' },
        { icon: 'fas fa-triangle-exclamation', label: 'Diet & Allergy Checker' },
        { icon: 'fas fa-shield-alt', label: 'Security Rules' },
        { icon: 'fas fa-code-merge', label: 'Integration & Fixes' },
      ],
      skills: [
        { icon: 'fas fa-lock', label: 'Authentication' },
        { icon: 'fas fa-table', label: 'NoSQL Data Modelling' },
        { icon: 'fas fa-shield-halved', label: 'Firestore Rules' },
        { icon: 'fas fa-magnifying-glass', label: 'Keyword Matching' },
        { icon: 'fas fa-globe', label: 'Internationalisation' },
        { icon: 'fas fa-plug', label: 'API Design for a Team' },
        { icon: 'fab fa-git-alt', label: 'Git Branching & PRs' },
        { icon: 'fas fa-mobile-screen', label: 'Responsive UI' },
      ],
      journeyIntro: 'A structured walkthrough of my contribution across each phase.',
      journey: [
        {
          title: 'The Problem',
          text: 'Deciding what to cook every day takes more effort than it should. Recipes are scattered across websites, bookmarks and notes, so people search, compare and then forget what they found. For anyone with a diet or a food allergy it is worse: every ingredient list has to be read by hand, and one missed ingredient can make a meal unsafe.',
          points: [
            { icon: 'fas fa-triangle-exclamation', title: 'Core Challenge', text: 'No single place to find, check and plan meals. Allergy checks were manual, plans and shopping lists lived in separate apps, and nothing followed users across devices.' },
            { icon: 'fas fa-crosshairs', title: 'Project Scope', text: 'Build a recipe finder and weekly meal planner with accounts, diet and allergy warnings, favourites, ratings and one combined shopping list, all synced to the cloud.' },
          ],
          note: { icon: 'fas fa-earth-asia', title: 'Why a Language Switcher?', text: 'I built RecipePlan while on exchange at Gachon University in South Korea, surrounded by international students from all over the world. Not everyone is comfortable reading English, so I came up with the idea of a language switcher: anyone can use the site and search for recipes in their own language, from Korean to Vietnamese to Spanish.' },
        },
        {
          title: 'My Role',
          text: 'As team lead and one of the full-stack developers, I owned the Accounts & Preferences Module: everything about who the user is, what they can eat and keeping their data safe. I also set up how the team worked together and brought everyone’s features into one site.',
          points: [
            { icon: 'fas fa-server', title: 'Backend', text: 'Firebase Authentication, the Firestore schema and its helper functions, and the security rules that protect every user’s data.' },
            { icon: 'fas fa-palette', title: 'Frontend', text: 'Login and sign-up pages, the two-step onboarding, the profile and settings page, and the language switcher in the navbar.' },
            { icon: 'fas fa-users-cog', title: 'Team Lead', text: 'Split the work by feature and file, documented the shared functions everyone called, and reviewed and merged work from the dev branch into main.' },
            { icon: 'fas fa-rocket', title: 'Integration & Deployment', text: 'Set up automatic deploys with GitHub Actions and fixed bugs across features so the whole site worked as one product.' },
          ],
        },
        {
          title: 'Solution Design',
          text: 'I designed the path a user takes from signing up to seeing only recipes that are safe for them, so their preferences are set once and then checked everywhere automatically.',
          workflow: [
            { title: 'User Creates an Account', text: 'Sign up with email or Google. Passwords need 8+ characters, a number and a special character, enforced both in the form and by Firebase.' },
            { title: 'Two-Step Onboarding', text: 'Pick from 9 diets, then 9 allergens. Each step saves straight away, so leaving halfway never loses progress.' },
            { title: 'Every Recipe Is Checked', text: 'Each recipe’s ingredients are matched against the user’s diet and allergies on search results, favourites, the recipe page and the planner.' },
            { title: 'Warn, Hide or Swap', text: 'Clashing recipes get a warning badge, can be hidden completely, ask for confirmation before joining the meal plan, and suggest up to 3 swaps per ingredient.' },
          ],
          points: [
            { icon: 'fas fa-database', title: 'Data Architecture', text: 'One Firestore document per user, with favourites, weekly meal plans, shopping lists and rated recipes stored underneath it, so all of a user’s data can be found and deleted together.' },
            { icon: 'fas fa-magnifying-glass', title: 'Checker Design', text: 'Keyword groups for each diet and allergen, each with its own exceptions, so ingredients are matched on meaning rather than just on matching words.' },
          ],
        },
        {
          title: 'Problems I Solved',
          text: 'Building something people trust with their allergies and their accounts meant finding and fixing the cases where things could quietly go wrong.',
          points: [
            { icon: 'fas fa-egg', title: 'False Allergy Warnings', text: 'Problem: simple word matching flagged coconut milk as dairy, butter beans as butter and eggplant as eggs. Fix: added exception phrases to every keyword group, so warnings only appear for real matches.' },
            { icon: 'fas fa-user-xmark', title: 'Half-Deleted Accounts', text: 'Problem: Firebase can refuse to delete an account after the data is already gone. Fix: the app checks the user signed in recently first, then removes their reviews, favourites, plans and profile before the account itself.' },
            { icon: 'fas fa-link-slash', title: 'Unsafe Redirects', text: 'Problem: the redirect link after login could be edited to send users to another website. Fix: a check that only allows pages on RecipePlan’s own site.' },
            { icon: 'fas fa-earth-asia', title: 'Searches in Other Languages', text: 'Problem: TheMealDB only understands English, so non-English searches found nothing. Fix: searches are translated to English first, while allergy checks always run on the original English ingredients.' },
            { icon: 'fas fa-id-card', title: 'Missing Profiles', text: 'Problem: some new accounts could end up without a profile in the database. Fix: every login now makes sure the user’s profile exists before continuing.' },
            { icon: 'fas fa-gauge-high', title: 'Slow First Load', text: 'Problem: the Tailwind CDN and sign-in checks blocked the home page from showing. Fix: a pre-built stylesheet, compressed images and a delayed sign-in check so the page appears first.' },
          ],
        },
        {
          title: 'Outcomes & Impact',
          text: 'My module turned RecipePlan from a recipe search into a personal tool that knows what each user can eat and keeps their data safe.',
          points: [
            { icon: 'fas fa-shield-heart', title: 'Safer Browsing', text: 'Users set their diet and allergies once and every recipe is checked for them, with clear wording that the warnings are a helper, not a guarantee.' },
            { icon: 'fas fa-mobile-screen', title: 'One Account Everywhere', text: 'Preferences, favourites and plans sync to the cloud, so they follow users from their phone to their laptop.' },
            { icon: 'fas fa-globe', title: 'Open to More People', text: 'With 130+ languages, international students and anyone else can use the site and search for recipes in the language they are most comfortable with.' },
            { icon: 'fas fa-code-merge', title: 'Faster Teamwork', text: 'Shared, documented functions let everyone build their features in parallel and plug them together without rewriting each other’s code.' },
          ],
        },
      ],
    },
  },
  {
    id: 'factoriq',
    title: 'FactorIQ',
    subtitle: 'Facility Management System · June – August 2026',
    category: 'Full Stack Development',
    image: 'images/factoriq.png',
    imageAlt: 'FactorIQ platform dashboard screenshot',
    techStack: ['Next.js', 'Firebase', 'Firestore', 'Scikit-Learn', 'Vertex AI'],
    description: [
      'Developed the facility management module for environmental monitoring, HACCP compliance, incident management, and zone monitoring.',
      'Designed Firestore (NoSQL) data structures for real-time sensor data, compliance logs, incidents, and predictive alerts.',
      'Built Scikit-learn predictive alerts to forecast environmental threshold breaches.',
      'Integrated Vertex AI for image-based pest and hygiene detection with automatic incident creation.',
    ],
    caseStudy: {
      kicker: 'Full Stack App Development Case Study',
      intro:
        'As a Full Stack Developer on this project, I architected the Facility Module — driving smart monitoring, compliance tracking, and automated environmental alerts.',
      stats: [
        { icon: 'fas fa-building', label: 'Client', value: 'F&B Client' },
        { icon: 'fas fa-laptop-code', label: 'Role', value: 'Full Stack Developer' },
        { icon: 'fas fa-cogs', label: 'Focus', value: 'Facility Module' },
        { icon: 'fas fa-robot', label: 'Key Tech', value: 'Vertex AI & Scikit-Learn' },
      ],
      overview: {
        heading: 'Smarter Operations. Automated Compliance.',
        text: 'FactorIQ is a comprehensive facility management platform that modernises daily operations for manufacturing plants. The system tackles manual monitoring, loading bay congestion, and a lack of integrated AI tracking. Through automated anomaly detection, live spatial views, and real-time alerts, it enhances tenant experience and drastically reduces security and compliance risks.',
      },
      techIntro: 'The core technologies I utilised to engineer the Facility Module.',
      tech: [
        { icon: 'fas fa-brain', name: 'Vertex AI', sub: 'Vision Models', text: 'Powered the computer vision pipelines to automatically process camera frames. Used pre-trained and fine-tuned models to identify pest presence and hygiene violations, drawing precise bounding boxes over incidents.' },
        { icon: 'fas fa-chart-area', name: 'Scikit-Learn', sub: 'Predictive ML', text: 'Built regression models (SGDRegressor) to analyse historical sensor data. This allowed the system to forecast environmental threshold breaches before they occurred and trigger pre-emptive alerts.' },
        { icon: 'fas fa-fire', name: 'Firebase', sub: 'Firestore NoSQL', text: 'Engineered highly scalable Firestore schemas to ingest millions of real-time sensor readings. Utilised automated TTL (Time-To-Live) policies for lifecycle management to maintain fast query performance.' },
        { icon: 'fab fa-react', name: 'Next.js', sub: 'App Framework', text: 'Acted as the full-stack React framework for building the centralised Command Hub. Leveraged its robust routing and server-side capabilities to deliver a fast, SEO-friendly, and highly interactive user interface.' },
        { icon: 'fab fa-python', name: 'Python', sub: 'ML Services', text: 'Served as the core language for all machine learning microservices. Handled data preprocessing pipelines, Scikit-learn model training, and API integrations with Vertex AI endpoints.' },
        { icon: 'fab fa-js', name: 'TypeScript', sub: 'Frontend Logic', text: 'Ensured type safety across the Next.js frontend application. Created strict interfaces for API responses, sensor data models, and incident reports to drastically reduce runtime errors.' },
        { icon: 'fab fa-react', name: 'React 19', sub: 'Component UI', text: 'Leveraged the latest React 19 features to build highly reusable, stateful components. Managed complex dashboard interactions and real-time data visualisations seamlessly without performance bottlenecks.' },
        { icon: 'fas fa-wind', name: 'Tailwind CSS', sub: 'Styling', text: 'Streamlined the styling process with utility-first CSS classes. Enabled rapid UI iteration and ensured consistent, responsive design across all devices and screen sizes.' },
        { icon: 'fab fa-telegram-plane', name: 'Telegram API', sub: 'Automated Alerts', text: 'Integrated with the backend workflow engines to route critical predictive alerts and unacknowledged hygiene incidents instantly to facility managers’ mobile devices for rapid resolution.' },
      ],
      toolkitIntro: 'A comprehensive overview of the skills and responsibilities I handled during this project.',
      responsibilities: [
        { icon: 'fas fa-brain', label: 'AI Integration' },
        { icon: 'fas fa-project-diagram', label: 'Workflow Logic' },
        { icon: 'fas fa-server', label: 'Backend Architecture' },
        { icon: 'fas fa-palette', label: 'Frontend Development' },
        { icon: 'fas fa-database', label: 'Database Design' },
        { icon: 'fas fa-cogs', label: 'System Design' },
      ],
      skills: [
        { icon: 'fas fa-layer-group', label: 'Full-Stack Development' },
        { icon: 'fas fa-table', label: 'NoSQL Database' },
        { icon: 'fas fa-chart-area', label: 'Predictive ML' },
        { icon: 'fas fa-eye', label: 'Vision Detection' },
        { icon: 'fas fa-exchange-alt', label: 'Real-Time Sync' },
        { icon: 'fas fa-shield-alt', label: 'Server-Side Actions' },
        { icon: 'fas fa-file-code', label: 'Component UI Design' },
        { icon: 'fas fa-route', label: 'Next.js Routing' },
      ],
      journeyIntro: 'A structured walkthrough of the Facility Module and its core capabilities.',
      journey: [
        {
          title: 'The Problem Statement',
          text: 'The client faced immense challenges in manually monitoring 10-30 entry points across the facility footprint, resulting in unsustainable manpower costs and inefficient shift planning. Furthermore, a complete lack of integrated AI systems meant there was no automated way to instantly detect compliance issues, log hygiene data, track dynamic environments, or escalate critical safety alerts to management before they escalated.',
          points: [
            { icon: 'fas fa-industry', title: 'Asset & Manpower Heavy', text: 'Heavy reliance on physical patrols and shift workers to ensure security and compliance across numerous facility zones.' },
            { icon: 'fas fa-brain', title: 'Lack of AI Monitoring', text: 'No central automated system to log hygiene, detect anomalies, or forecast environmental threshold breaches.' },
          ],
        },
        {
          title: 'Client Expectations',
          text: 'To solve these critical bottlenecks, the client required a robust, unified ecosystem that could deliver AI-driven safety protocols, seamless environmental tracking, and significantly less manual monitoring. The goal was to drastically cut down reaction times and allow staff to focus on higher-value operational work instead of endless patrolling.',
          points: [
            { icon: 'fas fa-thermometer-half', title: 'Environment & Logistics', text: 'Monitor environmental conditions continuously while tracking operations across the entire facility footprint.' },
            { icon: 'fas fa-shield-virus', title: 'AI Safety & Compliance', text: 'Use automated algorithms to spot security and hygiene issues without manual intervention.' },
          ],
        },
        {
          title: 'The Facility Module Solution',
          text: 'I architected the Facility Module, engineering core capabilities for an end-to-end Command Hub spanning environmental monitoring, predictive alerts, and AI-driven compliance tracking backed by robust Firestore NoSQL data schemas.',
          points: [
            { icon: 'fas fa-database', title: 'Real-Time Data & TTL', text: 'Engineered highly scalable Firestore structures to ingest millions of sensor readings, using automated TTL (Time-To-Live) policies for lifecycle management without performance hits.' },
            { icon: 'fas fa-chart-line', title: 'ML Predictive Alerts', text: 'Built an ML service using Scikit-learn (SGDRegressor) that analyses sensor history to accurately forecast upcoming threshold breaches and trigger pre-emptive alerts directly to staff via Telegram notifications.' },
            { icon: 'fas fa-eye', title: 'Vision AI Detections', text: 'Integrated Vertex AI endpoints to process camera frames, automatically identifying pest presence and hygiene violations with precise bounding boxes to instantly spawn traceable incidents. Facility managers can also export these pest, hygiene, and HACCP logs as PDF or CSV files for compliance audits.' },
            { icon: 'fas fa-route', title: 'Automated Escalation', text: 'Developed SLA-based workflow engines (like GlobalPestEscalator) that route unacknowledged or frequent incidents directly to admins via Telegram. All escalated predictive alerts and pest/hygiene incidents are also integrated into a centralised admin page for high-level visibility.' },
          ],
        },
        {
          title: 'Client Feedback & System Enhancements',
          text: 'Client feedback was incorporated throughout the development cycle to ensure FactorIQ addressed real operational needs, improved usability, and aligned with the client’s day-to-day workflows.',
          note: { icon: 'fas fa-sync-alt', title: 'Key Takeaway', text: 'Through continuous iterations, such as improving AI validation mechanisms to minimise false positives and retaining notification toasts for better visibility, we delivered a highly polished, production-ready system.' },
        },
      ],
    },
  },
  {
    id: 'gym-calories',
    title: 'Gym Calories Predictive Analytics',
    subtitle: 'Predictive Modelling · July – August 2026',
    category: 'Data Science & Analytics',
    image: null,
    techStack: ['KNIME', 'SAS Viya', 'Predictive Modelling'],
    description: [
      'Cleaned and transformed a 4,865-record dataset in KNIME for predictive analysis.',
      'Built and compared Linear Regression, Decision Tree, Random Forest, and Gradient Boosting Models in SAS Viya using Model Comparison.',
      'Evaluated model performance using validation ASE, selecting Gradient Boosting as the lowest-error model.',
    ],
    reportLink: 'docs/predictive-analytics-report.pdf',
  },
  {
    id: 'customer-data',
    title: 'Data Wrangling Project',
    subtitle: 'Data Cleaning & Visualisation · July 2026',
    category: 'Data Engineering',
    image: null,
    techStack: ['KNIME', 'Data Cleaning'],
    description: [
      'Integrated and cleaned 1,506 customer records from 4 regional datasets into a consistent, analysis-ready dataset for downstream analysis.',
      'Applied validation, feature engineering, and anonymisation, including age & income grouping, SSN hashing, and name masking.',
      'Produced customer spending insights through grouped analysis and visualisation.',
    ],
    reportLink: 'docs/data-wrangling-report.pdf',
    highlight: 'Module Distinction (top 5% of cohort).',
  },
  {
    id: 'motivation-app',
    title: 'A-Level Motivation Web App',
    subtitle: 'Interactive Web Platform · April 2026',
    category: 'Full Stack Development',
    image: 'images/a-level-web-app.png',
    imageAlt: 'A-Level Motivation Web App screenshot',
    techStack: ['HTML', 'Tailwind CSS', 'JavaScript', 'Firebase'],
    description: [
      'Built an interactive Web App with Firebase Authentication, profiles, and persistent user data.',
      'Developed mood-based motivation, a shared message board, and a timed mini-game to boost engagement.',
    ],
    demoLink: 'https://motivationalboard.netlify.app/',
  },
  {
    id: 'bridgify',
    title: 'Bridgify',
    subtitle: 'Event Management & Booking System · October 2025 – February 2026',
    category: 'Full Stack Development',
    image: 'images/bridgify.png',
    imageAlt: 'Bridgify platform screenshot',
    techStack: ['Flask', 'SQLite', 'JavaScript', 'FullCalendar', 'Jinja2'],
    description: [
      'Developed a full-stack event management and booking system with calendar-based browsing, search, and capacity-controlled registration.',
      'Designed an SQLite relational database and Flask APIs for bookings, withdrawals, and admin CRUD operations.',
      'Implemented RBAC, validation, and event suggestion workflows, including duplicate-registration and past-event safeguards.',
    ],
    caseStudy: {
      kicker: 'Full-Stack Case Study',
      intro:
        'As one of the full-stack developers on this project, I was tasked with architecting the Event & Booking Management System — the platform’s core module for community engagement.',
      stats: [
        { icon: 'fas fa-users', label: 'Client', value: 'Bridgify Platform' },
        { icon: 'fas fa-user-tie', label: 'Role', value: 'Full-Stack Developer' },
        { icon: 'fas fa-bullseye', label: 'Focus', value: 'Event & Booking System' },
        { icon: 'fas fa-layer-group', label: 'My Scope', value: 'Event & Booking Module' },
      ],
      overview: {
        heading: 'Bridging Generations, Building Community.',
        text: 'Bridgify is an intergenerational engagement platform built to combat social isolation among Singapore’s ageing population. By using data-driven mentorship matching, it fosters meaningful, cross-generational connections that rebuild community resilience and empower individuals through shared knowledge and mutual support.',
      },
      // The 50 MB demo video stays hosted on the original portfolio site
      // instead of being copied into this repo.
      video: {
        src: 'https://kahlen2008.github.io/kahlensdigitalportfolio/videos/bridgifydemo.mp4',
        heading: 'Full Platform Walkthrough',
        intro: 'A demo showcasing the modules and user workflows I engineered.',
      },
      techIntro: 'How I utilised each core technology to engineer the Bridgify platform.',
      tech: [
        { icon: 'fab fa-python', name: 'Python', sub: 'Backend Logic', text: 'Used as the primary backend language for all server-side logic. Wrote route handlers, database queries, form validation, and business logic including the approval pipeline, booking management, and secure admin authentication workflows.' },
        { icon: 'fas fa-pepper-hot', name: 'Flask', sub: 'Web Framework', text: 'Served as the web framework powering all HTTP routing, request handling, and template rendering. I designed RESTful routes for event CRUD, booking submissions, and admin workflows with clean separation of concerns.' },
        { icon: 'fas fa-database', name: 'SQLite', sub: 'Database', text: 'Implemented as the relational database with separate tables for Events, Bookings, and Suggestions. Designed the schema with appropriate fields, relationships, and constraints to ensure data integrity across the full pipeline.' },
        { icon: 'fas fa-code', name: 'SQL', sub: 'Data Queries', text: 'Wrote raw SQL queries for full CRUD operations: INSERT for creating events and bookings, SELECT with JOINs for calendar display, UPDATE for status changes and approvals, and DELETE for event removal and booking withdrawals.' },
        { icon: 'fab fa-html5', name: 'HTML5', sub: 'Structure', text: 'Built semantic page structures for the calendar view, booking forms, admin dashboard, and suggestion panels. Used proper form elements with validation attributes for accessible, well-structured markup throughout the application.' },
        { icon: 'fab fa-css3-alt', name: 'CSS3', sub: 'Styling', text: 'Designed a cohesive visual system with responsive layouts, modal animations, status-based colour coding for events, hover effects, and mobile-first media queries to deliver a polished and professional user interface.' },
        { icon: 'fab fa-js-square', name: 'JavaScript', sub: 'Interactivity', text: 'Implemented client-side interactivity: modal open/close logic, form validation with real-time error feedback, dynamic calendar rendering, date/time constraint enforcement, and admin panel interactions.' },
        { icon: 'fas fa-file-code', name: 'Jinja2', sub: 'Templating', text: 'Used Flask’s Jinja2 engine to dynamically render database content into HTML templates. Implemented loops for event listings, conditionals for role-based UI, and injected approved suggestion data into forms.' },
      ],
      toolkitIntro: 'A comprehensive overview of the skills and responsibilities I handled during this project.',
      responsibilities: [
        { icon: 'fas fa-server', label: 'Backend Architecture' },
        { icon: 'fas fa-palette', label: 'Frontend Development' },
        { icon: 'fas fa-database', label: 'Database Design' },
        { icon: 'fas fa-cogs', label: 'System Design' },
        { icon: 'fas fa-shield-alt', label: 'Admin Logic' },
        { icon: 'fas fa-check-double', label: 'Form Validation' },
      ],
      skills: [
        { icon: 'fas fa-layer-group', label: 'Full-Stack Development' },
        { icon: 'fas fa-table', label: 'Relational Database' },
        { icon: 'fas fa-shield-alt', label: 'Server-Side Validation' },
        { icon: 'fas fa-exchange-alt', label: 'CRUD Implementation' },
        { icon: 'fas fa-user-lock', label: 'Role-Based Access' },
        { icon: 'fas fa-project-diagram', label: 'Workflow Architecture' },
        { icon: 'fas fa-code', label: 'Dynamic Templating' },
        { icon: 'fas fa-link', label: 'Data Consistency' },
        { icon: 'fas fa-window-restore', label: 'Modal UI Design' },
        { icon: 'fas fa-route', label: 'RESTful Routing' },
      ],
      journeyIntro: 'A structured walkthrough of my contribution across each phase.',
      journey: [
        {
          title: 'The Problem',
          text: 'Intergenerational engagement programmes in Singapore are often short-term, manually coordinated, and difficult to sustain. Many activities between youths and seniors rely on one-off workshops or informal arrangements, resulting in limited continuity and minimal measurable impact.',
          points: [
            { icon: 'fas fa-exclamation-triangle', title: 'Core Challenge', text: 'No structured system for event coordination: manual tracking led to double-bookings, missed registrations, and lost community suggestions.' },
            { icon: 'fas fa-crosshairs', title: 'Project Scope', text: 'Build a complete Event & Booking Management System with admin moderation, user registration, and a community-driven suggestion pipeline.' },
          ],
        },
        {
          title: 'My Role',
          text: 'As one of the full-stack developers on Bridgify, I was assigned ownership of the Event & Booking Management System, the platform’s most critical module. I handled the full feature lifecycle, from database schema design to frontend interactivity.',
          points: [
            { icon: 'fas fa-code', title: 'Backend', text: 'Designed Flask routes for event CRUD, booking management, suggestion submissions, and admin approval workflows.' },
            { icon: 'fas fa-laptop-code', title: 'Frontend', text: 'Built modal-based UI for event creation, suggestions, and admin review with Jinja templating and JavaScript interactions.' },
          ],
        },
        {
          title: 'Solution Design',
          text: 'I designed an end-to-end workflow that transforms community suggestions into published events through a structured moderation pipeline.',
          workflow: [
            { title: 'User Submits Suggestion', text: 'Community members propose event ideas through a modal form. Submission is stored with "Pending" status.' },
            { title: 'Admin Reviews in Dashboard', text: 'Administrators access a dedicated suggestions panel to review, approve, or reject proposals.' },
            { title: 'Auto-Fill Event Creation', text: 'Upon approval, the title and description auto-populate the event creation form via hidden input fields and Jinja template variables.' },
            { title: 'Event Published to Calendar', text: 'Admin sets date, time, and location. Event commits to the database and appears on the user calendar immediately.' },
          ],
          points: [
            { icon: 'fas fa-database', title: 'Database Architecture', text: 'Implemented a relational SQLite database with separate tables for Events, Bookings, and Suggestions with appropriate fields and relationships.' },
            { icon: 'fas fa-shield-alt', title: 'Validation & Integrity', text: 'Built server-side form validation to prevent invalid submissions. Implemented date/time constraints so past events cannot be created.' },
          ],
        },
        {
          title: 'Work Process',
          text: 'Building a production-style system required iterative development, debugging, and adapting to unexpected constraints.',
          points: [
            { icon: 'fas fa-route', title: 'Development Approach', text: 'Iterative process: build core CRUD first, then layer on the suggestion workflow, admin panel, and validation logic.' },
            { icon: 'fas fa-bug', title: 'Challenges', text: 'Database migration issues, modal state management across multiple forms, and real-time update synchronisation.' },
            { icon: 'fas fa-tools', title: 'Problem-Solving', text: 'Custom DatabaseHelper class for SQL abstraction, robust status-tracking for suggestions, and cascading UI updates.' },
            { icon: 'fas fa-check-circle', title: 'Quality Assurance', text: 'Rigorous form validation, slot availability checks, input sanitisation, and password-protected admin access.' },
          ],
        },
        {
          title: 'Outcomes & Impact',
          text: 'My implementation transformed event coordination from a manual process into a structured digital system.',
          points: [
            { icon: 'fas fa-tachometer-alt', title: 'Reduced Workload', text: 'Automated event creation directly from community suggestions eliminated manual data entry and prevented human errors like double-booking.' },
            { icon: 'fas fa-expand-arrows-alt', title: 'Scalable Architecture', text: 'Designed with a modular codebase and clean relational database schemas, allowing new features to be integrated easily as the platform scales.' },
            { icon: 'fas fa-heart', title: 'Community Driven', text: 'The dedicated suggestion pipeline empowers members to actively propose, vote on, and shape their own intergenerational programmes.' },
            { icon: 'fas fa-chart-line', title: 'Measurable Impact', text: 'Admin dashboards provide real-time visibility into booking statuses and event analytics, turning scattered events into measurable data.' },
          ],
        },
      ],
    },
  },
]

// Technologies shown as filter buttons on the Projects page
export const filterTechnologies = ['JavaScript', 'Flask', 'Next.js', 'Firebase', 'KNIME']

// Skill tags on the About page: clicking one shows its description
export const skillGroups = [
  {
    title: 'Technical Skills',
    icon: 'fas fa-terminal',
    skills: [
      { label: 'Python', desc: 'Fluent in Python for data analysis.' },
      { label: 'SQL', desc: 'Architecting structured databases with complex queries and managing relational data integrity.' },
      { label: 'HTML / CSS / JS', desc: 'Crafting responsive, high-fidelity user interfaces with clean semantic code and advanced CSS logic.' },
      { label: 'React / Next.js', desc: 'Building modern web applications using professional frameworks like React and Next.js.' },
      { label: 'Data Visualisation', desc: 'Transforming complex datasets into intuitive, interactive dashboards to drive business decisions.' },
    ],
  },
  {
    title: 'Professional Attributes',
    icon: 'fas fa-user-tie',
    skills: [
      { label: 'Analytical Problem-Solving', desc: 'Deconstructing complex engineering challenges into manageable data points for precise solutions.' },
      { label: 'Teamwork & Mentoring', desc: 'Collaborating effectively across disciplines and mentoring emerging talent to foster collective growth.' },
      { label: 'Time Management', desc: 'Managing project timelines with high precision, ensuring every deliverable meets the standard of excellence.' },
      { label: 'Strategic Planning', desc: 'Aligning technical engineering with long-term goals for outcomes that prioritise both scalability and impact.' },
    ],
  },
]

// Awards page: one group per category. `tone` picks the icon and tag colour
// (gold, silver, blue, violet → .award-row-icon--<tone> in style.css)
export const awardGroups = [
  {
    title: 'Technology',
    awards: [
      { year: '2026', title: 'AWS GenAI CloudQuest Tournament', tag: 'Winner', tone: 'gold', icon: 'fas fa-trophy' },
    ],
  },
  {
    title: 'Taekwondo',
    awards: [
      { year: '2024–26', title: 'Singapore National Poomsae Championships', tag: 'Silver ×3', tone: 'silver', icon: 'fas fa-medal' },
      { year: '2023', title: '16th National Taekwondo Poomsae Ambassador Championships', tag: 'Silver', tone: 'silver', icon: 'fas fa-medal' },
    ],
  },
  {
    title: 'Academic & Character',
    awards: [
      { year: '2026', title: 'Director’s List (AY26/27 Semester 1)', tag: 'Director’s List', tone: 'blue', icon: 'fas fa-graduation-cap' },
      { year: '2026', title: 'Edusave Award of Academic Achievement', tag: 'Academic', tone: 'blue', icon: 'fas fa-scroll' },
      { year: '2024', title: 'Dean’s List Award for Bilingualism', tag: 'Dean’s List', tone: 'blue', icon: 'fas fa-scroll' },
      { year: '2024', title: 'PL Excellence Award (Merit)', tag: 'Merit', tone: 'blue', icon: 'fas fa-scroll' },
      { year: '2022', title: 'Paya Lebar Methodist Church 90th Anniversary Award', tag: 'Character', tone: 'violet', icon: 'fas fa-hands-helping' },
      { year: '2021', title: 'Dean’s List Award (Character Excellence)', tag: 'Character', tone: 'violet', icon: 'fas fa-star' },
      { year: '2021', title: 'Edusave Character Award (ECHA)', tag: 'Character', tone: 'violet', icon: 'fas fa-award' },
    ],
  },
]

// Tech stack marquee on the Home page
export const marqueeItems = [
  { label: 'Python', icon: 'fab fa-python', color: '#ffd43b' },
  { label: 'SQL', icon: 'fas fa-database', color: '#a78bfa' },
  { label: 'Scikit-learn', icon: 'fas fa-brain', color: '#f9a8d4' },
  { label: 'Vertex AI', icon: 'fab fa-google', color: '#4285f4' },
  { label: 'Firebase / Firestore', icon: 'fas fa-fire', color: '#ffca28' },
  { label: 'React / Next.js', icon: 'fab fa-react', color: '#61dafb' },
  { label: 'Flask', icon: 'fas fa-flask', color: '#e2e8f0' },
  { label: 'JavaScript', icon: 'fab fa-js', color: '#f7df1e' },
  { label: 'HTML / CSS', icon: 'fab fa-html5', color: '#e34f26' },
  { label: 'KNIME', icon: 'fas fa-diagram-project', color: '#fde68a' },
  { label: 'SAS Viya', icon: 'fas fa-chart-line', color: '#34d399' },
  { label: 'PowerPoint', logo: 'images/logos/powerpoint.svg' },
  { label: 'Canva', logo: 'images/logos/canva.svg' },
]

export const links = {
  linkedin: 'https://www.linkedin.com/in/kahlen-ong-8b086838a',
  resume: 'docs/kahlen-ong-resume.pdf',
}
