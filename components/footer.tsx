export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <h2>
            ✦ Voice<span>To</span>App
          </h2>

          <p>
            Transform your ideas into beautiful web applications using
            Artificial Intelligence and your voice.
          </p>

        </div>

        <div className="footer-links">

          <div>

            <h4>Product</h4>

            <a href="#workspace">Workspace</a>

            <a href="#examples">Examples</a>

            <a href="/settings">Settings</a>

          </div>

          <div>

            <h4>Resources</h4>

            <a href="#">Documentation</a>

            <a href="#">API</a>

            <a href="#">Support</a>

          </div>

          <div>

            <h4>Company</h4>

            <a href="#">About</a>

            <a href="#">Privacy</a>

            <a href="#">Terms</a>

          </div>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 VoiceToApp • Built with Next.js & Gemini AI

      </div>

    </footer>
  );
}