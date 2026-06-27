// proxy.ts (Root directory)
import { asgardeoMiddleware } from '@asgardeo/nextjs/middleware';

export const proxy = asgardeoMiddleware();

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api/auth).*)',
  ],
};