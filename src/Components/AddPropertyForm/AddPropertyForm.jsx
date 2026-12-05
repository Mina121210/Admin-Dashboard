
import { useState } from "react";
import "./AddPropertyForm.scss";
import { addProperty, updateProperty } from "../PropertyStore/PropertyStore";
import { pickStockImages } from "../PropertyImageUtils/PropertyImageUtils";

/* ====== أيقونات الحقول====== */

function FieldIcon(props) {
  const type = props.type;

  const icons = {
    property: (
      <svg viewBox="0 0 24 24">
        <path d="m3 11 9-7 9 7v9H3v-9Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9 20v-6h6v6M12 8v3M9 10h6" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    location: (
      <svg viewBox="0 0 24 24">
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="10" r="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    price: (
      <svg viewBox="0 0 24 24">
        <path d="M12 3v18M17 8c0-2-2.2-3.5-5-3.5S7 6 7 8s2.2 3.5 5 3.5 5 1.5 5 3.5-2.2 3.5-5 3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    area: (
      <svg viewBox="0 0 24 24">
        <path d="M8 3H3v5M16 3h5v5M8 21H3v-5M21 16v5h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    bedroom: (
      <svg viewBox="0 0 24 24">
        <path d="M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M3 15h18M6 18v2M18 18v2M7 9V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    bathroom: (
      <svg viewBox="0 0 24 24">
        <path d="M7 4a2 2 0 0 0-2 2v7h14V6a2 2 0 0 0-2-2" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M3 13h18M5 17h14M7 17v3M17 17v3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    image: (
      <svg viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="8.5" cy="9" r="1.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="m21 15-4-4-7 7" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    details: (
      <svg viewBox="0 0 24 24">
        <path d="M6 3h9l3 3v15H6V3Z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M14 3v4h4M9 11h6M9 15h6M9 18h4" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  };

  if (icons[type]) {
    return icons[type];
  }

  return null;
}

/* === تجهيز بيانات الفورم الأولية === */

function getInitialFormData(data) {
  if (!data) {
    return {
      title: "",
      location: "",
      type: "",
      price: "",
      area: "",
      bedrooms: "",
      bathrooms: "",
      amenities: [],
      details: ""
    };
  }

  let bedsValue = "";
  if (data.beds !== undefined && data.beds !== null) {
    bedsValue = String(data.beds);
  } else if (data.bedrooms !== undefined && data.bedrooms !== null) {
    bedsValue = String(data.bedrooms);
  }

  let bathsValue = "";
  if (data.baths !== undefined && data.baths !== null) {
    bathsValue = String(data.baths);
  } else if (data.bathrooms !== undefined && data.bathrooms !== null) {
    bathsValue = String(data.bathrooms);
  }

  let priceValue = String(data.price || "");
  priceValue = priceValue.replace(/^\$/, "");
  priceValue = priceValue.trim();

  let areaValue = String(data.area || "");
  areaValue = areaValue.replace(/\s*Sqft/i, "");
  areaValue = areaValue.trim();

  let amenitiesValue = [];
  if (Array.isArray(data.amenities)) {
    amenitiesValue = data.amenities;
  }

  let detailsValue = "";
  if (data.details) {
    detailsValue = data.details;
  } else if (data.description) {
    detailsValue = data.description;
  }

  return {
    title: data.title || "",
    location: data.location || "",
    type: data.type || "",
    price: priceValue,
    area: areaValue,
    bedrooms: bedsValue,
    bathrooms: bathsValue,
    amenities: amenitiesValue,
    details: detailsValue
  };
}

/* === الكمبونينت الرئيسي=== */

function AddPropertyForm(props) {
  const onClose = props.onClose;
  const onSuccess = props.onSuccess;
  const initialData = props.initialData || null;
  const isEdit = Boolean(initialData);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState(function () {
    return getInitialFormData(initialData);
  });

  const propertyTypes = ["Villa", "Apartment", "House"];
  const bedroomOptions = ["1", "2", "3", "4", "5", "6", "7+"];
  const bathroomOptions = ["1", "2", "3", "4", "5", "6+"];
  const amenityOptions = [
    "Swimming Pool",
    "Parking",
    "Garden",
    "Gym",
    "Air Conditioning",
    "Balcony",
    "Private Garage",
    "Smart Home"
  ];

  function handleChange(e) {
    const name = e.target.name;
    const value = e.target.value;

    setFormData(function (prev) {
      return {
        title: prev.title,
        location: prev.location,
        type: prev.type,
        price: prev.price,
        area: prev.area,
        bedrooms: prev.bedrooms,
        bathrooms: prev.bathrooms,
        amenities: prev.amenities,
        details: prev.details,
        [name]: value
      };
    });
  }

  function toggleAmenity(amenity) {
    setFormData(function (prev) {
      const exists = prev.amenities.indexOf(amenity) !== -1;
      let nextAmenities = [];

      if (exists) {
        for (let i = 0; i < prev.amenities.length; i++) {
          if (prev.amenities[i] !== amenity) {
            nextAmenities.push(prev.amenities[i]);
          }
        }
      } else {
        nextAmenities = prev.amenities.slice();
        nextAmenities.push(amenity);
      }

      return {
        title: prev.title,
        location: prev.location,
        type: prev.type,
        price: prev.price,
        area: prev.area,
        bedrooms: prev.bedrooms,
        bathrooms: prev.bathrooms,
        amenities: nextAmenities,
        details: prev.details
      };
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.location.trim() ||
      !formData.type ||
      !formData.price.trim() ||
      !formData.area ||
      !formData.bedrooms ||
      !formData.bathrooms ||
      formData.amenities.length === 0 ||
      !formData.details.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      const detailsText = formData.details.trim();
      let priceValue = formData.price.trim();
      priceValue = priceValue.replace(/^\$/, "");
      const formattedPrice = "$" + priceValue;

      // الصور
      let stockImages = [];

      if (isEdit && initialData) {
        if (Array.isArray(initialData.images) && initialData.images.length > 0) {
          stockImages = initialData.images.slice(0, 4);
        } else if (initialData.image) {
          stockImages = [initialData.image];
        }
      }

      if (stockImages.length < 4) {
        const newImages = pickStockImages(formData.type, 4);

        for (let i = stockImages.length; i < 4; i++) {
          stockImages.push(newImages[i]);
        }
      }

      const mainImage = stockImages[0] || "";

      // الـ ID
      let propertyId = "";
      if (isEdit && initialData && initialData.id) {
        propertyId = initialData.id;
      } else {
        propertyId = String(Date.now()) + "-" + Math.random().toString(36).slice(2, 8);
      }

      // الحالة
      let propertyStatus = "For Sale";
      if (isEdit && initialData && initialData.status) {
        propertyStatus = initialData.status;
      }

      const propertyToSave = {
        id: propertyId,
        image: mainImage,
        images: stockImages,
        title: formData.title.trim(),
        location: formData.location.trim(),
        price: formattedPrice,
        type: formData.type,
        beds: formData.bedrooms,
        baths: formData.bathrooms,
        area: formData.area + " Sqft",
        status: propertyStatus,
        amenities: formData.amenities,
        details: detailsText,
        description: detailsText
      };

      if (isEdit) {
        updateProperty(propertyToSave);
      } else {
        addProperty(propertyToSave);
      }

      if (typeof onSuccess === "function") {
        onSuccess(isEdit ? "updated" : "added");
      } else if (typeof onClose === "function") {
        onClose();
      }
    } catch (err) {
      console.error("Save property error:", err);
      let message = "Save failed";
      if (err && err.message) {
        message = "Save failed: " + err.message;
      }
      alert(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleCancelClick() {
    if (typeof onClose === "function") {
      onClose();
    }
  }

  let submitButtonText = "Save Property";
  if (isSubmitting) {
    submitButtonText = "Saving...";
  } else if (isEdit) {
    submitButtonText = "Update Property";
  }

  return (
    <div className="add-property">
      <form onSubmit={handleSubmit}>
        <div className="form-grid">

          {/* عنوان العقار */}
          <div className="field">
            <label>Property Title <span>*</span></label>
            <div className="input-wrap">
              <FieldIcon type="property" />
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Elegant Villa in New Cairo"
                required
              />
            </div>
          </div>

          {/* الموقع */}
          <div className="field">
            <label>Location <span>*</span></label>
            <div className="input-wrap">
              <FieldIcon type="location" />
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. New Cairo, Cairo"
                required
              />
            </div>
          </div>

          {/* نوع العقار */}
          <div className="field">
            <label>Property Type <span>*</span></label>
            <div className="input-wrap">
              <FieldIcon type="property" />
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select type</option>
                {propertyTypes.map(function (type) {
                  return (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* المساحة */}
          <div className="field">
            <label>Area (Sqft) <span>*</span></label>
            <div className="input-wrap">
              <FieldIcon type="area" />
              <input
                type="number"
                name="area"
                value={formData.area}
                onChange={handleChange}
                placeholder="e.g. 3714"
                min="1"
                required
              />
            </div>
          </div>

          {/* عدد الغرف */}
          <div className="field">
            <label>Bedrooms <span>*</span></label>
            <div className="input-wrap">
              <FieldIcon type="bedroom" />
              <select
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select bedrooms</option>
                {bedroomOptions.map(function (item) {
                  return (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* عدد الحمامات */}
          <div className="field">
            <label>Bathrooms <span>*</span></label>
            <div className="input-wrap">
              <FieldIcon type="bathroom" />
              <select
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                required
              >
                <option value="" disabled>Select bathrooms</option>
                {bathroomOptions.map(function (item) {
                  return (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          {/* السعر */}
          <div className="field field-full">
            <label>Price <span>*</span></label>
            <div className="input-wrap">
              <FieldIcon type="price" />
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="e.g. 250000"
                min="0"
                required
              />
            </div>
          </div>

          {/* الصور (مؤقتة) */}
          <div className="field field-full">
            <label>
              Property Images <span className="optional">(optional)</span>
            </label>
            <div className="images">
              {[0, 1, 2, 3].map(function (index) {
                return (
                  <div className="image-box" key={index}>
                    <FieldIcon type="image" />
                    <span>Photo</span>
                  </div>
                );
              })}
            </div>
            <p className="hint">
              Photo upload will be available when the backend is connected.
            </p>
          </div>

          {/* المرافق */}
          <div className="field field-full">
            <label>Amenities <span>*</span></label>
            <div className="amenities">
              {amenityOptions.map(function (amenity) {
                const selected = formData.amenities.indexOf(amenity) !== -1;
                let amenityClassName = "amenity";

                if (selected) {
                  amenityClassName = amenityClassName + " selected";
                }

                return (
                  <button
                    type="button"
                    key={amenity}
                    className={amenityClassName}
                    onClick={function () {
                      toggleAmenity(amenity);
                    }}
                  >
                    <span className="amenity-check">
                      {selected ? "✓" : "+"}
                    </span>
                    <span>{amenity}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* التفاصيل */}
          <div className="field field-full">
            <label>Details <span>*</span></label>
            <div className="textarea-wrap">
              <FieldIcon type="details" />
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                placeholder="Enter a detailed description of the property..."
                maxLength={2000}
                required
              />
              <span className="counter">
                {formData.details.length}/2000
              </span>
            </div>
          </div>
        </div>

        {/* أزرار الحفظ والإلغاء */}
        <div className="form-footer">
          <button
            type="button"
            className="btn-cancel"
            onClick={handleCancelClick}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-save"
            disabled={isSubmitting}
          >
            {submitButtonText}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddPropertyForm;
