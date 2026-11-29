import type {
  Field,
  GlobalConfig,
  TextFieldSingleValidation,
  UploadFieldSingleValidation
} from 'payload'

import { signedIn } from '@/access/signed-in'
import { revalidateGlobal } from '@/hooks/revalidateGlobal'
import { isLogoTooSmall, type LogoKind, minLogoSize } from '@/lib/partnerLogo'

const logoField = (kind: LogoKind): Field => {
  const { minWidth, minHeight } = minLogoSize(kind)

  return {
    name: 'logo',
    type: 'upload',
    relationTo: 'media',
    required: true,
    admin: {
      components: {
        // Shows the size hint in red, in place of a plain description
        Description: {
          path: '@/components/PartnerLogoDescription',
          clientProps: { minWidth, minHeight }
        }
      }
    },
    validate: (async (value, { req }) => {
      if (!value) return 'The logo is required'

      // Upload fields hold the media id, or the whole document in some cases
      const id: number | string =
        typeof value === 'object'
          ? (value as { id: number | string }).id
          : (value as number | string)
      const media = await req.payload.findByID({ collection: 'media', id, depth: 0, req })

      if (isLogoTooSmall(media, minWidth, minHeight)) {
        return `The logo is too small (${media.width} × ${media.height}px) and would look blurry. Use an image at least ${minWidth}px wide or ${minHeight}px tall, or an SVG.`
      }
      return true
    }) satisfies UploadFieldSingleValidation
  }
}

const partnerFields = (kind: LogoKind): Field[] => [
  {
    name: 'name',
    type: 'text',
    required: true,
    admin: { description: 'The name of the partner organization.' }
  },
  {
    name: 'link',
    type: 'text',
    required: true,
    admin: {
      description:
        'The URL of the partner organization, starting with https://, e.g. https://example.com'
    },
    // Without the https:// the browser would treat the link as a path on this site
    validate: ((value) => {
      if (!value) return 'The link is required'
      try {
        const { protocol } = new URL(value)
        if (!/^https?:$/.test(protocol)) return 'The link must start with https://'
      } catch {
        return 'Enter a full link, like https://example.com'
      }
      return true
    }) satisfies TextFieldSingleValidation
  },
  logoField(kind)
]

export const PartnerSection: GlobalConfig = {
  slug: 'partner-section',
  access: {
    read: () => true,
    update: signedIn
  },
  admin: {
    group: 'Globals',
    description: 'Partner organizations and their logos'
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
      admin: {
        description: 'The title of the partner section.'
      }
    },
    {
      name: 'mainPartners',
      type: 'array',
      admin: {
        description:
          'Main partners. Their logos are shown first, larger than the others and on rows of their own above the other partners.'
      },
      fields: partnerFields('main')
    },
    {
      name: 'partners',
      label: 'Other partners',
      type: 'array',
      fields: partnerFields('other')
    }
  ],
  hooks: {
    afterChange: [revalidateGlobal()]
  }
}
