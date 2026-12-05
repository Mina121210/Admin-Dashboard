
import "./QuickActions.scss";

function ActionIcon(props) {
  const type = props.type;

  if (type === "property") {
    return (
      <svg viewBox="0 0 24 24">
        <path
          d="m3 11 9-7 9 7v9H3v-9Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M9 20v-6h6v6M12 8v3M9 10h6"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === "contact") {
    return (
      <svg viewBox="0 0 24 24">
        <path
          d="M4 6h16v12H4z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="m4 7 8 6 8-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === "about") {
    return (
      <svg viewBox="0 0 24 24">
        <circle
          cx="12"
          cy="8"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M4 21c.7-4 3.3-6 8-6s7.3 2 8 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24">
      <path
        d="M5 5h14v14H5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M8 9h8M8 13h8M8 17h5"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function QuickActions(props) {
  const onAddProperty = props.onAddProperty;
  const onViewContacts = props.onViewContacts;
  const onEditAbout = props.onEditAbout;
  const onUpdateContact = props.onUpdateContact;

  const actions = [
    {
      title: "Add New Property",
      type: "property",
      className: "blue",
      onClick: onAddProperty,
    },
    {
      title: "Messages",
      type: "contact",
      className: "yellow",
      onClick: onViewContacts,
    },
    {
      title: "Edit About Us",
      type: "about",
      className: "light-blue",
      onClick: onEditAbout,
    },
    {
      title: "Update Contact Info",
      type: "info",
      className: "light-blue",
      onClick: onUpdateContact,
    },
  ];

  return (
    <section className="quick-actions">
      <div className="quick-actions-header">
        <div className="quick-actions-icon">
          <svg viewBox="0 0 24 24">
            <path
              d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle
              cx="12"
              cy="12"
              r="3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </div>
        <h3>Quick Actions</h3>
      </div>

      <div className="quick-actions-grid">
        {actions.map(function (action) {
          return (
            <button
              type="button"
              className={"quick-actions-btn " + action.className}
              key={action.title}
              onClick={action.onClick}
            >
              <ActionIcon type={action.type} />
              <span>{action.title}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default QuickActions;