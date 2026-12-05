import "./LatestProperties.scss";

const properties = [
  {
    id: 1,
    image: "src/assets/1791469300214.jpg",
    title: "Modern Villa in New Cairo",
    location: "New Cairo, Cairo",
    type: "Villa",
    price: "$850,000",
    status: "For Sale",
    statusType: "sale",
  },
  {
    id: 2,
    image: "src/assets/1791469353643.jpg",
    title: "Luxury Apartment in Maadi",
    location: "Maadi, Cairo",
    type: "Apartment",
    price: "$320,000",
    status: "For Sale",
    statusType: "sale",
  },
  {
    id: 3,
    image: "src/assets/1791469491452.jpg",
    title: "Family House in October",
    location: "6th of October, Giza",
    type: "House",
    price: "$460,000",
    status: "For Rent",
    statusType: "rent",
  },
];

function HouseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M3 10.5 12 3l9 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 9.5V21h14V9.5M9 21v-6h6v6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 21V4h14v17M9 8h2M13 8h2M9 12h2M13 12h2M9 16h2M13 16h2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle
        cx="12"
        cy="9"
        r="2.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="m9 5 7 7-7 7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function getTypeIcon(type) {
  if (type === "Apartment") {
    return <BuildingIcon />;
  }

  return <HouseIcon />;
}

function LatestProperties(props) {
  const onViewAll = props.onViewAll;

  return (
    <section className="latest-properties">
      <div className="latest-properties-header">
        <div className="latest-properties-title">
          <span className="latest-properties-title-icon">
            <HouseIcon />
          </span>
          <h2>Latest Properties</h2>
        </div>

        <button
          type="button"
          className="latest-properties-view-all"
          onClick={onViewAll}
        >
          View All
          <ArrowIcon />
        </button>
      </div>

      <div className="latest-properties-table-wrapper">
        <table className="latest-properties-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Title</th>
              <th>Type</th>
              <th>Price</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {properties.map(function (property) {
              return (
                <tr key={property.id}>
                  <td>
                    <div className="property-image">
                      <img src={property.image} alt={property.title} />
                    </div>
                  </td>

                  <td>
                    <div className="property-info">
                      <h3>{property.title}</h3>
                      <div className="property-location">
                        <LocationIcon />
                        <span>{property.location}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="property-type">
                      <span>{getTypeIcon(property.type)}</span>
                      <span>{property.type}</span>
                    </div>
                  </td>

                  <td>
                    <span className="property-price">{property.price}</span>
                  </td>

                  <td>
                    <span
                      className={
                        "property-status property-status-" + property.statusType
                      }
                    >
                      {property.status}
                    </span>
                  </td>

                  <td>
                    <button
                      type="button"
                      className="property-arrow"
                      aria-label={"View " + property.title}
                    >
                      <ArrowIcon />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default LatestProperties;