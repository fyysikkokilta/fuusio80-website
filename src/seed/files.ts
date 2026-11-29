// Placeholder images and a PDF for the seed script, generated in code so no binary files are
// needed in the repository. They are flat colour shapes from the site palette, meant to be replaced.
import { readFile } from 'node:fs/promises'

import type { Payload } from 'payload'
import sharp from 'sharp'

const DARK_BLUE = '#00274f'
const BLUE = '#60878a'
const LIGHT_YELLOW = '#ddd3a3'
const YELLOW = '#d8b435'
const GREEN = '#7c9767'
const ORANGE = '#b26f00'

interface ImageSpec {
  width: number
  height: number
  background: string
  shape: string
  alt: string
  /** A button graphic on a transparent background instead of the circles, see drawButton */
  button?: 'plaque' | 'emblem'
}

// Logos are at least 2.2 times their box on the site, see lib/partnerLogo.ts
const IMAGES = {
  cardYear: {
    width: 1200,
    height: 800,
    background: DARK_BLUE,
    shape: YELLOW,
    alt: 'Placeholder: jubilee year'
  },
  cardWeek: {
    width: 1200,
    height: 800,
    background: BLUE,
    shape: LIGHT_YELLOW,
    alt: 'Placeholder: Fuusio week'
  },
  eventQuiz: {
    width: 800,
    height: 800,
    background: GREEN,
    shape: LIGHT_YELLOW,
    alt: 'Placeholder: physics quiz'
  },
  eventBall: {
    width: 800,
    height: 800,
    background: ORANGE,
    shape: YELLOW,
    alt: 'Placeholder: main party'
  },
  portraitA: {
    width: 600,
    height: 600,
    background: BLUE,
    shape: DARK_BLUE,
    alt: 'Placeholder portrait'
  },
  portraitB: {
    width: 600,
    height: 600,
    background: YELLOW,
    shape: ORANGE,
    alt: 'Placeholder portrait'
  },
  inviteFront: {
    width: 900,
    height: 1200,
    background: DARK_BLUE,
    shape: YELLOW,
    alt: 'Placeholder: front of the invitation'
  },
  inviteBack: {
    width: 900,
    height: 1200,
    background: LIGHT_YELLOW,
    shape: DARK_BLUE,
    alt: 'Placeholder: back of the invitation'
  },
  inline: {
    width: 1600,
    height: 900,
    background: GREEN,
    shape: DARK_BLUE,
    alt: 'Placeholder image in text'
  },
  logoMain: {
    width: 700,
    height: 280,
    background: LIGHT_YELLOW,
    shape: DARK_BLUE,
    alt: 'Placeholder logo of a main partner'
  },
  logoOtherA: {
    width: 400,
    height: 170,
    background: LIGHT_YELLOW,
    shape: GREEN,
    alt: 'Placeholder logo of a partner'
  },
  logoOtherB: {
    width: 400,
    height: 170,
    background: LIGHT_YELLOW,
    shape: ORANGE,
    alt: 'Placeholder logo of a partner'
  },
  buttonA: {
    width: 640,
    height: 160,
    background: ORANGE,
    shape: YELLOW,
    alt: 'Placeholder button graphic',
    button: 'plaque'
  },
  buttonB: {
    width: 640,
    height: 160,
    background: BLUE,
    shape: LIGHT_YELLOW,
    alt: 'Placeholder button graphic',
    button: 'emblem'
  }
} satisfies Record<string, ImageSpec>

export type ImageKey = keyof typeof IMAGES

export interface SeedFiles {
  images: Record<ImageKey, number>
  /** The real Fuusio 80 logo, with its empty margins cut off */
  logoId: number
  /** The real page background */
  backgroundId: number
  /** Missing when the PDF could not be stored, e.g. Ghostscript is not installed */
  documentId: number | null
}

