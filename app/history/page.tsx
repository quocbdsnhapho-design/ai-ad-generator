import { supabase } from "@/lib/supabase"

export default async function HistoryPage() {
  const { data: ads } = await supabase
    .from("ads")
    .select("*")


  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-4xl font-bold mb-8">
        AI Ads History
      </h1>

      <div className="space-y-6">
        {ads?.map((ad) => (
          <div
            key={ad.id}
            className="border border-gray-700 rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold mb-2">
              {ad.product}
            </h2>

            <p className="text-gray-400 mb-2">
              Audience: {ad.audience}
            </p>

            <p className="text-gray-400 mb-4">
              Platform: {ad.platform}
            </p>

            <div className="whitespace-pre-wrap">
              {ad.result}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}