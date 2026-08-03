"use client";

import Link from "next/link";

type NavbarProps = {
  theme: "light" | "dark";
  live: boolean;
  ready: boolean;
  onThemeToggle: () => void;
  onLogoClick: () => void;
};

export default function Navbar({
  theme,
  live,
  ready,
  onThemeToggle,
  onLogoClick,
}: NavbarProps) {
  return (
    <header className="navbar">

  <div className="logo">
    ✦ Voice<span>To</span>App
  </div>

  <nav className="nav-links">
    <a href="#examples">Examples</a>
    <a href="#workspace">Workspace</a>
    <a href="/settings">Settings</a>
  </nav>

  <div className="nav-right">

    <div className="status">
      <span className="live-dot"></span>
      Gemini Live
    </div>

    <button className="settings-btn">
      ⚙
    </button>

    <button className="theme-btn">
      🌙
    </button>

  </div>

</header>
  );
}