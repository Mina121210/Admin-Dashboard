import "./PropertyDetailsModal.scss";

/* == الايقونات ==*/
   
function BedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 18v-7h16v7M4 14h16M7 11V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M5 11h14a2 2 0 0 1 2 2v1H3v-1a2 2 0 0 1 2-2ZM5 11V6a2 2 0 0 1 2-2h2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M5 5h5M5 5v5M19 5h-5M19 5v5M5 19h5M5 19v-5M19 19h-5M19 19v-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TypeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M4 20V9l8-5 8 5v11H4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M8 20v-5h8v5M8 11h2M14 11h2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M6 6l12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9" fill="currentColor" />
      <path
        d="m8 12 2.5 2.5L16 9"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* === الكمبونينت الرئيسي: تفاصيل العقار=== */

function PropertyDetailsModal(props) {
  const property = props.property;
  const onClose = props.onClose;

  if (!property) {
    return null;
  }

  // الصور
  let images = [];

  if (Array.isArray(property.images) && property.images.length > 0) {
    images = property.images;
  } else if (property.image) {
    images = [property.image];
  }

  // المرافق
  let amenities = [];
  if (Array.isArray(property.amenities)) {
    amenities = property.amenities;
  }

  return (
    <div className="property-details-overlay" onClick={onClose}>
      <div
        className="property-details-modal"
        onClick={function (event) {
          event.stopPropagation();
        }}
      >
        {/* زر الإغلاق */}
        <button
          type="button"
          className="property-details-close"
          onClick={onClose}
          aria-label="Close"
        >
          <CloseIcon />
        </button>

        {/* معرض الصور */}
        <div className="property-details-gallery">
          {images.map(function (image, index) {
            return (
              <div
                className="property-details-image"
                key={property.id + "-" + index}
              >
                <img
                  src={image}
                  alt={property.title + " " + (index + 1)}
                  loading="lazy"
                />
              </div>
            );
          })}
        </div>

        {/* نظرة سريعة */}
        <section className="property-details-box">
          <h2>Quick Overview</h2>
          <div className="property-overview">
            <div className="overview-card">
              <BedIcon />
              <strong>{property.beds}</strong>
              <span>Bedrooms</span>
            </div>

            <div className="overview-card">
              <BathIcon />
              <strong>{property.baths}</strong>
              <span>Bathrooms</span>
            </div>

            <div className="overview-card">
              <AreaIcon />
              <strong>{property.area}</strong>
              <span>Area</span>
            </div>

            <div className="overview-card">
              <TypeIcon />
              <strong>{property.type}</strong>
              <span>Type</span>
            </div>
          </div>
        </section>

        {/* السعر */}
        <section className="property-details-box property-price-box">
          <h2>Price</h2>
          <p className="property-details-price">{property.price}</p>
        </section>

        {/* الوصف */}
        <section className="property-details-box property-description">
          <h2>Description</h2>
          <p>{property.description || property.details || ""}</p>
        </section>

        {/* المرافق */}
        <section className="property-details-box property-amenities">
          <h2>Amenities</h2>
          <div className="amenities-grid">
            {amenities.map(function (amenity, index) {
              return (
                <div
                  className="amenity-item"
                  key={property.id + "-amenity-" + index}
                >
                  <CheckIcon />
                  <span>{amenity}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

export default PropertyDetailsModal;
