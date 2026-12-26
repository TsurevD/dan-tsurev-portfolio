import { createFileRoute } from '@tanstack/react-router'
import {
  jsonError,
  validateDownloadUrl,
} from '@/lib/studio/higgsfield-server'

export const Route = createFileRoute('/api/studio/download')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url)
        const target = url.searchParams.get('url')
        const kind = url.searchParams.get('kind') === 'video' ? 'video' : 'image'

        if (!target || !validateDownloadUrl(target)) {
          return jsonError('Invalid or disallowed media URL.', 400)
        }

        const upstream = await fetch(target)
        if (!upstream.ok || !upstream.body) {
          return jsonError('Failed to fetch media asset.', 502)
        }

        const contentType =
          upstream.headers.get('content-type') ||
          (kind === 'video' ? 'video/mp4' : 'image/png')
        const ext = contentType.includes('mp4')
          ? 'mp4'
          : contentType.includes('webp')
            ? 'webp'
            : contentType.includes('jpeg') || contentType.includes('jpg')
              ? 'jpg'
              : 'png'

        // Stream response body directly to respect Cloudflare Workers 128 MB memory limit
        return new Response(upstream.body, {
          status: 200,
          headers: {
            'Content-Type': contentType,
            'Content-Disposition': `attachment; filename="dan-tsurev-lab-${Date.now()}.${ext}"`,
            'Cache-Control': 'private, max-age=300',
          },
        })
      },
    },
  },
})
