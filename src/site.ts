// Site-wide settings live in src/data/site.json so they can be edited in Pages CMS.
// Empty strings hide the matching link or line.
// emailEncoded is the address reversed and base64-encoded, so it never appears as plain text in the page:
//   btoa('you@example.com'.split('').reverse().join(''))
import data from './data/site.json';

export const SITE = data;
