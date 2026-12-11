/** Minimal world grid stub — used only when a stat has a map visual. */
export const WORLD = {
  west: -180,
  east: 180,
  north: 85,
  south: -60,
  columns: 72,
  rows: 36,
}

/** Sparse land mask (false = ocean). Size = columns * rows. */
export const worldLand: boolean[] = Array.from(
  { length: WORLD.columns * WORLD.rows },
  (_, index) => {
    const x = index % WORLD.columns
    const y = Math.floor(index / WORLD.columns)
    // Coarse continents for optional map visuals.
    const lon = WORLD.west + ((x + 0.5) / WORLD.columns) * (WORLD.east - WORLD.west)
    const lat = WORLD.north - ((y + 0.5) / WORLD.rows) * (WORLD.north - WORLD.south)
    if (lat < -55 || lat > 75) return false
    if (lon > -130 && lon < -60 && lat > 15 && lat < 70) return true // N America
    if (lon > -85 && lon < -35 && lat > -55 && lat < 12) return true // S America
    if (lon > -20 && lon < 60 && lat > 35 && lat < 72) return true // Europe
    if (lon > -18 && lon < 52 && lat > -35 && lat < 37) return true // Africa
    if (lon > 40 && lon < 150 && lat > 5 && lat < 75) return true // Asia
    if (lon > 110 && lon < 155 && lat > -45 && lat < -10) return true // Australia
    return false
  },
)
