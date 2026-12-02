const files = import.meta.glob('../assets/images/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>

const entries = Object.entries(files).map(([path, url]) => {
  const parts = path.toLowerCase().split('/')
  const base = (parts.pop() as string).replace(/\.[^.]+$/, '')
  return { base, dir: parts.pop() as string, url } // dir = the folder the file sits in
})

/**
 * Finds a bundled photo. Any of these work (extension may be jpg, jpeg, png or webp, any letter case):
 *   src/assets/images/a1.jpg              (simplest: no folders needed)
 *   src/assets/images/artisans/a1.jpg     (tidy folders)
 *   src/assets/images/artisansa1.jpg      (what you get if "artisans/a1.jpg" is typed as a file name)
 */
export function bundledImage(folder: string, name: string): string | undefined {
  const n = name.toLowerCase(), f = folder.toLowerCase()
  const accepted = [n, `${f}-${n}`, `${f}_${n}`, `${f}${n}`]
  return entries.find(e => accepted.includes(e.base) && (e.dir === f || e.dir === 'images'))?.url
}
/** Product photos: <id>.jpg, then <id>-2.jpg, <id>-3.jpg, <id>-4.jpg */
export const galleryFor = (id: string) => [id, `${id}-2`, `${id}-3`, `${id}-4`].map(n => bundledImage('products', n)).filter((s): s is string => !!s)
