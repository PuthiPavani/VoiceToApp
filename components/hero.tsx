"use client";

type HeroProps = {
  onStart: () => void;
  onDemo: () => void;
};

export default function Hero({ onStart, onDemo }: HeroProps) {
  return (
  <section className="hero-wrapper">

    <div className="hero-bg"></div>

    <div className="floating floating1"></div>
    <div className="floating floating2"></div>
    <div className="floating floating3"></div>

    
    
    <div className="hero">
      <div className="hero-left">

        <div className="hero-badge">
          ✨ AI Powered Voice Website Builder
        </div>

        <h1>
          Build Modern Apps
          <br />
          <span>Using Only Your Voice</span>
        </h1>

        <p>
          Describe your idea naturally and let AI generate a beautiful,
          responsive web application in seconds.
        </p>

        <div className="hero-buttons">
          <button className="primary" onClick={onStart}>
            Start Building →
          </button>

          <button className="secondary" onClick={onDemo}>
            Live Demo
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <h3>1000+</h3>
            <span>Apps Generated</span>
          </div>

          <div>
            <h3>AI</h3>
            <span>Powered</span>
          </div>

          <div>
            <h3>100%</h3>
            <span>Responsive</span>
          </div>
        </div>

      </div>

      <div className="hero-right">

        <div className="glass-card">

          <div className="card-header">

            <div className="dots">
              <span />
              <span />
              <span />
            </div>

            <strong>Voice AI Builder</strong>

          </div>

          <div className="voice-section">
            <div className="ai-status">

<div className="pulse"></div>

<span>Gemini AI is understanding your request...</span>

</div>


            <h4>🎤 Listening...</h4>
<div className="ai-prompt">

  <span className="prompt-label">
    🎤 Voice Prompt
  </span>

  <p className="typing">

    Build me a Hospital Dashboard with appointments,
    doctors, reports and analytics...

  </p>

</div>

            <div className="wave">

              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>

            </div>

          </div>

          <div className="progress-section">

            <div className="progress-title">

              <span>Generating Application</span>

              <strong>92%</strong>

            </div>

            <div className="progress-bar">

              <div className="progress-fill"></div>

            </div>

          </div>

          <div className="dashboard-preview">

            <div className="dashboard-top">

              <strong>🏥 Care+</strong>

              <span>Live Preview</span>

            </div>

            <div className="dashboard-cards">

              <div>
                <small>Patients</small>
                <h3>1284</h3>
              </div>

              <div>
                <small>Doctors</small>
                <h3>86</h3>
              </div>

              <div>
                <small>Appointments</small>
                <h3>58</h3>
              </div>

            </div>

            <div className="bars">

              <span style={{ height: "35%" }} />
              <span style={{ height: "50%" }} />
              <span style={{ height: "80%" }} />
              <span style={{ height: "65%" }} />
              <span style={{ height: "95%" }} />

            </div>

          </div>

        </div>

      </div>
          </div>

  </section>
);
}
