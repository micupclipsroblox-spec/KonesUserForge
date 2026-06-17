import Sidebar from "@/components/Sidebar";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold text-cyan-400 mb-6">
          Dashboard
        </h1>

        <div className="grid grid-cols-3 gap-4">

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h2>Usernames Checked</h2>
            <p className="text-3xl font-bold">0</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h2>Available Found</h2>
            <p className="text-3xl font-bold">0</p>
          </div>

          <div className="bg-zinc-900 p-6 rounded-xl">
            <h2>Saved Names</h2>
            <p className="text-3xl font-bold">0</p>
          </div>

        </div>

      </div>
    </div>
  );
}
