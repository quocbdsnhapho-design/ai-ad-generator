"use client"

import { supabase } from "@/lib/supabase"

export default function AuthButton() {
  async function handleLogin() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
    })
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    location.reload()
  }

  async function checkUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    return user
  }

  return (
    <div>
      <button
        onClick={handleLogin}
        className="bg-white text-black px-5 py-2 rounded-xl font-bold"
      >
        Login with Google
      </button>
    </div>
  )
}