import { supabase } from "@/lib/supabase"
import AuthButton from "@/components/AuthButton"
export default async function DashboardPage() {
  const { data: ads } = await supabase
    .from("ads")
    .select("*")

  const totalAds = ads?.length || 0

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/10 p-6">
        <h1 className="text-3xl font-black mb-10">
          AI SaaS
        </h1>

        <nav className="space-y-3">
          <a
            href="/"
            className="block px-4 py-3 rounded-xl hover:bg-white/10 transition"
          >
            Home
          </a>

          <a
            href="/dashboard"
            className="block px-4 py-3 rounded-xl bg-white/10"
          >
            Dashboard
          </a>

          <a
            href="/history"
            className="block px-4 py-3 rounded-xl hover:bg-white/10 transition"
          >
            History
          </a>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-10">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-5xl font-black mb-2">
              Dashboard
            </h2>

            <p className="text-gray-400">
              Manage your AI marketing content
            </p>
          </div>

          <a
            href="/"
            className="bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 rounded-2xl font-bold"
          >
            Generate New
          </a>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <p className="text-gray-400 mb-2">
              Total Ads
            </p>

            <h3 className="text-5xl font-black">
              {totalAds}
            </h3>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <p className="text-gray-400 mb-2">
              Platforms
            </p>

            <h3 className="text-5xl font-black">
              4
            </h3>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <p className="text-gray-400 mb-2">
              AI Model
            </p>

            <h3 className="text-3xl font-black">
              Gemini
            </h3>
          </div>
        </div>

        {/* Recent Ads */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
          <h3 className="text-3xl font-bold mb-6">
            Recent Ads
          </h3>

          <div className="space-y-4">
            {ads?.slice(0, 5).map((ad) => (
              <div
                key={ad.product}
                className="border border-white/10 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xl font-bold">
                    {ad.product}
                  </h4>

                  <span className="text-sm text-gray-400">
                    {ad.platform}
                  </span>
                </div>

                <p className="text-gray-300 line-clamp-3">
                  {ad.result}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}