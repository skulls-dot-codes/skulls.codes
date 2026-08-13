const min = 1
const max = 1.4

export const useBrightness = (cursor: number, center: number) => useClamp(1 - useRotation(cursor, center), min, max)
