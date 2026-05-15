"use client"

import { useState } from "react"

export default function GeneratorForm() {
  const [product, setProduct] = useState("")
  const [audience, setAudience] = useState("")
  const [platform, setPlatform] = useState("")
  const [style, setStyle] = useState("")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleGenerate() {
    try {
      setLoading(true)

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product,
          audience,
          platform,
          style,
        }),
      })

      const data = await response.json()

      setResult(data.result)
    } catch (error) {
      console.error(error)
      alert("Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 text-left">
      <div>
        <label className="block mb-2 text-sm text-gray-400">
          Product
        </label>

        <input
          value={product}
          onChange={(e) => setProduct(e.target.value)}
          placeholder="Nike Shoes"
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500 transition"
        />
      </div>

      <div>
        <label className="block mb-2 text-sm text-gray-400">
          Audience
        </label>

        <input
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          placeholder="Young athletes"
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500 transition"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-2 text-sm text-gray-400">
            Platform
          </label>

          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500 transition"
          >
            <option value="">Select platform</option>
            <option value="TikTok">TikTok</option>
            <option value="Instagram">Instagram</option>
            <option value="Facebook">Facebook</option>
            <option value="YouTube">YouTube</option>
          </select>
        </div>

        <div>
          <label className="block mb-2 text-sm text-gray-400">
            Style
          </label>

          <select
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500 transition"
          >
            <option value="">Select style</option>
            <option value="Emotional">Emotional</option>
            <option value="Luxury">Luxury</option>
            <option value="Funny">Funny</option>
            <option value="Minimal">Minimal</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-gradient-to-r from-purple-500 to-blue-500 py-4 rounded-2xl font-bold text-lg hover:scale-[1.02] transition disabled:opacity-50"
      >
        {loading ? "Generating..." : "Generate AI Ad"}
      </button>

      {result && (
        <div className="bg-black/40 border border-white/10 rounded-3xl p-6 whitespace-pre-wrap leading-relaxed">
          {result}
        </div>
      )}
    </div>
  )
}