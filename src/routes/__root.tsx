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
      { title: 'Dan Tsurev — Aspiring Entrepreneur & Marketing Analyst' },
      {
        name: 'description',
        content:
          'Dan Tsurev — aspiring entrepreneur and marketing analyst in Tel Aviv. Projects: Light of Israel, Yofi3D, GrooveTags, Safari.online.',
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
          'Projects at the intersection of data, marketing, and code: GrooveTags, Light of Israel, Yofi3D, and AI Creative Lab.',
      },
      { property: 'og:image', content: '/images/og-cover.jpg' },
      { name: 'twitter:card', content: 'summary_large_image' },
      {
        name: 'twitter:title',
        content: 'Dan Tsurev — Product Builder & Projects',
      },
      {
        name: 'twitter:description',
        content:
          'Aspiring entrepreneur and marketing analyst in Israel. Light of Israel, Yofi3D, GrooveTags, Safari.online.',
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
        href: 'https://fonts.googleapis.com/css2?family=Heebo:wght@400;600;700&family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Onest:wght@500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap',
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
