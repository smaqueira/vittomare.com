import { MetadataRoute } from 'next'
import { getCatalog } from '@/lib/bluemarket'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://vittomare.com'
  const { products } = await getCatalog()

  const productUrls = products.map(p => ({
    url: `${base}/productos/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  return [
    { url: base, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 1 },
    { url: `${base}/productos`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.9 },
    { url: `${base}/recetas`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7 },
    { url: `${base}/nosotros`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.5 },
    ...productUrls,
  ]
}
