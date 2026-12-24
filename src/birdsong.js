import { ramp } from './land.js'
// Loudest at first light, easy through the day, and silent once it is dark.
export const birdsong = (hour) => ramp(4.8, 6, hour) * (1 - ramp(18, 19.4, hour)) * (1 - 0.5 * ramp(8, 11, hour))
