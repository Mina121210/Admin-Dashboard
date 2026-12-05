

import "./Sidebar.scss";

const icons = {
  dashboard: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M3 10.5L12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1v-10.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  properties: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M3 10.5 12 3l9 7.5V21H3V10.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8 21v-6h8v6M9 10h.01M12 10h.01M15 10h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  addProperty: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M3 10.5 12 3l9 7.5V21H3V10.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M12 9v6M9 12h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  messages: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 5h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 3v-3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M7 10h10M7 14h6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  contact: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M6.5 3h3l1.5 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 1.5v3A3 3 0 0 1 18 21C9.7 20.2 3.8 14.3 3 6a3 3 0 0 1 3.5-3Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  ),
  about: (
    <svg viewBox="0 0 24 24" fill="none">
      <circle
        cx="12"
        cy="8"
        r="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M4 21c.7-4 3.3-6 8-6s7.3 2 8 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  logout: (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 8l4 4-4 4M18 12H9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

function Sidebar(props) {
  const isOpen = props.isOpen;
  const closeSidebar = props.closeSidebar;
  const currentPage = props.currentPage;
  const onNavigate = props.onNavigate;
  const onOpenModal = props.onOpenModal;

  const menuItems = [
    { name: "Dashboard", page: "dashboard", icon: icons.dashboard },
    { name: "Properties", page: "properties", icon: icons.properties },
    { name: "Add New Property", page: "add-property", icon: icons.addProperty },
    { name: "Messages", page: "messages", icon: icons.messages },
    { name: "Update Contact Info", page: "contact", icon: icons.contact },
    { name: "Edit About Us", page: "about", icon: icons.about },
  ];

  function handleNavigation(page) {
    if (page === "properties") {
      onNavigate("properties");
      closeSidebar();
      return;
    }

    if (page === "add-property") {
      onOpenModal("property");
      closeSidebar();
      return;
    }

    if (page === "contact") {
      onOpenModal("contactInfo");
      closeSidebar();
      return;
    }

    if (page === "about") {
      onOpenModal("about");
      closeSidebar();
      return;
    }

    onNavigate(page);
    closeSidebar();
  }

  return (
    <>
      <div
        className={"sidebar-overlay" + (isOpen ? " show" : "")}
        onClick={closeSidebar}
      />

      <aside className={"sidebar" + (isOpen ? " sidebar-open" : "")}>
        <div className="sidebar-logo">
          <div className="logo-icon">
            <svg viewBox="0 0 50 60" fill="none">
              <path
                d="M6 24 25 7l19 17v29H6V24Z"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M25 29v16M19 35h12"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="logo-text">
            <h2>
              Dream<span>Home</span>
            </h2>
            <p>Real Estate Dashboard</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(function (item) {
            return (
              <button
                type="button"
                className={
                  "sidebar-item" +
                  (currentPage === item.page ? " active" : "")
                }
                key={item.name}
                onClick={function () {
                  handleNavigation(item.page);
                }}
              >
                <span className="sidebar-item-icon">{item.icon}</span>
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <button className="logout-btn" type="button">
          <span className="sidebar-item-icon">{icons.logout}</span>
          <span>Log Out</span>
        </button>

        <div className="sidebar-bottom">
          <div className="dream-card">
            <div className="dream-image">
              <img
                src="src/assets/1791123187344.jpg"
                alt="Dream Home"
              />
            </div>

            <div className="dream-content">
              <div className="dream-title">
                <span className="dream-small-icon">⌂</span>
                <div>
                  <h3>Your Dream</h3>
                  <h3>Our Mission</h3>
                </div>
              </div>
              <p>
                Manage your real estate website easily and efficiently.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;