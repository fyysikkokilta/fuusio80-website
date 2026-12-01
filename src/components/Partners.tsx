import Image from 'next/image'

import { Link } from '@/i18n/navigation'
import { LOGO_BOX } from '@/lib/partnerLogo'
import type { Media, PartnerSection } from '@/payload-types'

interface PartnersProps {
  partnerData: PartnerSection
}

type PartnerList = NonNullable<PartnerSection['partners']>

const PartnerLogo = ({
  partner: { name, link, logo },
  main
}: {
  partner: PartnerList[number]
  main?: boolean
}) => {
  const box = LOGO_BOX[main ? 'main' : 'other']

  return (
    <Link
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative"
      // The box of the logo, capped to the width of its cell on narrow screens
      style={{ width: box.width, height: box.height, maxWidth: '100%' }}
    >
      <Image
        src={(logo as Media).url || ''}
        alt={(logo as Media).alt || name}
        fill
        unoptimized
        sizes={`${box.width}px`}
        className="object-contain transition-transform duration-200 hover:scale-110"
      />
    </Link>
  )
}

export const Partners = ({ partnerData }: PartnersProps) => {
  const mainPartners = partnerData.mainPartners ?? []
  const partners = partnerData.partners ?? []

  return (
    <section className="border-fuusio-gold/50 bg-fuusio-darkblue text-fuusio-beige w-full border-t pt-10 pb-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display mb-10 text-center text-2xl wrap-anywhere hyphens-auto sm:text-3xl">
          {partnerData.title}
        </h2>
        {mainPartners.length > 0 && (
          <div
            className={`flex flex-wrap items-center justify-center gap-x-10 gap-y-10 ${partners.length > 0 ? 'mb-12' : ''}`}
          >
            {mainPartners.map((partner) => (
              <PartnerLogo key={partner.id} partner={partner} main />
            ))}
          </div>
        )}
        {partners.length > 0 && (
          // A wrapping flex row instead of a grid, so that an unfilled last row is centered. Each cell is
          // as wide as a column of the former 2/3/4 column grid (gap 1.5rem), so full rows look the same.
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-10">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="flex w-[calc((100%-1.5rem)/2)] justify-center sm:w-[calc((100%-3rem)/3)] md:w-[calc((100%-4.5rem)/4)]"
              >
                <PartnerLogo partner={partner} />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
