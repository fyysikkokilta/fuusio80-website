// Adds the time of the last change to a file URL. Cropping or replacing a file keeps its name, so
// without this browsers and the CDN keep showing the old file until their cache runs out.
export const versionedUrl = (url: string, updatedAt: string | null | undefined): string => {
  const version = updatedAt ? Date.parse(updatedAt) : NaN
  if (Number.isNaN(version)) return url
  return `${url}${url.includes('?') ? '&' : '?'}v=${version}`
}
