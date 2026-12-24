import { XeAuth } from "@xeauth/nextjs";

const xeauth = new XeAuth({
  clientId: process.env.NEXT_PUBLIC_XEAUTH_CLIENT_ID!,
  clientSecret: process.env.XEAUTH_CLIENT_SECRET!,
});

export const { GET, POST } = xeauth.nextHandler({
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  afterLoginRedirect: "/dashboard",
  afterLogoutRedirect: "/",
  fetchUserOnMe: true,
});
