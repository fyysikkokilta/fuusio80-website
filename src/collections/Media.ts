import type { CollectionAfterReadHook, CollectionConfig } from 'payload'
import { getPlaiceholder } from 'plaiceholder'

import { revalidateCollection } from '@/hooks/revalidateCollection'
import { revalidateDeletedCollection } from '@/hooks/revalidateDeletedCollection'
import { versionedUrl } from '@/lib/mediaUrl'
import type { Media as MediaDoc } from '@/payload-types'

import { signedIn } from '../access/signed-in'

// A cropped or replaced file keeps its name. The version in the URL makes browsers and the CDN
// fetch it again instead of showing their cached copy of the old file.
const versionUrls: CollectionAfterReadHook<MediaDoc> = ({ doc }) => ({
  ...doc,
  ...(doc.url && { url: versionedUrl(doc.url, doc.updatedAt) }),
  ...(doc.thumbnailURL && { thumbnailURL: versionedUrl(doc.thumbnailURL, doc.updatedAt) })
})

export const Media: CollectionConfig = {
  slug: 'media',
  defaultPopulate: {
    url: true,
    alt: true,
    width: true,
    height: true,
    filename: true,
    prefix: true,
    blurDataUrl: true,
    updatedAt: true // The version of the file URL, see versionUrls
  },
  access: {
    read: () => true,
    create: signedIn,
    update: signedIn,
    delete: signedIn
  },
  admin: {
    useAsTitle: 'filename',
    group: 'Files',
    description:
      'Upload and manage media files. If you want to change an image in the media library, please replace the image with the new one instead of uploading a new version. Beware that this will change the image in all pages that use it.',
    defaultColumns: ['filename', 'alt']
  },
  fields: [
    {
      name: 'alt',
      label: 'Alt Text',
      localized: true,
      type: 'text',
      minLength: 5,
      admin: {
        description:
          'Alternative text for the image for accessibility. Should be provided when the image provides additional information for the page reader or acts as an interactive element. For example, an image with info about an event or a button with an image should have an alt text. In these cases, the alt text should give the same information as the image or tell the action of the button, respectively.'
      }
    },
    {
      name: 'blurDataUrl',
      label: 'Blur Data URL',
      type: 'text',
      required: true,
      admin: {
        hidden: true
      }
    }
  ],
  upload: {
    staticDir: 'public/media',
    mimeTypes: ['image/*'],
    // The file route sends no cache headers by itself, so browsers would download shared images
    // such as page backgrounds again on every page. URLs from the API carry a version (see
    // versionUrls), so a replaced image shows up at once. The cache is still kept short for
    // links without a version: there a replaced image shows up within a day.
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=86400, stale-while-revalidate=604800')
      return headers
    },
    formatOptions: {
      format: 'webp'
    },
    resizeOptions: {
      withoutEnlargement: true, // Don't enlarge images if they're smaller than the specified width
      fit: 'inside', // Keep the aspect ratio and don't crop the image. In other words, the image will be scaled so that it fits within the specified width and height.
      width: 2560, // Max width for images
      height: 1440 // Max height for images
    }
  },
  hooks: {
    beforeValidate: [
      async ({ req, operation, data }) => {
        if ((operation === 'create' || operation === 'update') && data && req.file) {
          const { base64 } = await getPlaiceholder(req.file.data)
          data.blurDataUrl = base64
        }
        return data
      }
    ],
    afterRead: [versionUrls],
    afterChange: [revalidateCollection('media')],
    afterDelete: [revalidateDeletedCollection('media')]
  }
}
