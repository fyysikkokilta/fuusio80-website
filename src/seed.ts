// Fills an empty database with starter content so the site is not blank.
// Run once with: pnpm seed
// Everything created here is placeholder content meant to be edited in /admin. Every block of the
// site is used at least once, so the seeded site doubles as a visual test of the theme.
import config from '@payload-config'
import { getPayload } from 'payload'

import { HOME_PATH } from '@/utils/homePath'

import { allEvents, ballEvents, eventsBlock, weekEvents, yearEvents } from './seed/events'
import { createFiles, type SeedFiles } from './seed/files'
import {
  block,
  BOLD,
  bulletList,
  checklist,
  collapsible,
  colored,
  externalLink,
  heading,
  headingOf,
  ITALIC,
  type Locale,
  orderedList,
  pageLink,
  paragraph,
  paragraphOf,
  pick,
  quote,
  richText,
  styled,
  subheading,
  table,
  text,
  type Texts,
  upload
} from './seed/lexical'

// Skip the Next.js cache revalidation hooks: there is no Next.js server in a script.
const context = { skipRevalidate: true }

// What exists when the content of a page is built
interface Seeded {
  files: SeedFiles
  /** Ids of the pages created so far, in the order of the list below */
  pageIds: number[]
}

interface SeedPage {
  title: Texts
  path: Texts
  card: Texts
  content: (locale: Locale, seeded: Seeded) => ReturnType<typeof richText>
}

