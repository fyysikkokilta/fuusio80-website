import Image from 'next/image'
import { getTranslations } from 'next-intl/server'

import { PlainHeader } from '@/components/Navigation'
import { Link } from '@/i18n/navigation'

export default async function NotFound() {
  const t = await getTranslations()

  return (
    <>
      <PlainHeader />
      <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden">
        {/* Background logo */}
        <Image
          src="/fii_2.svg"
          alt={t('notFound.logoAlt')}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-30 select-none"
          fill
          unoptimized
        />
        <div className="border-fuusio-gold/50 bg-fuusio-darkblue/90 relative flex flex-col items-center rounded-2xl border p-8 text-center shadow-xl">
          <h2 className="font-display text-glow mb-4 animate-bounce text-4xl drop-shadow-lg">
            {t('notFound.title')}
          </h2>
          <p className="text-fuusio-beige mb-6 max-w-xl text-lg md:text-2xl">
            {t('notFound.description')}
          </p>
          <p className="text-fuusio-beige/70 mt-4 text-xl italic">{t('notFound.subtitle')}</p>
          <Link
            href="/"
            className="bg-fuusio-green text-fuusio-beige hover:text-fuusio-beige mt-8 inline-block rounded-full px-6 py-3 font-bold no-underline shadow transition-transform hover:scale-105"
          >
            {t('notFound.goHome')}
          </Link>
        </div>
      </div>
    </>
  )
}
