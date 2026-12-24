import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="border-b border-white/10 px-8 h-16 flex items-center justify-between bg-[#0C0C0C]">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-md bg-[#E8E8E8] text-[#080808] font-bold flex items-center justify-center text-sm">
            P
          </div>
          <span className="font-semibold text-[15px] tracking-tight text-white">
            Pulseboard
          </span>
        </div>
        <nav className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="text-sm text-[#A3A3A3] hover:text-white transition"
          >
            Dashboard
          </Link>
          <Link
            href="/login"
            className="px-4 py-2 rounded-lg bg-[#E8E8E8] text-[#141414] text-sm font-medium hover:bg-white transition"
          >
            Sign In
          </Link>
        </nav>
      </header>

      <section className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-2xl mx-auto">
        <span className="px-3 py-1 rounded-full bg-[#141414] border border-white/10 text-xs text-[#A3A3A3] mb-6">
          Next.js App Router · XeAuth Tutorial
        </span>
        <h1 className="text-5xl font-semibold tracking-tight text-white leading-[1.1] mb-5">
          Real-time revenue &amp; billing workspace.
        </h1>
        <p className="text-lg text-[#8E8E8E] mb-9 leading-relaxed">
          Internal analytics dashboard for tracking customer subscriptions,
          payouts, and API usage across your product.
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-lg bg-[#E8E8E8] text-[#141414] font-medium text-sm hover:bg-white transition"
          >
            Open Dashboard
          </Link>
          <Link
            href="/login"
            className="px-6 py-3 rounded-lg bg-[#141414] border border-white/15 text-[#E0E0E0] font-medium text-sm hover:border-white/30 transition"
          >
            Sign In
          </Link>
        </div>
      </section>
    </main>
  );
}
