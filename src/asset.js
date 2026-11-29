// Files in public/ are served under the site's base path
// ("/kahlensreactportfolio/" on GitHub Pages), so build their URLs from it.
export const asset = (path) => import.meta.env.BASE_URL + path