const pages: SeedPage[] = [
  {
    title: ['Juhlavuosi', 'Jubilee year'],
    path: ['juhlavuosi', 'jubilee-year'],
    card: ['Koko vuoden juhlatapahtumat', 'Celebrations throughout the year'],
    content: (l, { files }) =>
      richText(
        paragraph(
          pick(l, [
            'Fyysikkokilta täyttää 80 vuotta. Juhlavuoden tapahtumat löytyvät tältä sivulta.',
            'The Guild of Physics turns 80. The events of the jubilee year are listed here.'
          ])
        ),
        heading(pick(l, ['Mitä on luvassa', 'What to expect'])),
        bulletList(
          ...(l === 'fi'
            ? [
                'Tapahtumia syksystä kevääseen',
                'Juhlavuoden haalarimerkki',
                'Kilta 80 -historiikki'
              ]
            : [
                'Events from autumn to spring',
                'A jubilee overall patch',
                'The Guild 80 history book'
              ])
        ),
        heading(pick(l, ['Tapahtumat', 'Events'])),
        eventsBlock(l, files, yearEvents, 'list'),
        ...(files.documentId
          ? [
              heading(pick(l, ['Historiikki', 'History book'])),
              block({ blockType: 'pdf-viewer', type: 'internal', documents: [files.documentId] })
            ]
          : []),
        heading(pick(l, ['Usein kysyttyä', 'Frequently asked'])),
        collapsible(
          pick(l, ['Kuka voi osallistua?', 'Who can take part?']),
          pick(l, [
            'Kaikki killan jäsenet, alumnit ja ystävät ovat tervetulleita.',
            'All guild members, alumni and friends are welcome.'
          ]),
          true
        ),
        collapsible(
          pick(l, ['Miten ilmoittaudun?', 'How do I sign up?']),
          pick(l, [
            'Ilmoittautuminen tapahtuu Ilmomasiinassa. Linkki löytyy kunkin tapahtuman kohdalta.',
            'Sign-up is in Ilmomasiina. The link is shown with each event.'
          ])
        )
      )
  },
  {
    title: ['Fuusioviikko', 'Fuusio week'],
    path: ['fuusioviikko', 'fuusio-week'],
    card: ['Juhlaviikon ohjelma päivä päivältä', 'The programme of the week, day by day'],
    content: (l, { files }) =>
      richText(
        paragraph(
          pick(l, [
            'Fuusiota edeltävän juhlaviikon tapahtumat. Valitse tapahtuma nähdäksesi sen tiedot.',
            'Events of the week leading up to Fuusio. Pick an event to see its details.'
          ])
        ),
        eventsBlock(l, files, weekEvents, 'tabs'),
        quote(
          pick(l, [
            'Viikko, jonka jälkeen maanantai tuntuu lomalta.',
            'A week after which Monday feels like a holiday.'
          ])
        )
      )
  },
  {
    title: ['Fuusio', 'Fuusio'],
    path: ['fuusio', 'fuusio'],
    card: ['Pääjuhla 13.3.2027', 'The main party on 13 March 2027'],
    content: (l, { files }) =>
      richText(
        paragraphOf(
          text(pick(l, ['Fuusio 80 juhlitaan ', 'Fuusio 80 is celebrated on '])),
          styled(pick(l, ['13.3.2027', '13 March 2027']), BOLD),
          text(
            pick(l, [
              '. Viikonloppuun kuuluvat cocktailtilaisuus, pääjuhla, jatkot ja seuraavan päivän ',
              '. The weekend includes a cocktail event, the main party, an afterparty and a '
            ])
          ),
          styled(pick(l, ['sillisaamiainen', 'herring breakfast']), ITALIC),
          text(pick(l, ['.', ' the next day.']))
        ),
        block({
          blockType: 'two-columns',
          wrapOnMobile: true,
          layout: 'grid-cols-[2fr_1fr]',
          contentLeft: richText(
            subheading(pick(l, ['Illan kulku', 'The evening'])),
            bulletList(
              ...(l === 'fi'
                ? ['14.00 Cocktailtilaisuus', '17.00 Pääjuhla alkaa', '00.00 Jatkot']
                : ['2 pm Cocktail event', '5 pm Main party begins', '12 am Afterparty'])
            )
          ),
          contentRight: richText(
            block({
              blockType: 'card',
              backgroundColor: '#201e1e',
              textColor: '#ffffff',
              content: richText(
                subheading(pick(l, ['Pukukoodi', 'Dress code'])),
                paragraph(
                  pick(l, [
                    'Frakki tai tumma puku, pitkä iltapuku. Akateemiset kunniamerkit.',
                    'White tie or dark suit, evening gown. Academic decorations.'
                  ])
                )
              )
            })
          )
        }),
        heading(pick(l, ['Kutsu', 'Invitation'])),
        paragraph(
          pick(l, [
            'Käännä kutsua vetämällä tai nuolinäppäimillä.',
            'Drag or use the arrow keys to turn the invitation.'
          ])
        ),
        block({
          blockType: 'rotatable-plane',
          frontImage: files.images.inviteFront,
          backImage: files.images.inviteBack
        }),
        heading(pick(l, ['Ilmoittautuminen', 'Registration'])),
        eventsBlock(l, files, ballEvents, 'list', 'upcoming'),
        heading(pick(l, ['Linkit', 'Links'])),
        block({
          blockType: 'link-buttons',
          buttons: [
            {
              label: pick(l, ['Ilmomasiina', 'Ilmomasiina']),
              url: 'https://ilmo.fyysikkokilta.fi'
            },
            {
              label: pick(l, ['Fyysikkokilta', 'Guild of Physics']),
              url: 'https://fyysikkokilta.fi'
            },
            { label: 'Instagram', url: 'https://www.instagram.com/fyysikkokilta' }
          ]
        })
      )
  },
  {
    title: ['Yhteystiedot', 'Contact'],
    path: ['yhteystiedot', 'contact'],
    card: ['Juhlavuositoimikunta', 'The jubilee committee'],
    content: (l, { files }) =>
      richText(
        paragraphOf(
          text(
            pick(l, [
              'Fuusio 80:n järjestää juhlavuositoimikunta. Killan omat sivut: ',
              'Fuusio 80 is organised by the jubilee committee. The website of the guild: '
            ])
          ),
          externalLink('fyysikkokilta.fi', 'https://fyysikkokilta.fi'),
          text('.')
        ),
        // Placeholder people: example.com addresses do not exist
        block({
          blockType: 'team',
          members: [
            {
              name: 'Aino Esimerkki',
              role: pick(l, ['Juhlavuosivastaava', 'Head of the jubilee year']),
              email: 'aino@example.com',
              image: files.images.portraitA,
              telegram: 'ainoesimerkki'
            },
            {
              name: 'Väinö Malli',
              role: pick(l, ['Pääjuhla', 'Main party']),
              email: 'vaino@example.com',
              image: files.images.portraitB
            },
            {
              name: 'Helmi Näyte',
              role: pick(l, ['Yrityssuhteet', 'Partnerships']),
              telegram: 'helmin'
            },
            {
              name: 'Onni Paikkamerkki',
              role: pick(l, ['Viestintä ja grafiikka', 'Communications and graphics'])
            }
          ]
        })
      )
  },
  // Every rich text feature on one page, for checking fonts and colors
  {
    title: ['Tyylinäyte', 'Style sample'],
    path: ['tyylinayte', 'style-sample'],
    card: ['Kaikki tekstityylit yhdellä sivulla', 'Every text style on one page'],
    content: (l, { files, pageIds }) =>
      richText(
        paragraphOf(
          text(pick(l, ['Leipätekstiä, ', 'Body text, '])),
          styled(pick(l, ['lihavoitua', 'bold']), BOLD),
          text(', '),
          styled(pick(l, ['kursivoitua', 'italic']), ITALIC),
          text(pick(l, [', värillistä ', ', coloured '])),
          colored(pick(l, ['keltaista', 'yellow']), 'fkYellow'),
          text(pick(l, [' ja ', ' and '])),
          colored(pick(l, ['sinistä', 'blue']), 'fkBlue'),
          text(pick(l, [', sekä linkki sivulle ', ', and a link to the page '])),
          pageLink(pick(l, pages[0].title), pageIds[0]),
          text(pick(l, [' ja sivustolle ', ' and to the site '])),
          externalLink('fyysikkokilta.fi', 'https://fyysikkokilta.fi'),
          text('.')
        ),
        heading(pick(l, ['Otsikko 2', 'Heading 2'])),
        headingOf('h3', pick(l, ['Otsikko 3', 'Heading 3'])),
        headingOf('h4', pick(l, ['Otsikko 4', 'Heading 4'])),
        quote(pick(l, ['Lainaus erottuu muusta tekstistä.', 'A quote stands out from the text.'])),
        heading(pick(l, ['Listat', 'Lists'])),
        bulletList(
          ...(l === 'fi' ? ['Ranskalainen viiva', 'Toinen viiva'] : ['A bullet', 'Another bullet'])
        ),
        orderedList(
          ...(l === 'fi' ? ['Ensimmäinen', 'Toinen', 'Kolmas'] : ['First', 'Second', 'Third'])
        ),
        checklist(
          [pick(l, ['Tehty asia', 'A done thing']), true],
          [pick(l, ['Tekemätön asia', 'A thing to do']), false]
        ),
        heading(pick(l, ['Taulukko', 'Table'])),
        table(
          ...(l === 'fi'
            ? [
                ['Lippu', 'Hinta', 'Sisältää'],
                ['Opiskelija', '95 €', 'Illallinen ja jatkot'],
                ['Alumni', '115 €', 'Illallinen ja jatkot']
              ]
            : [
                ['Ticket', 'Price', 'Includes'],
                ['Student', '€95', 'Dinner and afterparty'],
                ['Alumni', '€115', 'Dinner and afterparty']
              ])
        ),
        heading(pick(l, ['Kuva ja tiedosto', 'Image and file'])),
        upload('media', files.images.inline, {
          caption: pick(l, ['Paikkamerkkikuva tekstin seassa', 'A placeholder image inside text'])
        }),
        ...(files.documentId ? [upload('documents', files.documentId)] : []),
        heading(pick(l, ['Lohkot', 'Blocks'])),
        block({
          blockType: 'card',
          backgroundColor: '#fbdb1d',
          textColor: '#000000',
          content: richText(
            paragraph(
              pick(l, ['Kortti omalla taustavärillään.', 'A card with its own background colour.'])
            )
          )
        }),
        collapsible(
          pick(l, ['Avattava osio', 'A collapsible section']),
          pick(l, ['Sisältö näkyy vasta avattaessa.', 'The content shows only when opened.'])
        ),
        block({
          blockType: 'two-columns',
          wrapOnMobile: false,
          layout: 'grid-cols-[1fr_1fr]',
          contentLeft: richText(paragraph(pick(l, ['Vasen palsta.', 'Left column.']))),
          contentRight: richText(paragraph(pick(l, ['Oikea palsta.', 'Right column.'])))
        }),
        block({
          blockType: 'link-buttons',
          buttons: [
            { label: pick(l, ['Vihreä', 'Green']), url: 'https://fyysikkokilta.fi' },
            {
              label: pick(l, ['Tummansininen', 'Dark blue']),
              url: 'https://fyysikkokilta.fi',
              color: 'darkblue'
            },
            {
              label: pick(l, ['Kulta', 'Gold']),
              url: 'https://fyysikkokilta.fi',
              color: 'gold'
            },
            {
              label: pick(l, ['Beige', 'Beige']),
              url: 'https://fyysikkokilta.fi',
              color: 'beige'
            },
            {
              label: pick(l, [
                'Vaaleansininen, jossa on pitkä teksti',
                'Light blue with a long label'
              ]),
              url: 'https://fyysikkokilta.fi',
              color: 'lightblue'
            },
            {
              label: pick(l, ['Oranssi', 'Orange']),
              url: 'https://fyysikkokilta.fi',
              color: 'orange'
            },
            {
              label: pick(l, ['Oma grafiikka', 'Own graphic']),
              url: 'https://fyysikkokilta.fi',
              image: files.images.buttonA
            },
            {
              label: pick(l, ['Pelkkä grafiikka', 'Graphic only']),
              url: 'https://fyysikkokilta.fi',
              image: files.images.buttonB,
              hideLabel: true
            }
          ]
        })
      )
  }
]

