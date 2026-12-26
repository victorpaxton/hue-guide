// Keep old offline placeholders distinct from the published human readings.
export function audioPath(slug: string, lang: string): string {
  return `audio/${slug}.${lang}.v2.mp3`;
}
