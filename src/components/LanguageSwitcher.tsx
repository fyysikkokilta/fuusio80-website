'use client'

import { useLocale, useTranslations } from 'next-intl'

import { usePathname } from '@/i18n/navigation'

type LanguageSwitcherProps = {
  LinkElement: React.ElementType
  onClick?: () => void
  /** The margin around the link. */
  className?: string
}

export function LanguageSwitcher({
  LinkElement,
  onClick,
  className = 'mx-2'
}: LanguageSwitcherProps) {
  const locale = useLocale()
  const t = useTranslations('languageSwitcher')
  const pathname = usePathname()

  // Show only the alternative language
  const alternativeLocale = locale === 'fi' ? 'en' : 'fi'
  const alternativeLabel = alternativeLocale.toUpperCase()

  return (
    <LinkElement
      href={pathname}
      locale={alternativeLocale}
      aria-label={t('switchLanguage')}
      className={`text-fuusio-beige box-border flex items-center justify-center px-2 text-xl leading-6 font-bold tracking-wide uppercase no-underline focus-visible:relative ${className}`}
      onClick={onClick}
    >
      {alternativeLabel}
    </LinkElement>
  )
}
