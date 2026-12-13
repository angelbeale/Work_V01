// Resolves a site path such as '/projects/x/cover.jpg' against the base the
// site is served from. Full URLs (https://...) pass through untouched.
export const url = (path) =>
  path && path.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path
