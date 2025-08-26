import NextAuth from "next-auth";
import { withAuth } from 'next-auth/middleware';
import { type NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import authConfig from "@/auth.config";

import {
  AFTER_LOGIN_URL,
  apiAuthPrefix,
  authRoutes,
  publicRoutes,
} from "@/routes";



// Initialize the auth middleware
const { auth } = NextAuth(authConfig);

type AuthSession = {
  user?: {
    name?: string
    email?: string
    role?: string
  }
}

declare module 'next-auth' {
  interface Session extends AuthSession {}
}

export async function middleware(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });

  if (!token) {
    return NextResponse.redirect(new URL("/api/auth/signin", req.url));
  }

  return NextResponse.next();
}

export default withAuth({
  pages: {
    signIn: '/auth/login',
  },
});

export const config = {
  matcher: ['/protected/:path*'],
};



// Now wrap your middleware with the correct signature

