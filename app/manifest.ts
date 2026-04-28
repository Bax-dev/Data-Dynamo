import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Data Dynamo',
    short_name: 'Data Dynamo',
    description:
      'AWS-certified partner delivering cloud, data analytics, AI/ML, and security solutions.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0b0a13',
    theme_color: '#7c3aed',
    icons: [
      { src: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    ],
  }
}
