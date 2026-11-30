'use client'

import { useEffect, useRef } from 'react'

interface SideGraphicProps {
  url: string
  /** Size of the image in pixels. Only its proportions are used: it is drawn at SIDE_WIDTH. */
  width: number
  height: number
}

// How fast the graphic scrolls compared to the page. 0.5 is half the speed.
const SCROLL_SPEED = 0.5

// The width of the center column (max-w-3xl). The graphic shrinks as the free space beside it does.
const COLUMN_WIDTH = '48rem'
// The earlier graphic was 1089px wide and 525px of that was empty, and it was scaled so that the
// whole image, empty part included, filled the free space. So the artwork only filled this share
// of the space. The sizes below were set for that, so they are kept for the artwork alone.
const ARTWORK_SHARE = (1089 - 525) / 1089
// The widest the graphic gets (116px): what the artwork showed of the earlier strip at its widest
// setting, 14rem.
const MAX_WIDTH = `calc(14rem * ${ARTWORK_SHARE})`
// The narrowest the graphic gets: on screens with less free space than this, such as phones, it
// keeps this width and its inner part lies under the page content. This is what the earlier
// clamp(6rem, 24vw, 14rem) strip showed of its artwork.
const MIN_WIDTH = `calc(clamp(6rem, 24vw, 14rem) * ${ARTWORK_SHARE})`
// The width the artwork had beside the center column: its share of the free space.
const FREE_WIDTH = `calc((100% - ${COLUMN_WIDTH}) / 2 * ${ARTWORK_SHARE})`
// Each side is as wide as the free space beside the center column allows, but never wider than
// MAX_WIDTH and never narrower than MIN_WIDTH. The image is scaled to that width, keeping its
// proportions, so it must not have empty space around the artwork.
const SIDE_WIDTH = `min(${MAX_WIDTH}, max(${MIN_WIDTH}, ${FREE_WIDTH}))`

// A graphic tiled downwards along the very left edge of the page, and mirrored on the right edge.
// It sits above the page background and below the center column. While scrolling it moves at half
// the speed of the page, so it slides against the content and the background.
export const SideGraphic = ({ url, width, height }: SideGraphicProps) => {
  const sideRefs = useRef<(HTMLDivElement | null)[]>([])
  const trackRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let frame = 0
    const update = () => {
      frame = 0
      sideRefs.current.forEach((side, index) => {
        const track = trackRefs.current[index]
        if (!side || !track || side.clientWidth === 0) return
        // The image is scaled to the width of the side, so the height of one tile changes with it
        const tileHeight = (side.clientWidth * height) / width
        // The track starts one tile above the page area, so the shifted track always covers it
        track.style.top = `${-tileHeight}px`
        // The graphic is shifted down by a part of the scroll distance, so on screen it moves up slower
        // than the page. The shift wraps around after one tile, which looks the same since it tiles.
        const offset = reduceMotion ? 0 : (window.scrollY * SCROLL_SPEED) % tileHeight
        track.style.transform = `translate3d(0, ${offset}px, 0)`
      })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    // The sides change size with the window
    const resizeObserver = new ResizeObserver(schedule)
    for (const side of sideRefs.current) if (side) resizeObserver.observe(side)
    if (!reduceMotion) window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', schedule)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [width, height])

  const side = (position: 'left-0' | 'right-0', mirrored: boolean, index: number) => (
    <div
      ref={(element) => {
        sideRefs.current[index] = element
      }}
      className={`absolute inset-y-0 ${position} overflow-hidden`}
      style={{ width: SIDE_WIDTH, transform: mirrored ? 'scaleX(-1)' : undefined }}
    >
      <div
        ref={(element) => {
          trackRefs.current[index] = element
        }}
        className="absolute inset-x-0 bottom-0 bg-repeat-y will-change-transform"
        style={{
          // Corrected in the effect once the real width of the side is known
          top: -height,
          backgroundImage: `url("${url}")`,
          // The whole image fits the width of the side, the height follows
          backgroundSize: '100% auto'
        }}
      />
    </div>
  )

  return (
    // Faint on screens where much of it lies under the page content, so the content stays easy to
    // read. From 988px on (the center column plus 110px free on each side) most of it is beside the
    // content, and it is shown in full.
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-35 min-[988px]:opacity-100"
      aria-hidden="true"
    >
      {side('left-0', false, 0)}
      {side('right-0', true, 1)}
    </div>
  )
}
