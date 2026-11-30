import Image from 'next/image'

import type { Media } from '@/payload-types'

interface NavbarBrandProps {
  LinkElement: React.ElementType
  logo?: Media | string | number | null
  title: string
  onClose?: () => void
}

// The logo when there is one, otherwise the title as text. The logo already spells the name, so
// showing both would say it twice; the title is then the alt text of the logo.
// How tall the logo is in the header, in pixels (72 = 1.5 times the earlier 48). The floating logo
// flies to the header and ends at this height (Navigation/index.tsx), so change it only here.
export const BRAND_LOGO_HEIGHT_PX = 72

export const NavbarBrand = ({ LinkElement, logo, title, onClose }: NavbarBrandProps) => (
  <LinkElement href="/" className="flex items-center gap-2 hover:no-underline" onClick={onClose}>
    {!!logo && typeof logo === 'object' && logo.url ? (
      <Image
        priority
        src={logo.url}
        alt={title}
        unoptimized
        width={BRAND_LOGO_HEIGHT_PX}
        height={BRAND_LOGO_HEIGHT_PX}
        // The height is fixed and the width follows the image. Without this the base styles make the
        // height follow the width, and a portrait logo sticks out of the bar. The logo is taller than
        // the navigation items (h-12), so it sets the height of the bar.
        className="brand-logo w-auto"
        style={{ height: BRAND_LOGO_HEIGHT_PX }}
      />
    ) : (
      <span className="font-display text-glow text-2xl">{title}</span>
    )}
  </LinkElement>
)
