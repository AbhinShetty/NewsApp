// The news categories NewsAPI supports. The menu and the routes are both built from this list.
const categories = [
  'business',
  'entertainment',
  'general',
  'health',
  'science',
  'sports',
  'technology',
]

export const capitalizeFirstLetter = (text) => text.charAt(0).toUpperCase() + text.slice(1)

export default categories
