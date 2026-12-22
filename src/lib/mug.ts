// Shared by mug.svelte (first render) and effects.ts (clock and sips).

/** Where the top of the drink sits in the mug's SVG, for a level from 0 (empty) to 1 (full) */
export const drinkY = (level: number) => 204 + 150 * (1 - Math.min(1, Math.max(0, level)))