const payload = await getPayload({ config })

const existing = await payload.count({ collection: 'pages' })
if (existing.totalDocs > 0) {
  payload.logger.error('Database already has pages. Seed only runs on an empty database.')
  process.exit(1)
}

const files = await createFiles(payload, context)

const pageData = (page: SeedPage, locale: Locale, seeded: Seeded) => ({
  title: pick(locale, page.title),
  path: pick(locale, page.path),
  content: page.content(locale, seeded),
  _status: 'published' as const
})

const created: { id: number; page: SeedPage }[] = []
let navigationRowIds: (string | undefined)[] = []
for (const page of pages) {
  const seeded: Seeded = { files, pageIds: created.map(({ id }) => id) }
  const { id } = await payload.create({
    collection: 'pages',
    locale: 'fi',
    data: { ...pageData(page, 'fi', seeded), fullWidth: true },
    context
  })
  await payload.update({
    collection: 'pages',
    id,
    locale: 'en',
    data: pageData(page, 'en', seeded),
    context
  })
  created.push({ id, page })
}

// The front page is a normal page with the path "home", shown at the site root
// The section cards block takes at most four cards. The first two get a background image, the
// rest show the plain glow.
const MAX_SECTION_CARDS = 4
const cardImages: (number | undefined)[] = [files.images.cardYear, files.images.cardWeek]
const homeContent = (locale: Locale) =>
  richText(
    block({
      blockType: 'section-cards',
      cards: created.slice(0, MAX_SECTION_CARDS).map(({ id, page }, index) => ({
        title: pick(locale, page.title),
        description: pick(locale, page.card),
        page: id,
        image: cardImages[index]
      }))
    }),
    heading(pick(locale, ['Kalenteri', 'Calendar'])),
    eventsBlock(locale, files, allEvents, 'calendar')
  )
