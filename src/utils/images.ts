const files = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

/** Finds a bundled photo at src/assets/images/<folder>/<name>.(jpg|jpeg|png|webp). Returns undefined if it does not exist. */
export function bundledImage(folder: string, name: string): string | undefined {
  const re = new RegExp(`/${folder}/${name}\\.(jpe?g|png|webp)$`)
  const key = Object.keys(files).find(k => re.test(k))
  return key ? files[key] : undefined
}
/** Product photos: <id>.jpg, then <id>-2.jpg, <id>-3.jpg, <id>-4.jpg */
export const galleryFor = (id: string) => [id, `${id}-2`, `${id}-3`, `${id}-4`].map(n => bundledImage('products', n)).filter((s): s is string => !!s)
