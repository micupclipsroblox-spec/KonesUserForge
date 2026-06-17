export default function SignupPage() {
  return (
    <main className="min-h-screen bg-black flex items-center justify-center">
      <div className="w-full max-w-md bg-zinc-900 p-8 rounded-xl border border-cyan-500/20">

        <h1 className="text-3xl font-bold text-cyan-400 mb-6">
          Create Account
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded bg-zinc-800 text-white"
        />

        <button
          className="w-full bg-cyan-500 py-3 rounded text-black font-bold"
        >
          Sign Up
        </button>

      </div>
    </main>
  );
}