const home = await payload.create({
  collection: 'pages',
  locale: 'fi',
  data: {
    title: 'Fuusio 80',
    path: HOME_PATH,
    content: homeContent('fi'),
    fullWidth: true,
    _status: 'published'
  },
  context
})
await payload.update({
  collection: 'pages',
  id: home.id,
  locale: 'en',
  data: { title: 'Fuusio 80', content: homeContent('en'), _status: 'published' },
  context
})

for (const locale of ['fi', 'en'] as const) {
  const fi = locale === 'fi'

  const navigation = await payload.updateGlobal({
    slug: 'main-navigation',
    locale,
    data: {
      title: 'Fuusio 80',
      logo: files.logoId,
      // On the English pass the rows exist already: reuse their ids so the Finnish labels are kept.
      items: created.map(({ id, page }, index) => ({
        id: navigationRowIds[index],
        label: pick(locale, page.title),
        type: 'page' as const,
        page: id
      })),
      _status: 'published'
    },
    context
  })
  navigationRowIds = navigation.items?.map((item) => item.id ?? undefined) ?? []

  await payload.updateGlobal({
    slug: 'footer',
    locale,
    data: {
      content: richText(paragraph('Fyysikkokilta ry, PL 69, 02151 Espoo')),
      socials: ['https://www.instagram.com/fyysikkokilta', 'https://t.me/fyysikkokilta']
    },
    context
  })

  await payload.updateGlobal({
    slug: 'partner-section',
    locale,
    data: {
      title: fi ? 'Yhteistyökumppanit' : 'Partners',
      // Placeholder partners: example.com addresses do not exist
      mainPartners: [
        { name: 'Pääkumppani Oy', link: 'https://example.com', logo: files.images.logoMain }
      ],
      partners: [
        { name: 'Kumppani A', link: 'https://example.com', logo: files.images.logoOtherA },
        { name: 'Kumppani B', link: 'https://example.com', logo: files.images.logoOtherB }
      ]
    },
    context
  })
}

// The background is one texture that is mirrored at its middle, so it tiles downwards. Sideways
// every second copy is mirrored (the default), which hides the seam between copies.
await payload.updateGlobal({
  slug: 'site-design',
  data: { backgroundImage: files.backgroundId },
  context
})

payload.logger.info('Seed done.')
process.exit(0)
