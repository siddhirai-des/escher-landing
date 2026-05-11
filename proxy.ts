import { withPasswordProtect } from '@tommyvez/passfort/next'
import { NextRequest, NextResponse } from 'next/server'

const passfort = withPasswordProtect({
  protectAll: true,
  loginPath: '/login',
})

export default async function proxy(request: NextRequest) {
  const response = await passfort(request)

  const location = response.headers.get('location')
  if (location && location.startsWith('/')) {
    const newHeaders = new Headers(response.headers)
    newHeaders.set('location', new URL(location, request.url).toString())
    return new NextResponse(response.body, {
      status: response.status,
      headers: newHeaders,
    })
  }

  return response
}

export const config = {
  matcher: ['/((?!api|_next|favicon.ico).*)'],
}
