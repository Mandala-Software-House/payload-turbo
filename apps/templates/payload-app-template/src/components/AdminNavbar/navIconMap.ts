import { Image, type LucideProps, User } from 'lucide-react'
import { type CollectionSlug } from 'payload'
import { type ExoticComponent } from 'react'

export const navIconMap: Partial<Record<CollectionSlug, ExoticComponent<LucideProps>>> = {
  users: User,
  media: Image,
}

export const getNavIcon = (slug: string) =>
  Object.hasOwn(navIconMap, slug) ? navIconMap[slug] : undefined
