// Page changes go under a cover: it rises from the bottom with the logo, the
// next page loads beneath it, then it lifts away. This flag carries the
// "a cover is up" state across the page load.
const KEY = 'scaleo:cover';

let flag = false;
try {
  flag = sessionStorage.getItem(KEY) === '1';
  sessionStorage.removeItem(KEY);
} catch (e) {
  // storage blocked: pages simply load without the cover
}

// true when this page was opened from another page of the site under the cover
export const arrivedUnderCover = flag;

export function markCover() {
  try {
    sessionStorage.setItem(KEY, '1');
  } catch (e) {
    /* storage blocked */
  }
}
