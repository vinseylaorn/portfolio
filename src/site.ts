import { basePath } from './data'

const site = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://vinseylaorn.github.io')
if (site.pathname === '/') site.pathname = basePath
if (!site.pathname.endsWith('/')) site.pathname += '/'

export const siteUrl = site.href
export const absoluteUrl = (path = '') => new URL(path, siteUrl).href
