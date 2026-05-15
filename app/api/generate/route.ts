import { GoogleGenAI } from "@google/genai"
import { supabase } from "@/lib/supabase"
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
  data: { user },
} = await supabase.auth.getUser()

  const prompt = `
You are a world-class viral copywriter.

Create a highly engaging and emotional marketing advertisement.

Product: ${body.product}
Audience: ${body.audience}
Platform: ${body.platform}
Style: ${body.style}

Requirements:
- Strong hook in first sentence
- Emotional persuasion
- Platform-native style
- High conversion focused
- Add CTA at the end
- Make it sound modern and viral

Return only the ad copy.
`
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    })
const { data, error } = await supabase
  .from("ads")
  .insert({
    product: body.product,
    audience: body.audience,
    platform: body.platform,
    style: body.style,
    result: response.text,
    user_id: user?.id,
  })

console.log("SUPABASE DATA:", data)
console.log("SUPABASE ERROR:", error)
    return Response.json({
      result: response.text,
    })
  } catch (error) {
    console.error(error)

    return Response.json(
      {
        error: "Failed to generate ad",
      },
      {
        status: 500,
      }
    )
  }
}