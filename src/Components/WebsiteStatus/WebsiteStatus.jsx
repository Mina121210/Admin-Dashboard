

import "./WebsiteStatus.scss";

function WebsiteStatus(props) {
  const onOpenWebsite = props.onOpenWebsite;

  return (
    <section className="dashboard-card website-status-card">
      <div className="website-status-content">
        <div className="online-status">
          <span className="online-dot" />

          <div>
            <strong>Website Online</strong>
            <p>All systems are working properly</p>
          </div>
        </div>

        <button
          type="button"
          className="website-preview"
          onClick={onOpenWebsite}
        >
          <div className="preview-nav">
            <strong>
              <span>⌂</span> DreamHome
            </strong>

            <div className="items">
              <span>Home</span>
              <span>Properties</span>
              <span>About Us</span>
              <span>Contact</span>
            </div>
          </div>

          <div className="preview-content">
            <div>
              <h3>
                Dream Home
                <br />
                With Us
              </h3>
              <p>Premium homes for a better tomorrow.</p>
              <span className="preview-btn">Explore Properties</span>
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}

export default WebsiteStatus;
