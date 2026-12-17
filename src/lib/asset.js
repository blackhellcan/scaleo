// Files in public/ are served from the site's base path: "/" in development,
// "/scaleo/" on GitHub Pages. Build every public file URL through this.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
