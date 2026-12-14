import type { MetadataRoute } from 'next'
import { projects } from '../data'
import { absoluteUrl, siteUrl } from '../site'

export const dynamic = 'force-static'
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...projects.map((project) => ({ url: absoluteUrl('projects/' + project.slug + '/') })),
  ]
}
