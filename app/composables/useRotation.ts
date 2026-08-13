const threshhold = 10

export const useRotation = (cursor: number, center: number) => useClamp(cursor - center, -threshhold, threshhold)
