import type { ImageKey, SeedFiles } from './files'
import { block, type Locale, pick, type Texts } from './lexical'

// Placeholder events without an Ilmomasiina signup, so the list, tab and calendar layouts have
// something to show. One is in the past on purpose, to fill the "past events" list.
interface SeedEvent {
  /** Key of a seeded image, see files.ts */
  image?: ImageKey
  title: Texts
  description: Texts
  location: Texts
  price: Texts
  startDate: string
  endDate?: string
}
export const yearEvents: SeedEvent[] = [
  {
    title: ['Juhlavuoden avajaiset', 'Jubilee year kick-off'],
    description: [
      'Juhlavuosi käynnistyy kakulla ja kuohuvalla kiltahuoneella.',
      'The jubilee year starts with cake and sparkling wine in the guild room.'
    ],
    location: ['Kiltahuone, Otakaari 1', 'Guild room, Otakaari 1'],
    price: ['Ilmainen', 'Free'],
    startDate: '2026-10-15T15:00:00.000Z',
    endDate: '2026-10-15T18:00:00.000Z'
  },
  {
    title: ['Historiailta', 'History evening'],
    description: [
      'Vanhat kiltalaiset kertovat tarinoita kahdeksalta vuosikymmeneltä.\nTarjolla pientä purtavaa.',
      'Alumni tell stories from eight decades.\nSnacks are served.'
    ],
    location: ['Kandidaattikeskus, sali A', 'Undergraduate Centre, hall A'],
    price: ['5 €', '€5'],
    startDate: '2027-01-21T16:00:00.000Z',
    endDate: '2027-01-21T19:00:00.000Z'
  },
  {
    title: ['Juhlavuoden sitsit', 'Jubilee sitsit'],
    description: [
      'Akateeminen pöytäjuhla juhlavuoden hengessä.',
      'An academic table party in the spirit of the jubilee year.'
    ],
    location: ['Smökki', 'Smökki'],
    price: ['18 €', '€18'],
    startDate: '2027-02-12T16:00:00.000Z'
  }
]
export const weekEvents: SeedEvent[] = [
  {
    title: ['Avajaisbrunssi', 'Opening brunch'],
    description: ['Fuusioviikko alkaa yhteisellä brunssilla.', 'Fuusio week starts with a brunch.'],
    location: ['Kiltahuone', 'Guild room'],
    price: ['Ilmainen', 'Free'],
    startDate: '2027-03-08T09:00:00.000Z',
    endDate: '2027-03-08T11:00:00.000Z'
  },
  {
    title: ['Fysiikkavisa', 'Physics quiz'],
    image: 'eventQuiz',
    description: [
      'Kolmen hengen joukkueet, kahdeksan kierrosta, yksi voittaja.',
      'Teams of three, eight rounds, one winner.'
    ],
    location: ['Ravintola Fat Lizard', 'Restaurant Fat Lizard'],
    price: ['3 € / joukkue', '€3 per team'],
    startDate: '2027-03-09T16:00:00.000Z'
  },
  {
    title: ['Saunailta', 'Sauna evening'],
    description: ['Löylyä, avanto ja makkaraa.', 'Sauna, ice swimming and sausages.'],
    location: ['Rantasauna, Otaniemi', 'Rantasauna, Otaniemi'],
    price: ['8 €', '€8'],
    startDate: '2027-03-10T16:00:00.000Z',
    endDate: '2027-03-10T21:00:00.000Z'
  },
  {
    title: ['Tanssiharjoitukset', 'Dance practice'],
    description: [
      'Valssi ja poloneesi haltuun ennen pääjuhlaa. Paria ei tarvita.',
      'Learn the waltz and the polonaise before the main party. No partner needed.'
    ],
    location: ['Otahalli', 'Otahalli'],
    price: ['Ilmainen', 'Free'],
    startDate: '2027-03-11T15:00:00.000Z',
    endDate: '2027-03-11T17:00:00.000Z'
  }
]
export const ballEvents: SeedEvent[] = [
  {
    title: ['Cocktailtilaisuus', 'Cocktail event'],
    description: ['Tervehdysten vastaanotto.', 'Reception of greetings.'],
    location: ['Dipoli', 'Dipoli'],
    price: ['Sisältyy illalliskorttiin', 'Included in the dinner ticket'],
    startDate: '2027-03-13T12:00:00.000Z',
    endDate: '2027-03-13T14:00:00.000Z'
  },
  {
    title: ['Pääjuhla', 'Main party'],
    image: 'eventBall',
    description: [
      'Kolmen ruokalajin illallinen, puheita ja tanssia.\nPukukoodi: frakki tai tumma puku, pitkä iltapuku.',
      'A three-course dinner, speeches and dancing.\nDress code: white tie or dark suit, evening gown.'
    ],
    location: ['Dipoli, Kaleva-sali', 'Dipoli, Kaleva hall'],
    price: ['95 € / 115 €', '€95 / €115'],
    startDate: '2027-03-13T15:00:00.000Z',
    endDate: '2027-03-13T22:00:00.000Z'
  },
  {
    title: ['Sillis', 'Herring breakfast'],
    description: ['Seuraavan päivän rento aamiainen.', 'A relaxed breakfast the next day.'],
    location: ['Smökki', 'Smökki'],
    price: ['25 €', '€25'],
    startDate: '2027-03-14T10:00:00.000Z'
  }
]
export const allEvents = [...yearEvents, ...weekEvents, ...ballEvents]

export const eventsBlock = (
  locale: Locale,
  files: SeedFiles,
  events: SeedEvent[],
  layout: 'list' | 'tabs' | 'calendar',
  show = 'all'
) =>
  block({
    blockType: 'events',
    layout,
    show,
    events: events.map(({ title, description, location, price, startDate, endDate, image }) => ({
      title: pick(locale, title),
      description: pick(locale, description),
      location: pick(locale, location),
      price: pick(locale, price),
      image: image ? files.images[image] : undefined,
      noSignup: true,
      startDate,
      endDate
    }))
  })
