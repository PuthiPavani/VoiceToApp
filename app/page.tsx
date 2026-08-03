"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 h-[450px] w-[450px] rounded-full bg-cyan-500/20 blur-[120px] animate-pulse"></div>

      <div className="absolute top-1/3 -right-32 h-[380px] w-[380px] rounded-full bg-purple-500/20 blur-[120px] animate-pulse"></div>

      <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-blue-500/20 blur-[100px] animate-pulse"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-10 py-6">

        <h1 className="text-3xl font-bold">
          Voice<span className="text-cyan-400">To</span>App
        </h1>

        <div className="flex gap-4">

          <Link
            href="/login"
            className="rounded-lg border border-cyan-500 px-5 py-2 hover:bg-cyan-500 hover:text-white transition"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-cyan-500 px-5 py-2 hover:bg-cyan-600 transition"
          >
            Register
          </Link>

        </div>

      </nav>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 py-20 text-center">

        <div className="rounded-full border border-cyan-500/40 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-300">
          ✨ AI Powered Website Builder
        </div>

        <h1 className="mt-8 max-w-4xl text-6xl font-extrabold leading-tight">

          Build Amazing Web Apps

          <br />

          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Using Only Your Voice
          </span>

        </h1>

        <p className="mt-8 max-w-3xl text-xl leading-8 text-gray-300">
          Transform your ideas into modern, responsive web applications simply by speaking.
          VoiceToApp generates beautiful interfaces powered by AI in just a few seconds.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-6">

          <Link
            href="/register"
            className="rounded-xl bg-cyan-500 px-8 py-4 text-lg font-bold shadow-xl transition hover:scale-105 hover:bg-cyan-600"
          >
            🚀 Get Started
          </Link>

          <Link
            href="/login"
            className="rounded-xl border border-white/20 px-8 py-4 text-lg transition hover:bg-white/10"
          >
            ▶ Watch Demo
          </Link>

        </div>

      </section>

    </main>
  );
}