/** Downscale an uploaded photo so it fits in localStorage. Local only: no cloud upload exists in the MVP. */
export function resizeImage(file: File, max = 640): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onerror = () => reject(new Error('Could not read the file'))
    r.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('This is not a valid image'))
      img.onload = () => {
        const s = Math.min(1, max / Math.max(img.width, img.height))
        const c = document.createElement('canvas'); c.width = img.width * s; c.height = img.height * s
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
        resolve(c.toDataURL('image/jpeg', 0.72))
      }
      img.src = String(r.result)
    }
    r.readAsDataURL(file)
  })
}
