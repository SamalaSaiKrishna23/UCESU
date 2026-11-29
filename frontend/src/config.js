// Edit this file with your college details, then save.
// Put your logo image at: frontend/public/logo.png
export const COLLEGE = {
  name: 'UNIVERSITY COLLEGE OF ENGINEERING',
  tagline: 'A Premier Institution for Higher Learning',
  address: 'GANDHI-NAGAR, HUSNABAD, TELANGANA- 505467',
  logo: '/university.png',
  email: 'info@yourcollege.edu',
  phone: '+91 00000 00000',
  website: 'https://www.yourcollege.edu',
  // Optional extra footer links. Remove or add as you like.
  links: [
    { label: 'About', url: 'https://www.yourcollege.edu/about' },
    { label: 'Contact', url: 'https://www.yourcollege.edu/contact' },
  ],
};

// ---------- Public home page content ----------
// Replace the placeholder text/names below with your real details.
// Photos: put image files inside frontend/public/photos/ and write the path like '/photos/main-block.jpg'.
// If a photo file is missing, a coloured placeholder is shown instead, so nothing breaks.
export const HOME = {
  background: '/Campus.jpg', // big college building photo -> frontend/public/campus.jpg (shown faintly behind the page)
  hero: { heading: 'Welcome to our College', text: 'Learn, build and grow with us.' },
  about: [
    'Write 2-3 lines about your college here: when it was founded, its vision and mission.',
    'Mention affiliations, accreditations, courses offered and what makes the campus special.',
  ],
  stats: [['2024', 'Established'], ['5', 'Departments'], ['100+', 'Faculty'], ['2000+', 'Students']],
  infrastructure: [
    { title: 'Main Academic Block', photo: '/Campus.jpg', text: 'Spacious, well-lit classrooms and seminar halls.' },
    { title: 'Central Library', photo: '/photos/library.jpg', text: 'Thousands of books, journals and digital resources.' },
    { title: 'Laboratories', photo: '/photos/labs.jpg', text: 'Modern labs for every department.' },
    { title: 'Sports Ground', photo: '/photos/sports.jpg', text: 'Playground and indoor games facilities.' },
  ],
  events: [
    { title: 'Annual Day', date: 'Month Year', photo: '/photos/annual-day.jpg', text: 'Short description of the event.' },
    { title: 'Technical Fest', date: 'Month Year', photo: '/photos/tech-fest.jpg', text: 'Short description of the event.' },
    { title: 'Graduation Day', date: 'Month Year', photo: '/photos/graduation.jpg', text: 'Short description of the event.' },
  ],
  leaders: [
    { name: 'Name of Vice Chancellor', role: 'Vice Chancellor', photo: '/photos/vc.jpg', message: 'A short welcome message.' },
    { name: 'Name of Principal', role: 'Principal', photo: '/photos/principal.jpg', message: 'A short welcome message.' },
    { name: 'Name of Person', role: 'Registrar', photo: '/photos/registrar.jpg', message: '' },
  ],
};

// Exam names faculty can choose when posting results. Edit this list as you like.
export const EXAMS = ['Mid-1', 'Mid-2', 'Internal', 'Lab', 'Semester End'];
