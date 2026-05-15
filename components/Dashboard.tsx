import GeneratorForm from "./GeneratorForm"
export default function Dashboard() {
  return (
    <div className="flex-1 p-10">
      <h1 className="text-4xl font-bold mb-4">
        AI Ad Dashboard
      </h1>

      <p className="text-zinc-400 mb-10">
        Generate viral marketing ads with AI
      </p>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h2 className="text-xl font-semibold mb-2">
            Ads Generated
          </h2>

          <p className="text-4xl font-bold">
            124
          </p>
        </div>
<div className="mt-10">
  <GeneratorForm />
</div>
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h2 className="text-xl font-semibold mb-2">
            Viral Score
          </h2>

          <p className="text-4xl font-bold">
            92%
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h2 className="text-xl font-semibold mb-2">
            Active Campaigns
          </h2>

          <p className="text-4xl font-bold">
            8
          </p>
        </div>
      </div>
    </div>
  )
}