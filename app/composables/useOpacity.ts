const min = 0.4
const max = 0.6

export const useOpacity = (cursor: number, center: number) => useClamp(1 - useRotation(cursor, center), min, max)
