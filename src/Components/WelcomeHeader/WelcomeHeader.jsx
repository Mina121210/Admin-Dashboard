
import "./WelcomeHeader.scss";

function WelcomeHeader() {
  return (
    <section className="welcome-header">
      <div>
        <h1>
          Welcome back, Mina Morcos! <span>👋</span>
        </h1>
        <p>Here’s an overview of your real estate website.</p>
      </div>

      <div className="current-date">
        <div className="calendar-icon">
          <svg viewBox="0 0 24 24">
            <rect
              x="3"
              y="5"
              width="18"
              height="16"
              rx="2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M8 3v4M16 3v4M3 10h18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div>
          <strong>April 27, 2025</strong>
          <span>Monday</span>
        </div>
      </div>
    </section>
  );
}

export default WelcomeHeader;