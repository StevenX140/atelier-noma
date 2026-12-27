/** Scroll offsets by history entry, so Back returns you to where you were. */
const positions = new Map<string, number>()

export const scrollMemory = {
  save: (key: string, offset: number) => void positions.set(key, offset),
  read: (key: string) => positions.get(key),
}
