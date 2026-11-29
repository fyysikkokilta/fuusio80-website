// Helpers that build Lexical rich text nodes for the seed script.
export type Node = Record<string, unknown>

export const text = (value: string): Node => ({
  type: 'text',
  text: value,
  detail: 0,
  format: 0,
  mode: 'normal',
  style: '',
  version: 1
})
export const element = (type: string, children: Node[], extra: Node = {}): Node => ({
  type,
  children,
  direction: 'ltr',
  format: '',
  indent: 0,
  version: 1,
  ...extra
})
export const paragraph = (value: string) => element('paragraph', [text(value)], { textFormat: 0 })
export const heading = (value: string) => element('heading', [text(value)], { tag: 'h2' })
export const block = (fields: Node): Node => ({ type: 'block', format: '', version: 2, fields })
export const richText = (...children: Node[]) => ({ root: element('root', children) }) as never

export type Locale = 'fi' | 'en'
// A text in both languages: [Finnish, English]
export type Texts = readonly [fi: string, en: string]
export const pick = (locale: Locale, texts: Texts) => texts[locale === 'fi' ? 0 : 1]

export const BOLD = 1
export const ITALIC = 2
export const styled = (value: string, format: number): Node => ({ ...text(value), format })
export const paragraphOf = (...children: Node[]) =>
  element('paragraph', children, { textFormat: 0 })
export const subheading = (value: string) => element('heading', [text(value)], { tag: 'h3' })
export const quote = (value: string) => element('quote', [text(value)])
export const bulletList = (...items: string[]) =>
  element(
    'list',
    items.map((item, index) => element('listitem', [text(item)], { value: index + 1 })),
    { listType: 'bullet', tag: 'ul', start: 1 }
  )
export const externalLink = (label: string, url: string) =>
  element('link', [text(label)], {
    version: 3,
    fields: { linkType: 'custom', url, newTab: true }
  })

// Colors of the text color picker, see utils/textState.ts
export const colored = (value: string, color: string): Node => ({ ...text(value), $: { color } })
export const headingOf = (tag: 'h3' | 'h4', value: string) =>
  element('heading', [text(value)], { tag })
export const orderedList = (...items: string[]) =>
  element(
    'list',
    items.map((item, index) => element('listitem', [text(item)], { value: index + 1 })),
    { listType: 'number', tag: 'ol', start: 1 }
  )
export const checklist = (...items: [label: string, checked: boolean][]) =>
  element(
    'list',
    items.map(([label, checked], index) =>
      element('listitem', [text(label)], { value: index + 1, checked })
    ),
    { listType: 'check', tag: 'ul', start: 1 }
  )
// The first row is the header row
export const table = (...rows: string[][]) =>
  element(
    'table',
    rows.map((cells, rowIndex) =>
      element(
        'tablerow',
        cells.map((cell) =>
          element('tablecell', [paragraph(cell)], {
            headerState: rowIndex === 0 ? 1 : 0,
            colSpan: 1,
            rowSpan: 1,
            backgroundColor: null
          })
        )
      )
    )
  )
export const pageLink = (label: string, pageId: number) =>
  element('link', [text(label)], {
    version: 3,
    fields: { linkType: 'internal', doc: { relationTo: 'pages', value: pageId }, newTab: false }
  })
export const upload = (relationTo: 'media' | 'documents', id: number, fields: Node = {}): Node => ({
  type: 'upload',
  version: 3,
  format: '',
  relationTo,
  value: id,
  fields
})
export const collapsible = (title: string, body: string, isOpenByDefault = false) =>
  block({ blockType: 'collapsible', title, content: richText(paragraph(body)), isOpenByDefault })
