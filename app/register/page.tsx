"use client";


import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // NEW STATE
  const [password, setPassword] = useState("");

  // Password Strength Logic
  const getPasswordStrength = () => {
    if (!password) {
      return {
        text: "",
        color: "bg-gray-700",
        width: "w-0",
      };
    }

    const hasLower = /[a-z]/.test(password);
    const hasUpper = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    const score = [
      hasLower,
      hasUpper,
      hasNumber,
      hasSpecial,
      password.length >= 8,
    ].filter(Boolean).length;

    if (score <= 2) {
      return {
        text: "🔴 Weak Password",
        color: "bg-red-500",
        width: "w-1/3",
      };
    }

    if (score <= 4) {
      return {
        text: "🟡 Medium Password",
        color: "bg-yellow-400",
        width: "w-2/3",
      };
    }

    return {
      text: "🟢 Strong Password",
      color: "bg-green-500",
      width: "w-full",
    };
  };

  const strength = getPasswordStrength();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090B] flex">
      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* LEFT SIDE */}
      <section className="hidden lg:flex w-1/2 relative items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-black to-cyan-900/20"></div>

        <div className="absolute w-[650px] h-[650px] rounded-full bg-violet-600/30 blur-[140px]"></div>

        <div className="absolute -bottom-32 -left-20 w-[450px] h-[450px] rounded-full bg-cyan-500/20 blur-[120px]"></div>

        <div className="absolute top-20 left-20 w-44 h-44 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400 shadow-[0_0_120px_rgba(139,92,246,.6)] animate-pulse"></div>

        <div className="absolute bottom-16 right-20 w-32 h-32 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 opacity-80 shadow-[0_0_80px_rgba(34,211,238,.5)] animate-bounce"></div>

        <div className="absolute right-20 top-32 w-52 h-52 rounded-[40px] bg-white/10 border border-white/20 backdrop-blur-xl rotate-12 shadow-2xl"></div>

        <div className="absolute bottom-24 right-36 w-72 h-72 rounded-full border-[20px] border-cyan-400/30 rotate-12"></div>

        <div className="relative z-10 max-w-lg px-12">
          <h1 className="text-7xl font-black leading-tight text-white">
            Voice
            <span className="text-violet-400">To</span>
            App
          </h1>

          <p className="mt-8 text-xl leading-9 text-gray-300">
            Transform your ideas into production-ready applications using
            Artificial Intelligence and Voice Commands.
          </p>

          <div className="mt-10 flex gap-4">
            <div className="rounded-full bg-violet-500/20 px-5 py-3 border border-violet-500/30 text-violet-300">
              AI Powered
            </div>

            <div className="rounded-full bg-cyan-500/20 px-5 py-3 border border-cyan-500/30 text-cyan-300">
              No Code
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT SIDE */}
      <section className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-10 shadow-[0_0_60px_rgba(0,0,0,.45)]">
          <h2 className="text-4xl font-bold text-center text-white">
            Create Account
          </h2>

          <p className="mt-3 mb-8 text-center text-gray-400">
            Join thousands building apps with AI.
          </p>

          <input
            type="text"
            placeholder="👤 Full Name"
            className="mb-4 w-full rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-gray-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
          />

          <input
            type="email"
            placeholder="📧 Email Address"
            className="mb-4 w-full rounded-xl border border-white/15 bg-white/5 px-5 py-4 text-white placeholder-gray-400 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="🔒 Password"
              className="w-full rounded-xl border border-white/20 bg-white/5 p-4 pr-14 text-white placeholder-gray-400 outline-none focus:border-violet-500"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
            >
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>

          {/* Password Strength */}
          {password && (
            <div className="mt-3 mb-4">
              <div className="h-2 overflow-hidden rounded-full bg-gray-700">
                <div
                  className={`h-full ${strength.width} ${strength.color} transition-all duration-500`}
                />
              </div>

              <p className="mt-2 text-sm text-gray-300">
                {strength.text}
              </p>
            </div>
          )}

          {/* Confirm Password */}
          <div className="relative mb-6">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="🔒 Confirm Password"
              className="w-full rounded-xl border border-white/20 bg-white/5 p-4 pr-14 text-white placeholder-gray-400 outline-none focus:border-violet-500"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-white"
            >
              {showConfirmPassword ? "🙈" : "👁"}
            </button>
          </div>

          <label className="mb-6 flex items-center gap-3 text-gray-300">
            <input
              type="checkbox"
              className="h-4 w-4 accent-violet-600"
            />
            I agree to the Terms & Conditions
          </label>

          <button
            onClick={() => router.push("/login")}
            className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 font-semibold text-white transition hover:scale-[1.02] hover:shadow-[0_0_35px_rgba(139,92,246,.6)]"
          >
            Create Account
          </button>

          <div className="my-8 flex items-center">
            <div className="h-px flex-1 bg-white/20"></div>
            <span className="px-4 text-gray-500">OR</span>
            <div className="h-px flex-1 bg-white/20"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="rounded-xl border border-white/15 bg-white/5 py-3 text-white transition hover:bg-white/10">
              Google
            </button>

            <button className="rounded-xl border border-white/15 bg-white/5 py-3 text-white transition hover:bg-white/10">
              GitHub
            </button>
          </div>

          <p className="mt-8 text-center text-gray-400">
            Already have an account?

            <a
              href="/login"
              className="ml-2 font-semibold text-violet-400 hover:text-violet-300"
            >
              Login
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}