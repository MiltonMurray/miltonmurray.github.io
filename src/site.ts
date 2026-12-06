// Site-wide settings. Empty strings hide the matching link or line.
export const SITE = {
  name: 'Milton Murray',
  title: 'Milton Murray · Backend software engineer',
  description:
    'Backend software engineer with 7+ years of experience building reliable systems, enterprise integrations, and intelligent automation.',
  stack: ['.NET', 'C#', 'SQL Server'],
  aiTool: 'Claude Code',
  // Email is stored reversed + base64 so the address never appears as plain text in the page or repo.
  // To change it: btoa('you@example.com'.split('').reverse().join('')) in a browser console.
  emailEncoded: 'ZW0ubXBAeWFycnVtbm90bGlt',
  linkedin: 'https://www.linkedin.com/in/miltonmurray/',
  github: 'https://github.com/MiltonMurray',
  x: 'https://x.com/buildinstealth',
  resume: '', // header Resume button opens /resume.pdf (add public/resume.pdf); set a path here to also show the link in About
  now: '', // one line on what you are building or learning right now
  contactLine:
    "I'm always open to conversations about engineering, emerging technology, and opportunities to build something meaningful together.",
  availability: 'Open to engineering opportunities · Remote preferred',
};
