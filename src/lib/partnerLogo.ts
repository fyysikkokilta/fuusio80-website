// Sizes of the partner logos. Shared by the partner section on the site (components/Partners.tsx)
// and by the logo size check in the admin (globals/PartnerSection.ts), so they cannot drift apart.

/** The box a logo is fitted into, in CSS pixels. */
export const LOGO_BOX = {
  main: { width: 300, height: 120 },
  other: { width: 160, height: 70 }
} as const

export type LogoKind = keyof typeof LOGO_BOX

// A logo is fitted inside its box and grows 10% on hover, and screens may have twice the pixels, so
// a logo looks sharp when its image is at least 2.2 times the box in the dimension that limits it.
const SHARP_FACTOR = 2.2

/** The smallest image that stays sharp: it needs at least one of the two sizes. */
export const minLogoSize = (kind: LogoKind) => ({
  minWidth: Math.ceil(LOGO_BOX[kind].width * SHARP_FACTOR),
  minHeight: Math.ceil(LOGO_BOX[kind].height * SHARP_FACTOR)
})

/**
 * Whether an image is too small to stay sharp as a logo: under both minimums. Vector images scale
 * without losing sharpness, and images of unknown size cannot be judged, so neither counts as small.
 * Used by the size check when saving and by the hint in the admin, so they always agree.
 */
export const isLogoTooSmall = (
  media: { width?: number | null; height?: number | null; mimeType?: string | null },
  minWidth: number,
  minHeight: number
) => {
  if (media.mimeType === 'image/svg+xml') return false
  if (!media.width || !media.height) return false
  return media.width < minWidth && media.height < minHeight
}
