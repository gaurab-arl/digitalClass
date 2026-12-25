type Counts = { held: number; attended: number }

/** How many of the next classes can be missed while staying at or above the minimum. */
export const canMiss = ({ held, attended }: Counts, required: number) => Math.max(0, Math.floor((100 * attended) / required - held))

/** Classes in a row to attend before the rate reaches the minimum again. */
export const mustAttend = ({ held, attended }: Counts, required: number) => Math.max(1, Math.ceil((required * held - 100 * attended) / (100 - required)))

export const isLow = ({ held, attended }: Counts, required: number) => held > 0 && 100 * attended < required * held
