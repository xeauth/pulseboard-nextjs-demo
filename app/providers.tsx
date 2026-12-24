"use client";

import { XeAuthProvider } from "@xeauth/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <XeAuthProvider
      clientId={process.env.NEXT_PUBLIC_XEAUTH_CLIENT_ID!}
      redirectUri={`${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/api/auth/callback`}
    >
      {children}
    </XeAuthProvider>
  );
}
