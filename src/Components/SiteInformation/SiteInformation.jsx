
import "./SiteInformation.scss";

function InfoIcon(props) {
  const type = props.type;

  const icons = {
    domain: "◎",
    hosting: "▣",
    update: "◷",
    pages: "▤",
    database: "▤",
  };

  return (
    <span className={"info-icon " + type}>
      {icons[type]}
    </span>
  );
}

function SiteInformation() {
  return (
    <section className="site-information">
      <div className="site-information-header">
        <div className="site-information-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="M12 8v4M12 16h.01"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h3>Site Information</h3>
      </div>

      <div className="site-info-list">
        <div className="site-info-row">
          <InfoIcon type="domain" />
          <div>
            <span>Domain</span>
            <strong>www.dreamhome.com</strong>
          </div>
        </div>

        <div className="site-info-row">
          <InfoIcon type="hosting" />
          <div>
            <span>Hosting</span>
            <strong>Active</strong>
          </div>
        </div>

        <div className="site-info-row">
          <InfoIcon type="update" />
          <div>
            <span>Last Update</span>
            <strong>Apr 27, 2025 - 10:15 AM</strong>
          </div>
        </div>

        <div className="site-info-row">
          <InfoIcon type="pages" />
          <div>
            <span>Total Pages</span>
            <strong>5</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SiteInformation;