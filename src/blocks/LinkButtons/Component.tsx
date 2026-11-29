import Image from 'next/image'

import type { LinkButtonsBlock as LinkButtonsBlockType } from '@/payload-types'

interface LinkButtonsProps {
  block: LinkButtonsBlockType
}

type LinkButton = NonNullable<LinkButtonsBlockType['buttons']>[number]

const HOVER = 'transition-transform hover:scale-105'

// A button is the green oval by default. With an own graphic the graphic is the button: either
// stretched behind the label, or shown alone when the text is already drawn into it.
const Button = ({ label, url, image, hideLabel }: LinkButton) => {
  const graphic = typeof image === 'object' && image?.url ? image : null
  const link = { href: url, target: '_blank', rel: 'noopener noreferrer' }

  if (!graphic) {
    return (
      <a {...link} className="btn">
        {label}
      </a>
    )
  }
  if (hideLabel) {
    return (
      <a {...link} className={`flex items-center justify-center ${HOVER}`}>
        <Image
          src={graphic.url ?? ''}
          alt={label}
          width={graphic.width ?? 0}
          height={graphic.height ?? 0}
          unoptimized
          className="h-auto max-w-full"
        />
      </a>
    )
  }
  return (
    <a
      {...link}
      className={`text-fuusio-beige hover:text-fuusio-beige flex items-center justify-center bg-size-[100%_100%] bg-no-repeat px-12 py-2 text-center font-bold no-underline ${HOVER}`}
      style={{ backgroundImage: `url("${graphic.url}")` }}
    >
      {label}
    </a>
  )
}

// Every column is at least 14rem wide, so labels do not wrap into thin columns. The grid puts as
// many columns on a row as fit and stretches them evenly to fill it; on a narrow screen they stack.
// A button is at most 20rem wide and sits centered in its column.
export const LinkButtons = ({ block }: LinkButtonsProps) => (
  <div className="not-prose my-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] justify-items-center gap-4 *:w-full *:max-w-80">
    {block.buttons?.map(({ id, ...button }) => (
      <Button key={id} {...button} />
    ))}
  </div>
)
