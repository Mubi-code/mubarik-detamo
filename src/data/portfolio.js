// Edit this file to personalize the portfolio. Keep unknown details as placeholders until confirmed.
export const profile = {
  name: 'Mubarik Detamo Lire',
  shortName: 'Mubarik',
  title: 'Full-Stack Web Developer · Software Engineering Student',
  positioning: 'an aspiring Software Engineer with a strong interest in full-stack development, problem-solving, building practical solutions, and continuous learning.',
  intro: 'I am a Software Engineering student passionate about building practical, user-friendly, and scalable software solutions. I enjoy solving problems, learning new technologies, and transforming ideas into functional digital products.',
  email: 'mubidet@gmail.com',
  contactSubject: 'Project enquiry from your portfolio', // Pre-filled subject when someone clicks the email link.
  location: 'Hosanna, Ethiopia',
  locationUrl: 'https://maps.app.goo.gl/i1Cxx9oSGNRXeRNx5',
  photo: '/profile.webp',
  photoAlt: 'Portrait of Mubarik Detamo Lire smiling, wearing a grey sweatshirt over a collared shirt',
  github: 'https://github.com/Mubi-code',
  linkedin: 'https://www.linkedin.com/in/developer-mubarik-detamo/',
};

// Skills are grouped by how I honestly use each technology today (no percentages or bars).
// `id` picks the card style and icon: 'practical', 'learned', 'familiar' or 'learning'.
// A group with no items is hidden. `note` is optional.
// Move an item between groups only when your real experience changes.
// Waiting for your confirmation before they appear on the site: Vite.
export const skills = [
  {
    id: 'practical',
    label: 'Practical skills',
    description: 'What I use in my projects today.',
    items: [
      { name: 'HTML', note: 'Strong practical foundation' },
      { name: 'CSS', note: 'Intermediate proficiency' },
      { name: 'JavaScript', note: 'Used in CampusHub' },
      { name: 'PHP', note: 'Used in CampusHub' },
      { name: 'MySQL', note: 'Used in CampusHub' },
      { name: 'Git & GitHub', note: 'Basic Git knowledge and active GitHub usage' },
      { name: 'VS Code & Vercel', note: 'Used to write and deploy my projects' },
    ],
  },
  {
    id: 'learned',
    label: 'Finished learning',
    description: 'Learning completed. I am now building project experience with them.',
    items: [
      { name: 'React' },
      { name: 'Tailwind CSS' },
    ],
  },
  {
    id: 'familiar',
    label: 'Basic familiarity',
    description: 'Foundations I know and am building on.',
    items: [
      { name: 'Backend development', note: 'Basic familiarity, developing practical experience' },
      { name: 'C++ and Java', note: 'Academic programming experience' },
    ],
  },
  {
    id: 'learning',
    label: 'Currently learning',
    description: 'What I am working on next.',
    items: [],
  },
];

export const projects = [
  {
    number: '01',
    name: 'CampusHub',
    description: 'A full-stack web portal for the Software Engineering Department at Wachemo University, with role-based access for students, instructors, the head of department and administrators. Features include announcements, a resource library, timetables with conflict checking, a project showcase and a 33-table MySQL database.',
    type: 'Full-stack project',
    stack: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    image: '/projects/campushub-login.webp',
    imageAlt: 'Screenshot of the CampusHub sign-in page: a dark teal panel listing the portal features beside a white sign-in form',
    extraImages: [
      { href: '/projects/campushub-student-portal.webp', label: 'Student portal' },
      { href: '/projects/campushub-admin-portal.webp', label: 'Admin portal' },
    ],
    repo: 'https://github.com/Mubi-code/CampusHub',
    demo: '', // Not deployed: PHP and MySQL cannot run on Vercel.
  },
  {
    number: '02',
    name: 'Rebuilding the Apple Homepage',
    description: 'A front-end recreation of an Apple product page, with a navigation bar and several product sections, written in HTML and CSS.',
    type: 'Front-end project',
    stack: ['HTML', 'CSS'],
    image: '/projects/apple-homepage.webp',
    imageAlt: 'Screenshot of the Rebuilding the Apple Homepage project: a black navigation bar above a MacBook Pro hero section with the headline "The best for the brightest."',
    fullImage: '/projects/apple-homepage-full.webp',
    repo: 'https://github.com/Mubi-code/Rebuilding-Apple-Home-Page',
    demo: '',
  },
  {
    number: '03',
    name: 'Good Dog Club',
    description: 'A responsive, static landing page about thoughtful dog care and adoption readiness, with custom visual design, dog photography and educational content. Includes semantic HTML, a skip link, descriptive image alternatives and reduced-motion support. Deployed on Vercel without a build step.',
    type: 'Landing page',
    stack: ['HTML5', 'CSS3', 'CSS Grid & Flexbox', 'SVG', 'Responsive design', 'Git & GitHub', 'Vercel'], // Verified by you from the repository. Not used: React, JavaScript, Bootstrap.
    image: '/projects/good-dog-club.webp',
    imageAlt: 'Screenshot of the Good Dog Club website: a hero section with the headline "A good life starts with a good dog" beside a photo of five puppies',
    fullImage: '/projects/good-dog-club-full.webp',
    repo: '', // https://github.com/Mubi-code/good-dog-club still returns 404 for visitors (private). Add it here once the repository is public.
    demo: 'https://good-dog-club.vercel.app/',
  },
];

export const journey = [
  { date: '2024 – 2028 (expected)', title: 'Software Engineering studies', place: 'Wachemo University', text: 'Studying Software Engineering in the Department of Software Engineering. Joined in 2024, with graduation expected in 2028.' },
  { date: 'Dec 2026', title: 'CampusHub', place: 'Software Engineering Department, Wachemo University', text: 'Built a department portal for students, instructors, the head of department and administrators with PHP and MySQL, including sign-in, role-based access and a 33-table database.' },
  { date: 'Ongoing', title: 'Building practical skills', place: 'Personal learning', text: 'Building and publishing web projects, and finished learning JavaScript, React, Tailwind CSS, PHP and MySQL.' },
];

// Services mirror the skills above. Move an item between the lists only when your experience supports it.
export const services = {
  available: [
    ['01', 'Responsive websites', 'Mobile-friendly websites built with HTML, CSS and Tailwind CSS, or an existing design turned into clean code.'],
    ['02', 'Interactive front ends', 'Interfaces built with JavaScript and React.'],
    ['03', 'PHP & MySQL features', 'Server-side logic with PHP and data storage in MySQL for small web projects.'],
    ['04', 'Full-stack web applications', 'A front end, PHP back end and MySQL database working together, as in CampusHub.'],
    ['05', 'Small website updates', 'Content changes and simple fixes for existing websites.'],
  ],
  developing: [
    ['Larger backend systems', 'More advanced backend and database design.'],
  ],
};

export const navigation = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact'],
];
