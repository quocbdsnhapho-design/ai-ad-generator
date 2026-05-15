import GeneratorForm from "@/components/GeneratorForm"
import AuthButton from "@/components/AuthButton"

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600 rounded-full blur-[120px] opacity-20" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px] opacity-20" />

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">
          AI Ad Generator
        </h1>

        <div className="flex items-center gap-4">
          <a
            href="/history"
            className="text-gray-300 hover:text-white transition"
          >
            History
          </a>

          <a
            href="/dashboard"
            className="text-gray-300 hover:text-white transition"
          >
            Dashboard
          </a>

          <AuthButton />
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-8 pt-24 pb-16 text-center">
        <div className="inline-block px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm mb-6">
          Powered by Gemini AI
        </div>

        <h1 className="text-6xl md:text-7xl font-black leading-tight mb-6">
          Create Viral Ads
          <span className="block bg-gradient-to-r from-purple-400 to-blue-400 text-transparent bg-clip-text">
            In Seconds
          </span>
        </h1>

        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Generate high-converting AI marketing ads for
          TikTok, Instagram, YouTube, Facebook, and more.
        </p>

        <div className="flex items-center justify-center gap-4 mb-16">
          <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition">
            Start Generating
          </button>

          <a
            href="/history"
            className="border border-white/20 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition"
          >
            View History
          </a>
        </div>

        {/* Generator Card */}
        <div className="max-w-4xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">
          <GeneratorForm />
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-6xl mx-auto px-8 pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-4xl mb-4">⚡</div>

            <h3 className="text-2xl font-bold mb-4">
              Instant AI Ads
            </h3>

            <p className="text-gray-400">
              Generate powerful marketing copy in seconds using Gemini AI.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-4xl mb-4">🔥</div>

            <h3 className="text-2xl font-bold mb-4">
              Viral Copywriting
            </h3>

            <p className="text-gray-400">
              Optimized prompts designed for engagement and conversions.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-4xl mb-4">🚀</div>

            <h3 className="text-2xl font-bold mb-4">
              SaaS Ready
            </h3>

            <p className="text-gray-400">
              Built with Next.js, Supabase, and modern AI architecture.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}