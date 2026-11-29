import { ExternalLink, FileText, Folder } from 'lucide-react'

import { Link } from '@/i18n/navigation'
import type { Document, Page } from '@/payload-types'
import { pageHref } from '@/utils/homePath'

type LinkType = 'file' | 'page'

interface BlockLinkProps {
  document: Document | Page
  type?: LinkType
  className?: string
}

const getIcon = (type: LinkType) => {
  switch (type) {
    case 'file':
      return <FileText size={24} />
    case 'page':
      return <Folder size={24} />
  }
}

const getLabel = (type: LinkType) => {
  switch (type) {
    case 'file':
      return 'PDF Document'
    case 'page':
      return 'Page'
  }
}

const getUrl = (document: Document | Page, type: LinkType): string => {
  if (type === 'file' && 'url' in document) {
    return document.url || ''
  }
  if (type === 'page' && 'path' in document) {
    return pageHref(document.path)
  }
  return '#'
}

export const BlockLink = ({ document, type = 'file', className = '' }: BlockLinkProps) => {
  const url = getUrl(document, type)

  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`border-fuusio-gold/50 bg-fuusio-darkblue/70 hover:border-fuusio-lightblue flex h-fit w-fit items-center gap-5 rounded-2xl border p-4 no-underline transition-colors ${className}`}
    >
      {getIcon(type)}
      <div className="flex-1">
        <p className="text-fuusio-beige my-0! font-bold">{document.title}</p>
        <p className="text-fuusio-beige/70 my-0! text-xs font-normal">{getLabel(type)}</p>
      </div>
      <ExternalLink size={24} />
    </Link>
  )
}
