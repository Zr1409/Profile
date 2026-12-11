import type { Project, ExperienceItem, EducationItem, SkillShowcase } from '../types/portfolio';

// Sources of truth: the CV in public/files/, the project repositories on GitHub and their live sites.
// Keep every claim here traceable to one of them.
export const PERSONAL_INFO = {
  name: 'Tran Van Du', firstName: 'Tran Van', lastName: 'Du',
  title: 'Fullstack Developer',
  specialties: ['Java Spring Boot', 'React', 'System Design'],
  location: 'Thu Duc, Ho Chi Minh City, Vietnam', coordinates: '',
  email: 'tranvandu1409@gmail.com', phone: '0358768117', displayPhone: '(+84) 358 768 117',
  github: 'https://github.com/Zr1409', linkedin: 'https://www.linkedin.com/in/tranvandu291097/', facebook: '',
  portfolioUrl: 'https://tranvandu.cv',
  cvPath: '/files/CV_TRAN_VAN_DU.pdf',
  cvDocxPath: '/files/CV_TRAN_VAN_DU.docx',
  status: 'Open to Fresher and Junior Fullstack, Java and React roles',
  manifesto: 'I start from the data model and the user flow, then build the API and the interface that connect them.',
  shortBio: 'I build web applications with Java, Spring Boot and React: relational database design, secured REST APIs and responsive interfaces, delivered across academic, internship and personal projects.',
  coreStack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'MySQL'],
  careerObjective: 'I want to build software people rely on every day. As a Fresher or Junior Fullstack Developer, I aim to own features end to end, from Spring Boot services and well-designed databases to React interfaces, while learning from experienced engineers and growing into a developer my team can trust with real production work.',
};

export const CORE_COMPETENCIES: { title: string; description: string }[] = [
  { title: 'Fullstack delivery', description: 'Building features end to end: React screens, Spring Boot REST endpoints and the MySQL or SQL Server tables behind them.' },
  { title: 'Database & system design', description: 'Designing ERDs and relational schemas, mapping them with JPA/Hibernate and separating client, API and persistence layers.' },
  { title: 'Requirements to features', description: 'Turning workflows such as job applications, checkout or study sessions into concrete screens, endpoints and data rules.' },
  { title: 'Secured REST APIs', description: 'Spring Security with JWT, OAuth2 sign-in, role-based access and two-factor authentication in project work.' },
  { title: 'UI/UX thinking', description: 'Designing the interfaces of my team projects, with responsive layouts and reusable components.' },
  { title: 'Testing & deployment', description: 'Unit tests with JUnit and Mockito, API checks in Postman, Dockerfiles for Spring Boot builds and static deployments on Vercel.' },
];

export const DEVELOPMENT_PRINCIPLES: { title: string; description: string }[] = [
  { title: 'Model the data first', description: 'A clear schema keeps the API simple and the interface honest.' },
  { title: 'Keep layers separate', description: 'Controllers, services and repositories each do one job, so features stay easy to test and change.' },
  { title: 'Design for the person using it', description: 'Every workflow should be understandable without a manual, on a phone as well as a laptop.' },
  { title: 'Verify, then ship', description: 'Test the endpoint, check the screen, read the logs. Small, documented commits.' },
];

