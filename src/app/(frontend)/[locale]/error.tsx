'use client'

import Image from 'next/image'
import { useTranslations } from 'next-intl'
import { useEffect } from 'react'

import { PlainHeader } from '@/components/Navigation'
import { Link } from '@/i18n/navigation'

export default function Error({
  error,
  reset
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const t = useTranslations('globalError')

  useEffect(() => {
    // Log error message for debugging (avoid logging sensitive data)
    console.error('Error occurred:', error.message)
  }, [error])

  return (
    <>
      <PlainHeader />
      <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden">
        {/* Background logo */}
        <Image
          src="/fii_2.svg"
          alt={t('logoAlt')}
          className="pointer-events-none absolute inset-0 h-full w-full object-contain opacity-30 select-none"
          fill
          unoptimized
        />
        <div
          className="border-fuusio-gold/50 bg-fuusio-darkblue/90 relative flex flex-col items-center rounded-2xl border p-8 text-center shadow-xl"
          role="alert"
          aria-live="assertive"
        >
          <h2 className="font-display text-glow mb-4 text-4xl drop-shadow-lg">{t('title')}</h2>
          <p className="text-fuusio-beige mb-4 max-w-xl text-lg">{t('description')}</p>
          <p className="text-fuusio-beige mb-6 max-w-xl text-base">{t('contactInfo')}</p>
          <div className="flex gap-4">
            <button
              onClick={() => reset()}
              className="bg-fuusio-green text-fuusio-beige hover:text-fuusio-beige mt-4 inline-block rounded-full px-6 py-3 font-bold no-underline shadow transition-transform hover:scale-105"
            >
              {t('tryAgain')}
            </button>
            <Link
              href="/"
              className="bg-fuusio-green text-fuusio-beige hover:text-fuusio-beige mt-4 inline-block rounded-full px-6 py-3 font-bold no-underline shadow transition-transform hover:scale-105"
            >
              {t('goHome')}
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
