
import "./PropertiesByType.scss";

const properties = [
  {
    name: "Villa",
    count: 5,
    className: "villa",
  },
  {
    name: "Apartment",
    count: 4,
    className: "apartment",
  },
  {
    name: "House",
    count: 3,
    className: "house",
  },
];

function PropertiesByType() {
  return (
    <div className="properties-by-type">
      <div className="properties-by-type-header">
        <div className="properties-by-type-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2a10 10 0 1 0 10 10"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M12 2v10l7 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              cx="12"
              cy="12"
              r="3"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          </svg>
        </div>
        <h3>Properties by Type</h3>
      </div>

      <div className="properties-by-type-content">
        <div className="properties-by-type-chart">
          <div className="properties-by-type-donut">
            <div className="properties-by-type-donut-center">
              <strong>12</strong>
              <span>Total</span>
            </div>
          </div>
        </div>

        <div className="properties-by-type-legend">
          {properties.map(function (property) {
            return (
              <div
                className="properties-by-type-legend-item"
                key={property.name}
              >
                <div className="properties-by-type-legend-name">
                  <span
                    className={
                      "properties-by-type-dot " + property.className
                    }
                  />
                  <span>{property.name}</span>
                </div>
                <strong>{property.count}</strong>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default PropertiesByType;