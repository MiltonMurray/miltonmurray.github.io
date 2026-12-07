// Editable content lives in src/data/*.json, one file per area, each a section in Pages CMS.
// Empty strings hide the matching link or line.
import site from './data/site.json';
import hero from './data/hero.json';
import about from './data/about.json';
import connect from './data/connect.json';

export const SITE = site; // name, browser/search title and description, resume
export const HERO = hero; // headline, highlighted words, subheading, badges
export const ABOUT = about; // quote, facts, paragraphs (the first is the intro)
// emailEncoded is the address reversed and base64-encoded, so it never appears as plain text in the page:
//   btoa('you@example.com'.split('').reverse().join(''))
export const CONNECT = connect; // description, availability, social links, email