// A circle and a ring on a flat background. No text: the image may be drawn without any fonts.
const drawImage = ({ width, height, background, shape }: ImageSpec) => {
  const radius = Math.min(width, height) / 4
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <rect width="100%" height="100%" fill="${background}"/>
    <circle cx="${width / 2}" cy="${height / 2}" r="${radius}" fill="${shape}"/>
    <circle cx="${width / 2}" cy="${height / 2}" r="${radius * 1.5}" fill="none" stroke="${shape}" stroke-width="${radius / 8}"/>
  </svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

// A plaque with scooped corners, a thin inner line and a diamond at each end, on a transparent
// background like a hand-drawn button. With an emblem a star is drawn in the middle, for a button
// that is shown without its label.
const drawButton = ({ width, height, background, shape, button }: ImageSpec) => {
  const edge = height / 20
  const scoop = height / 4
  const midY = height / 2
  // The outline of the plaque, drawn this far inside the image
  const plaque = (inset: number) => {
    const [left, top, right, bottom] = [inset, inset, width - inset, height - inset]
    const corner = `A ${scoop} ${scoop} 0 0 0`
    return `M ${left + scoop} ${top} H ${right - scoop} ${corner} ${right} ${top + scoop} V ${bottom - scoop} ${corner} ${right - scoop} ${bottom} H ${left + scoop} ${corner} ${left} ${bottom - scoop} V ${top + scoop} ${corner} ${left + scoop} ${top} Z`
  }
  const diamond = (x: number, size: number) =>
    `<path d="M ${x - size} ${midY} L ${x} ${midY - size} L ${x + size} ${midY} L ${x} ${midY + size} Z" fill="${shape}"/>`
  const ends = [scoop * 2, width - scoop * 2]
  // An eight-pointed star: sixteen points around the middle, every other one close to it
  const star = Array.from({ length: 16 }, (_, index) => {
    const radius = index % 2 === 0 ? height / 3.2 : height / 8
    const angle = (index * Math.PI) / 8
    return `${width / 2 + radius * Math.sin(angle)},${midY - radius * Math.cos(angle)}`
  }).join(' ')
  const emblem = `<polygon points="${star}" fill="${shape}"/>
    <path d="M ${ends[0] + scoop} ${midY} H ${width / 2 - height / 2.4} M ${width / 2 + height / 2.4} ${midY} H ${ends[1] - scoop}" stroke="${shape}" stroke-width="${edge / 2}" stroke-linecap="round"/>`
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <path d="${plaque(edge)}" fill="${background}" stroke="${shape}" stroke-width="${edge}"/>
    <path d="${plaque(edge * 3.5)}" fill="none" stroke="${shape}" stroke-width="${edge / 2.5}"/>
    ${ends.map((x) => diamond(x, height / 9)).join('')}
    ${[edge * 2.2, width - edge * 2.2].flatMap((x) => [edge * 2.2, height - edge * 2.2].map((y) => `<circle cx="${x}" cy="${y}" r="${edge}" fill="${shape}"/>`)).join('')}
    ${button === 'emblem' ? emblem : ''}
  </svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

// The smallest useful PDF: one A4 page with one line of text
const drawPdf = (line: string) => {
  const stream = `BT /F1 24 Tf 72 760 Td (${line}) Tj ET`
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'
  ]
  const header = '%PDF-1.4\n'
  const bodies = objects.map((object, index) => `${index + 1} 0 obj\n${object}\nendobj\n`)
  // Where each object starts in the file, for the cross-reference table
  const offsets = bodies.map((_, index) => header.length + bodies.slice(0, index).join('').length)
  const xrefStart = header.length + bodies.join('').length
  const xref = offsets.map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')
  return Buffer.from(
    `${header}${bodies.join('')}xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${xref}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`,
    'latin1'
  )
}

const createDocument = async (payload: Payload, context: Record<string, unknown>) => {
  const data = drawPdf('Fuusio 80 - placeholder document')
  try {
    const document = await payload.create({
      collection: 'documents',
      data: { title: 'Placeholder document' },
      file: { data, mimetype: 'application/pdf', name: 'placeholder.pdf', size: data.length },
      context
    })
    return document.id
  } catch (error) {
    // PDFs are compressed with Ghostscript when stored, which is not installed everywhere
    payload.logger.warn(
      { err: error },
      'Could not store the placeholder PDF. Skipping PDF content.'
    )
    return null
  }
}

// The real graphics of the site, kept next to this script in ./assets
const createAsset = async (
  payload: Payload,
  context: Record<string, unknown>,
  name: string,
  mimetype: string,
  alt: string
) => {
  const data = await readFile(new URL(`./assets/${name}`, import.meta.url))
  const media = await payload.create({
    collection: 'media',
    data: { alt, blurDataUrl: '' },
    file: { data, mimetype, name: `fuusio80-${name}`, size: data.length },
    context
  })
  return media.id
}

export const createFiles = async (
  payload: Payload,
  context: Record<string, unknown>
): Promise<SeedFiles> => {
  // One at a time: the creations share a database connection
  const entries: (readonly [ImageKey, number])[] = []
  for (const [key, spec] of Object.entries(IMAGES) as [ImageKey, ImageSpec][]) {
    const data = await (spec.button ? drawButton(spec) : drawImage(spec))
    const media = await payload.create({
      collection: 'media',
      // The blur placeholder is filled in by a hook of the collection
      data: { alt: spec.alt, blurDataUrl: '' },
      file: { data, mimetype: 'image/png', name: `placeholder-${key}.png`, size: data.length },
      context
    })
    entries.push([key, media.id])
  }
  return {
    images: Object.fromEntries(entries) as Record<ImageKey, number>,
    logoId: await createAsset(payload, context, 'logo.png', 'image/png', 'Fuusio 80'),
    backgroundId: await createAsset(
      payload,
      context,
      'background.webp',
      'image/webp',
      'Background texture of the site'
    ),
    documentId: await createDocument(payload, context)
  }
}
