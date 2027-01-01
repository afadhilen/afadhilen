// Everything shown on the portfolio page lives here.
// To add an item, copy an existing entry; lists render in the order written.
// Set `hidden: true` on a project to keep it here without showing it.

const allProjects = [
  {
    title: 'Bab Satu',
    desc: 'A social platform for writing and reading novels, in Indonesian and English. Writers publish chapter by chapter with drafts and autosave, see reader statistics, and export their novel as EPUB or PDF.',
    img: '/porto/babsatu.jpg',
    tech: ['Node.js', 'Express', 'SQLite', 'JavaScript'],
    note: 'Private project',
  },
  {
    title: 'D&D Character Sheet',
    desc: 'An interactive Dungeons & Dragons character sheet: create a character, track stats, hit points and equipment, and lock the sheet while you play. Characters are saved in the browser.',
    img: '/porto/dnd.jpg',
    tech: ['JavaScript', 'HTML', 'CSS'],
    live: 'https://afadhilen.github.io/dnd/',
    code: 'https://github.com/afadhilen/dnd',
  },
  {
    title: 'Phishing Email Classifier',
    desc: 'A notebook that tests how far URL features alone can go in spotting phishing emails, comparing a Support Vector Machine with a neural network. It accompanies my article and research on the topic.',
    tech: ['Python', 'scikit-learn', 'Keras'],
    code: 'https://github.com/afadhilen/medium1-classification-using-URL-features',
  },
  {
    title: 'Endless Runner',
    desc: 'A 3D endless-runner prototype with a double jump, randomly placed obstacles and a track that is generated as you go. Built as a template project for advanced game programming.',
    tech: ['Unity', 'C#'],
    code: 'https://github.com/afadhilen/Endless',
  },
  {
    title: 'Terik JKT48',
    hidden: true,
    desc: 'A fan-made guessing game for JKT48 listeners: read a snippet of the lyrics and name the song, with separate modes for newer and classic eras.',
    img: '/porto/porto3.png',
    tech: ['Web app'],
    live: 'https://terikjkt48.vercel.app/',
  },
  {
    title: 'Searchvie',
    desc: 'Browse upcoming films and search for any movie as you type, with posters, release dates and ratings from The Movie Database (TMDB).',
    img: '/porto/porto1.png',
    tech: ['React', 'daisyUI', 'TMDB API'],
    live: 'https://searchvie.vercel.app/',
  },
  {
    title: 'Memoaraku',
    desc: 'A responsive gallery that brings together my Instagram posts and a collection of AI-generated artwork.',
    img: '/porto/porto2.png',
    tech: ['React', 'MUI', 'Instagram API'],
    live: 'https://memoaraku.vercel.app/',
  },
  {
    title: 'To-Do App',
    desc: 'My very first React app: a simple to-do list, built while following a beginner tutorial. This is where my React journey started.',
    img: '/porto/porto4.png',
    tech: ['React'],
    live: 'https://todo-react-afadhilen.vercel.app/',
    code: 'https://github.com/afadhilen/todo-react',
  },
]

export const projects = allProjects.filter((project) => !project.hidden)

// `authors` is written as printed on the paper; names in SELF are highlighted.
export const SELF = ['Ahmad Fadhil Naswir', 'Ahmad Fadhil N']

export const publications = [
  {
    title:
      'Development of Interactive Digital Learning Media through the Integration of Factual Videos and a Website Platform',
    authors: ['Asni Johari', 'Ahmad Fadhil N', 'Juni Silaban', 'M. Erick Sanjaya', 'M. Naswir'],
    venue: 'Open Access Research Journal of Multidisciplinary Studies, 12(2)',
    year: 2026,
    topic: 'Education Technology',
    summary: 'Builds and evaluates a website with factual videos for teaching high-school biology.',
    url: 'https://doi.org/10.53022/oarjms.2026.12.2.0049',
  },
  {
    title: 'Feature Importance and Binary Classification using PyCaret',
    authors: ['Ahmad Fadhil Naswir', 'Williem', 'Hasanul Fahmi'],
    venue: 'Journal of Data Science Technology and Artificial Intelligence, 1(1), 29–32',
    year: 2025,
    topic: 'Machine Learning',
    summary: 'Uses low-code machine learning to compare classifiers and find which features matter most.',
    // No DOI, and the journal site (journal.itisd.org) had an invalid SSL certificate on 2027-01-01.
    url: 'https://openalex.org/W7216567343',
  },
  {
    title: 'The Future of Artificial Intelligence in 2D Game Development',
    authors: ['Ahmad Fadhil Naswir'],
    venue: 'Journal of Data Science Technology and Computer Science, 4(2), 1–9',
    year: 2024,
    topic: 'AI in Games',
    summary: 'Reviews how AI is used in 2D games, from level generation and enemy behaviour to animation.',
    // Same journal host as above.
    url: 'https://openalex.org/W7215800813',
  },
  {
    title: 'Parallel-Based Corpus Annotation for Malay Health Documents',
    authors: ['Hafsah', 'Saidah Saad', 'Lailatul Qadri Zakaria', 'Ahmad Fadhil Naswir'],
    venue: 'Applied Sciences, 13(24), 13129',
    year: 2023,
    topic: 'NLP',
    summary: 'Creates an annotated Malay health corpus for recognising diseases, symptoms and treatments.',
    url: 'https://doi.org/10.3390/app132413129',
  },
  {
    title: 'The Effectiveness of URL Features on Phishing Emails Classification using Machine Learning Approach',
    authors: ['Ahmad Fadhil Naswir', 'Lailatul Qadri Zakaria', 'Saidah Saad'],
    venue: 'Asia-Pacific Journal of Information Technology and Multimedia, 11(2), 49–58',
    year: 2022,
    topic: 'Phishing Detection',
    summary: 'Measures how much the links in an email help machine learning models detect phishing.',
    url: 'https://doi.org/10.17576/apjitm-2022-1102-04',
  },
  {
    title: 'Determining the Best Email and Human Behavior Features on Phishing Email Classification',
    authors: ['Ahmad Fadhil Naswir', 'Lailatul Qadri Zakaria', 'Saidah Saad'],
    venue: 'International Journal of Advanced Computer Science and Applications, 13(8)',
    year: 2022,
    topic: 'Phishing Detection',
    summary: 'Ranks email and human-behaviour features by how much they help identify phishing emails.',
    url: 'https://doi.org/10.14569/ijacsa.2022.0130821',
  },
]

export const articles = [
  {
    title: 'Phishing Email Classification using only URL Features',
    desc: 'A walkthrough of detecting phishing emails using nothing but the links inside them.',
    img: 'https://miro.medium.com/v2/resize:fit:828/format:webp/1*p4P0-bkHTfBqjKS6n55ytg.png',
    url: 'https://medium.com/@p98718/phishing-email-classification-using-only-url-features-cb3df668a5c9',
  },
  {
    title: 'Feature Importance and Binary Classification using PyCaret',
    desc: 'A hands-on introduction to binary classification and feature importance with PyCaret.',
    img: 'https://miro.medium.com/v2/resize:fit:828/format:webp/1*y3aROTeP9k5t5O4vlZ2HBg.png',
    url: 'https://medium.com/@p98718/feature-importance-and-binary-classification-using-pycaret-a94b9a6a5b03',
  },
]
