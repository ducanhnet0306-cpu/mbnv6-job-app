import { NextResponse } from 'next/server'
 
export function middleware(request) {
  //console.log('middleware root')
  // Clone the request headers and set a new header `x-hello-from-middleware1`
  const requestHeaders = new Headers(request.headers)
 
  // You can also set request headers in NextResponse.rewrite
  
  const response = NextResponse.next({
    request: {
      // New request headers
      headers: requestHeaders,
    },
  })
 
  // Set a new response header `x-hello-from-middleware2`
  response.headers.set('Cache-Control', 'public, max-age=20')
  response.headers.set('x-middleware-root', 'true')
  return response
}