export const PROJECTS: Project[] = [
  {
    id: 'duland', number: '01', title: 'DuLand', subtitle: 'A riverside residences brand, from the first sketch of the logo to a live website.',
    category: 'Brand identity & frontend',
    summary: 'DuLand Residences is a real-estate brand I created and brought to life on the web. I designed its identity, a D monogram rising like a tower from a lotus over the water, and rolled it out across an existing multi-page property website: an animated SVG intro, a refined navy and champagne look, installable app icons and a branded 360° virtual tour, live on my own domain.',
    role: 'Solo developer · Brand & UI designer', teamSize: 'Solo project', timeline: '12/2026',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'SVG', 'PWA', 'Git', 'Vercel'],
    keyFeatures: [
      'DuLand Residences identity: a D monogram wrapping a tower, set on a lotus and a water line, in navy and champagne.',
      'Six SVG logo variants for light, dark, footer, gradient, pattern and 360° tour contexts.',
      'Loading screen that draws the DuLand logo stroke by stroke from custom SVG path data.',
      'Installable web app with a web manifest, favicon set, Apple touch and maskable icons.',
      'Responsive static deployment on a custom subdomain, portable to any static host.',
    ],
    githubUrl: 'https://github.com/Zr1409/DuLand', liveUrl: 'https://duland.tranvandu.cv',
    context: 'A property website has to feel premium from the first second. The goal was to give an existing real-estate site a distinctive identity of its own, carried consistently through every page, animation and embedded tour, without breaking anything that already worked, and to publish it as a polished, installable website.',
    contributions: [
      'Designed the DuLand logo, wordmark and colour palette and produced six SVG variants.',
      'Applied the brand across the header, footer, loading animation and every sub-page through one isolated CSS layer.',
      'Branded a third-party 360° tour iframe with a positioned overlay and blur layer tuned for each breakpoint.',
      'Fixed loading and navigation issues: delayed the tour until its loader finished, made the logo return home, cache-busted icons.',
      'Deployed to Vercel on duland.tranvandu.cv and documented the brand system, structure and commit conventions.',
    ],
    highlights: ['Original logo system with an animated SVG intro', 'Branded 360° tour, installable web app, live on a custom domain'],
    architectureHighlights: [
      { layer: 'Pages', details: 'Static HTML with relative asset paths; no build step, served directly by Vercel.' },
      { layer: 'Brand layer', details: 'All DuLand rules in one block at the end of app.css, so the rebrand is easy to review and change.' },
      { layer: 'Assets', details: 'SVG logos referenced by stable file names; PNG app icons declared in the web manifest.' },
      { layer: '360° tour', details: 'Kept as an external iframe and branded with a CSS overlay instead of modifying the provider\'s content.' },
    ],
    results: [
      'Live at duland.tranvandu.cv.',
      'One consistent DuLand identity across the home page, subdivisions, news, albums and the 360° tour.',
      'Installable on desktop and mobile as a web app with its own icon.',
    ],
  },
  {
    id: 'talenthub', number: '02', title: 'TalentHub', subtitle: 'Connecting freelancers with their next opportunity.',
    category: 'Freelancer platform',
    summary: 'A two-sided platform for freelancers and employers, covering job discovery, applications, messaging and online interviews.',
    role: 'Team Leader · Fullstack Developer · UI & Database Designer', teamSize: '2-person team', timeline: '03/2025 – 06/2025',
    techStack: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate', 'React', 'Bootstrap', 'MySQL', 'Maven'],
    keyFeatures: ['Registration with encrypted passwords, role-based access and two-factor authentication.', 'Job search by skills, category, salary and location.', 'Freelancer profiles, CV/portfolio uploads and applications.', 'Employer job posting, application management and applicant review.', 'Messaging, online interviews and real-time notifications.', 'Administration of users, jobs and transactions; AI chatbot support.'],
    githubUrl: 'https://github.com/Zr1409/TalentHub_Freelancer_Platform',
    context: 'Employers and freelancers need different paths through the same product. This team project brings both sides of the hiring workflow together.',
    contributions: ['Led a two-person team and split work across frontend and backend.', 'Designed the database schema and the user interface.', 'Built reusable React components and Spring Boot features for both user roles.'],
    highlights: ['Job discovery, applications and employer workflows', 'Role-based access, 2FA, messaging and online interviews'],
    workflows: [
      { title: 'For freelancers', steps: ['Create a profile and upload a CV', 'Search for relevant jobs', 'Submit an application', 'Message and interview with employers'] },
      { title: 'For employers', steps: ['Publish a job', 'Manage and review applicants', 'Contact candidates', 'Arrange an online interview'] },
    ],
    architectureHighlights: [
      { layer: 'Client', details: 'React and Bootstrap for job discovery, profiles and application workflows.' },
      { layer: 'Security', details: 'Spring Security for authentication and role-based access, with two-factor authentication.' },
      { layer: 'Communication', details: 'Messaging and online interview features support the hiring workflow.' },
      { layer: 'Persistence', details: 'MySQL with JPA/Hibernate; Maven build for the Spring Boot backend.' },
    ],
  },
  {
    id: 'booknest', number: '03', title: 'BookNest', subtitle: 'From the next good read to your doorstep.',
    category: 'Online bookstore',
    summary: 'An online bookstore connecting book discovery, checkout and delivery tracking, with GHN shipping and a Gemini product guidance chatbot.',
    role: 'Team Leader · Fullstack Developer · UI & Database Designer', teamSize: '2-person team', timeline: '12/2024 – 02/2025',
    techStack: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate', 'AngularJS', 'SQL Server', 'GHN API', 'Gemini API', 'Docker'],
    keyFeatures: ['Account management and role-based access.', 'Book search and filtering by category, author and price.', 'Shopping cart, orders, online payment and confirmation emails.', 'GHN integration for shipping fees and delivery tracking.', 'Gemini chatbot for product guidance.', 'Administration, revenue statistics, product returns and e-wallet refunds.'],
    githubUrl: 'https://github.com/Zr1409/Project_BookNest',
    context: 'A bookstore needs a connected journey from finding a title to receiving an order. This project combines shopping with shipping and product guidance integrations.',
    contributions: ['Led a two-person team.', 'Developed fullstack features and designed the user interface.', 'Designed the SQL Server database for products, orders and returns.'],
    highlights: ['Book discovery, checkout and order management', 'GHN delivery tracking and Gemini product guidance'],
    workflows: [
      { title: 'The shopping journey', steps: ['Search and filter books', 'Add titles to the cart', 'Place and pay for an order', 'Track delivery through GHN'] },
      { title: 'Store administration', steps: ['Manage products and orders', 'Review revenue statistics', 'Handle returns and refunds'] },
    ],
    architectureHighlights: [
      { layer: 'Client', details: 'AngularJS with HTML, CSS and Bootstrap for the storefront.' },
      { layer: 'Backend', details: 'Java, Spring Boot and Spring Security for APIs and role-based access, with a Dockerfile for the build.' },
      { layer: 'Integrations', details: 'GHN for shipping fees and tracking; Gemini for chatbot product guidance.' },
      { layer: 'Persistence', details: 'SQL Server with JPA/Hibernate.' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  { id: 'hcmute-backend', position: 'Backend Developer', company: 'HCMUTE', period: '06/2025 – 10/2025', location: 'Ho Chi Minh City, Vietnam', type: 'Intern & Fresher',
    responsibilities: ['Built Java/Spring REST APIs, including CRUD features, services and controllers.', 'Implemented persistence with JPA/Hibernate and login, roles and sessions with Spring Security.', 'Integrated backend APIs with the Angular frontend team.', 'Wrote tests with JUnit and Mockito; checked endpoints with Postman and fixed defects.'],
    technologies: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate', 'JUnit', 'Mockito', 'Postman'] },
  { id: 'scs-intern', position: 'Fullstack Developer Intern', company: 'SCS Company', period: '10/2024 – 02/2025', location: 'Ho Chi Minh City, Vietnam', type: 'Internship',
    responsibilities: ['Developed AngularJS frontend features and Java backend APIs.', 'Connected interfaces with databases and REST services.', 'Built reusable UI components and backend services.', 'Worked with Hibernate/JPA and SQL Server; debugged application defects.'],
    technologies: ['Java', 'AngularJS', 'Hibernate/JPA', 'SQL Server'] },
];

export const EDUCATION: EducationItem[] = [
  { institution: 'HCMUTE', degree: 'Software Development', major: 'Software Development', period: '12/2022 – Present', gpa: '3.63', highlights: ['Ho Chi Minh City University of Technology and Education'] },
  { institution: 'HCMUT', degree: 'Aeronautical Engineering', major: 'Aeronautical Engineering', period: '10/2015 – 10/2019', highlights: ['Ho Chi Minh City University of Technology'] },
];

export const SKILL_SHOWCASE: SkillShowcase[] = [
  { title: 'Backend', context: 'Where most of my project work lives', tools: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA / Hibernate', 'RESTful API', 'JWT Authentication', 'OAuth2'] },
  { title: 'Frontend', context: 'Responsive interfaces connected to APIs', tools: ['ReactJS', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Web Design'], familiarTools: ['AngularJS', 'Bootstrap'] },
  { title: 'Database', context: 'From the ERD to the queries', tools: ['MySQL', 'SQL Server', 'SQL', 'Database Design', 'ERD'], familiarTools: ['MongoDB'] },
  { title: 'Testing', context: 'Checking behaviour before it ships', tools: ['JUnit', 'Mockito', 'Postman', 'API testing'] },
  { title: 'Tools & Workflow', context: 'Building, versioning and deploying', tools: ['Git / GitHub', 'GitLab', 'Maven', 'Docker', 'IntelliJ IDEA', 'VS Code', 'Vercel'] },
];
