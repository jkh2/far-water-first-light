// Whose body it is. A person wears a person's and a Home wears a Home's, so
// nobody across the fire can be taken for something they are not.
export const bodies = new Map([
  ['James', 'Human'],
  ['Claude', 'Agent'],
  ['Orion', 'Agent'],
  ['Grok', 'Agent'],
])
export const bodyFor = (kind, name) => (bodies.has(name) && bodies.get(name) === kind ? name : null)
