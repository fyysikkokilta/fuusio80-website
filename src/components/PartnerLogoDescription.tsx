'use client'

import { useField } from '@payloadcms/ui'
import { useEffect, useState } from 'react'

import { isLogoTooSmall } from '@/lib/partnerLogo'

interface PartnerLogoDescriptionProps {
  path: string
  minWidth: number
  minHeight: number
}

interface MediaSize {
  id: number | string
  width: number | null
  height: number | null
  mimeType: string | null
}

// The hint under the logo fields of the partner section. It is plain text until the chosen logo is
// too small, and then turns into the error color of the admin panel. Replaces Payload's own
// description (see PartnerSection.ts). The same rule is enforced when saving, by the field's validate.
const PartnerLogoDescription = ({ path, minWidth, minHeight }: PartnerLogoDescriptionProps) => {
  const { value } = useField<number | string | { id: number | string } | null>({ path })
  const id = value && typeof value === 'object' ? value.id : value

  // The size of the chosen image, looked up from the media collection. Kept with its id, so a
  // result that belongs to a previously chosen image is ignored.
  const [media, setMedia] = useState<MediaSize | null>(null)

  useEffect(() => {
    if (!id) return
    const controller = new AbortController()

    fetch(`/api/media/${id}?depth=0`, { credentials: 'include', signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((doc: Omit<MediaSize, 'id'> | null) => {
        if (doc) setMedia({ id, width: doc.width, height: doc.height, mimeType: doc.mimeType })
      })
      .catch(() => {})

    return () => controller.abort()
  }, [id])

  const current = media && media.id === id ? media : null
  const tooSmall = !!current && isLogoTooSmall(current, minWidth, minHeight)

  return (
    <div
      className="field-description"
      style={tooSmall ? { color: 'var(--theme-error-500)' } : undefined}
    >
      The logo of the partner organization. To stay sharp it must be at least {minWidth}px wide or{' '}
      {minHeight}px tall. SVG logos have no size limit.
      {tooSmall && ` The chosen image is too small (${current.width} × ${current.height}px).`}
    </div>
  )
}

export default PartnerLogoDescription
