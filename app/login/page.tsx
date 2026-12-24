"use client";

import { XeAuthWidget } from "@xeauth/react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-[#080808] flex flex-col items-center justify-center px-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#E8E8E8] text-[#080808] font-bold flex items-center justify-center text-sm">
          P
        </div>
        <span className="font-semibold text-base text-white">Pulseboard</span>
      </div>

      <XeAuthWidget
        title="Sign in to Pulseboard"
        subtitle="Edge middleware redirected you here — sign in to continue."
        onSuccess={(res) => {
          const token =
            (res as { access_token?: string; session?: { access_token?: string } })?.access_token ||
            (res as { session?: { access_token?: string } })?.session?.access_token;
          if (token) {
            document.cookie = `xeauth_at=${token}; path=/; SameSite=Lax`;
          }
          router.push("/dashboard");
        }}
      />
    </main>
  );
}
