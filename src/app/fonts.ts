import { Fraunces, Glass_Antiqua } from 'next/font/google'

// Headings and big text elements: Glass Antiqua. It only comes in one weight (400).
export const displayFont = Glass_Antiqua({
  display: 'swap',
  subsets: ['latin-ext', 'latin'],
  weight: '400',
  preload: true,
  variable: '--font-display'
})

// Body: Fraunces, shown at ExtraLight 200 (set on <html>). The variable font is loaded so that
// bold text gets a real bold instead of a faked one.
export const bodyFont = Fraunces({
  display: 'swap',
  subsets: ['latin-ext', 'latin'],
  style: ['normal', 'italic'],
  preload: true,
  variable: '--font-body'
})
