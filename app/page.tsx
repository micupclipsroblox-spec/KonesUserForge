import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center">

      <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
        KonesUserForge
      </h1>

      <p className="text-zinc-400 mb-10">
        Find Roblox usernames instantly.
      </p>

      <div className="flex gap-4">

        <Link
          href="/signup"
          className="px-6 py-3 rounded-lg bg-cyan-500"
        >
          Get Started
        </Link>

        <Link
          href="/login"
          className="px-6 py-3 rounded-lg border border-cyan-500"
        >
          Login
        </Link>

      </div>

    </main>
  );
}
