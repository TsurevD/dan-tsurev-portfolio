import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import appCss from '../styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Dan Tsurev — Entrepreneur, Product Builder & AI Studio' },
      {
        name: 'description',
        content:
          'Digital headquarters of Dan Tsurev, an emerging entrepreneur based in Israel building products at the intersection of business, data, marketing, AI, and technology.',
      },
      { name: 'theme-color', content: '#09090D' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Dan Tsurev' },
      {
        property: 'og:title',
        content: "Dan Tsurev — I Don't Just Follow Ideas. I Build Them.",
      },
      {
        property: 'og:description',
        content:
          'Entrepreneurship × Business × Data × Marketing × AI × Technology. Explore GrooveTags, Light of Israel, Yofi3D, and Dan’s AI Creative Lab.',
      },
      { property: 'og:image', content: '/images/og-cover.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        name: 'twitter:title',
        content: 'Dan Tsurev — Entrepreneur & AI Portfolio',
      },
      {
        name: 'twitter:description',
        content:
          'Digital headquarters of Dan Tsurev. Building digital and physical products from Israel.',
      },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Heebo:wght@400;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap',
      },
    ],
  }),
  component: RootDocument,
})

function RootDocument() {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#09090D] text-[#F5F7FF] antialiased">
        <Outlet />
        <Scripts />
      </body>
    </html>
  )
}
