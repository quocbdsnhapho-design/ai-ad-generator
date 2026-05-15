export default function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-900 border-r border-zinc-800 p-6">
      <h2 className="text-2xl font-bold mb-10">
        AI Ads
      </h2>

      <nav className="space-y-4">
        <button className="block w-full text-left px-4 py-3 rounded-xl bg-white text-black font-medium">
          Dashboard
        </button>

        <button className="block w-full text-left px-4 py-3 rounded-xl hover:bg-zinc-800 transition">
          Generator
        </button>

        <button className="block w-full text-left px-4 py-3 rounded-xl hover:bg-zinc-800 transition">
          Library
        </button>

        <button className="block w-full text-left px-4 py-3 rounded-xl hover:bg-zinc-800 transition">
          Analytics
        </button>
      </nav>
    </aside>
  )
}