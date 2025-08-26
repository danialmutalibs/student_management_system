// types/next-auth.d.ts
import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      role?: string;
      status?: string;
      [key: string]: any;
    };
  }
}

declare module "next/server" {
  interface NextRequest {
    auth?: {
      user?: {
        role?: string;
        status?: string;
        [key: string]: any;
      };
      [key: string]: any;
    };
  }
}
