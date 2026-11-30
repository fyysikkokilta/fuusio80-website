import Image from 'next/image'
import type { CSSProperties } from 'react'

import type { LinkButtonsBlock as LinkButtonsBlockType } from '@/payload-types'

interface LinkButtonsProps {
  block: LinkButtonsBlockType
}

type LinkButton = NonNullable<LinkButtonsBlockType['buttons']>[number]
type Color = NonNullable<LinkButton['color']>

// The text and border color that suit each button color. All are names of fuusio-* color tokens.
// The text is the one of beige and dark blue that is easier to read on the button, except on
// green, where the design rules set beige. The border is orange on the light and green
// buttons, and gold or beige on the others, whichever stands out more.
const COLORS: Record<Color, { text: Color; border: Color }> = {
  green: { text: 'beige', border: 'orange' },
  darkblue: { text: 'beige', border: 'gold' },
  gold: { text: 'darkblue', border: 'orange' },
  beige: { text: 'darkblue', border: 'orange' },
  lightblue: { text: 'darkblue', border: 'beige' },
  orange: { text: 'darkblue', border: 'beige' }
}

const token = (color: Color) => `var(--color-fuusio-${color})`

const HOVER = 'transition-transform hover:scale-105'

// A button is a colored oval by default. With an own graphic the graphic is the button: either
// behind the label, with the button given the proportions of the graphic, or shown alone when the
// text is already drawn into it.
const Button = ({ label, url, color, image, hideLabel }: LinkButton) => {
  const graphic = typeof image === 'object' && image?.url ? image : null
  const link = { href: url, target: '_blank', rel: 'noopener noreferrer' }

  if (!graphic) {
    const background = color ?? 'green'
    const { text, border } = COLORS[background]
    // The colors are passed to the btn utility as CSS variables, see globals.css
    const style = {
      '--btn-bg': token(background),
      '--btn-text': token(text),
      '--btn-border': token(border)
    } as CSSProperties

    return (
      <a {...link} className="btn" style={style}>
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
      style={{
        backgroundImage: `url("${graphic.url}")`,
        // The button has the proportions of the graphic, so stretching it to the button does not
        // squash it. Without this the button is as tall as its label, which flattens the graphic.
        aspectRatio:
          graphic.width && graphic.height ? `${graphic.width} / ${graphic.height}` : undefined
      }}
    >
      {label}
    </a>
  )
}

// Every column is at least 14rem wide, so labels do not wrap into thin columns. The grid puts as
// many columns on a row as fit and stretches them evenly to fill it; on a narrow screen they stack.
// A button is at most 20rem wide and sits centered in its column. Buttons keep their own height
// instead of stretching to the tallest one in the row, which a button with a graphic can be.
export const LinkButtons = ({ block }: LinkButtonsProps) => (
  <div className="not-prose my-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] items-center justify-items-center gap-4 *:w-full *:max-w-80">
    {block.buttons?.map(({ id, ...button }) => (
      <Button key={id} {...button} />
    ))}
  </div>
)
