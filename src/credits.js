// Everyone whose sound is played here is named, in the game itself. James's rule.
// A host's own recording takes the credit line of the one it replaces.
export const credits = (ours, theirs) => [...ours.filter((c) => !theirs.some((t) => t.file === c.file)), ...theirs]
export const creditLine = ({ what, title, by, from, note }) => `${what}: \u201c${title}\u201d by ${by} (${from})${note ? ', ' + note : ''}`
