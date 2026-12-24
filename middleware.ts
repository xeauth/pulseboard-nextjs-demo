import { createXeAuthMiddleware } from "@xeauth/nextjs/middleware";

export default createXeAuthMiddleware({
  clientId: process.env.NEXT_PUBLIC_XEAUTH_CLIENT_ID!,
  publicRoutes: ["/", "/login", "/api/auth/*"],
  loginUrl: "/login",
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
