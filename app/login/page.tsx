"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function LoginPage() {
    const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const router = useRouter();
const [loading, setLoading] = useState(false);
function handleLogin() {

  if (!email || !password) {
    alert("Please enter your email and password.");
    return;
  }

  setLoading(true);

  setTimeout(() => {

    setLoading(false);

    alert("Login Successful!");

    router.push("/workspace");

  }, 2000);

}
  return (
    
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900">
     <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/30 blur-3xl animate-pulse"></div>
     <div className="absolute top-1/3 -right-24 h-80 w-80 rounded-full bg-purple-500/30 blur-3xl animate-pulse"></div>
<div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl animate-pulse"></div>
    <div className="relative z-10 flex min-h-screen items-center justify-center">
<div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl shadow-2xl">
<div className="mb-8 text-center"></div>
<div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-600 text-3xl shadow-xl">
    🚀
</div>

<h1 className="text-3xl font-bold text-white">
    VoiceToApp
</h1>

<p className="mt-2 text-gray-300">
    Welcome back! Sign in to continue.
</p>
<div className="mt-8">

  <label className="mb-2 block text-sm text-gray-300">
    Email Address
  </label>

  <input
    type="email"
    value={email}
    onChange={(e)=>setEmail(e.target.value)}
    placeholder="example@gmail.com"
    className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder-gray-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40"
  />

</div>
<div className="mt-6">

  <label className="mb-2 block text-sm text-gray-300">
    Password
  </label>

  <div className="relative">

    <input
      type={showPassword ? "text" : "password"}
      value={password}
      onChange={(e)=>setPassword(e.target.value)}
      placeholder="Enter your password"
      className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 pr-12 text-white placeholder-gray-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/40"
    />

    <button
      type="button"
      onClick={()=>setShowPassword(!showPassword)}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
    >
      {showPassword ? "🙈" : "👁️"}
    </button>

  </div>

</div>
<div className="mt-6 flex items-center justify-between">

  <label className="flex items-center gap-2 text-sm text-gray-300">

    <input type="checkbox"/>

    Remember Me

  </label>

 <button
type="button"
onClick={() => router.push("/forgot-password")}
className="text-sm text-cyan-400 hover:text-cyan-300"
>
Forgot Password?
</button>
</div>
<button
type="button"
onClick={handleLogin}
disabled={loading}
className="mt-8 w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-bold text-white transition hover:scale-[1.02] hover:shadow-xl disabled:opacity-50"
>
{loading ? "Signing In..." : "Sign In →"}
</button>
<p className="mt-6 text-center text-sm text-gray-300">

Don't have an account?
<button
type="button"
onClick={() => router.push("/register")}
className="ml-2 font-semibold text-cyan-400 hover:text-cyan-300"
>
Register
</button>

</p>

</div>
</div>
    </main>
  );
}