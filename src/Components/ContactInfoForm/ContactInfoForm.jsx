
import { useState } from "react";
import "./ContactInfoForm.scss";

function ContactInfoForm({ onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    address: "123 Dream Home St., New Cairo, Cairo, Egypt",
    phone1: "+20 123 456 7890",
    phone2: "+20 987 654 3210",
    email1: "info@dreamhome.com",
    email2: "support@dreamhome.com",
    days: "Saturday - Thursday",
    time: "9:00 AM - 6:00 PM",
  });

  const handleChange = (event) => {
    const fieldName = event.target.name;
    const fieldValue = event.target.value;

    setFormData((previousFormData) => {
      return {
        ...previousFormData,
        [fieldName]: fieldValue,
      };
    });
  };

  const handleSave = () => {
    if (
      !formData.address.trim() ||
      !formData.phone1.trim() ||
      !formData.email1.trim() ||
      !formData.days ||
      !formData.time
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (typeof onSuccess === "function") {
      onSuccess("saved");
      return;
    }

    if (typeof onClose === "function") {
      onClose();
    }
  };

  return (
    <div className="contact-us-form">
      <div className="contact-section">
        <div className="contact-icon-side">
          <h2>Our Office</h2>

          <div className="contact-icon-box">
            <svg viewBox="0 0 24 24">
              <path
                d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="12"
                cy="9"
                r="2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>

        <div className="contact-fields">
          <div className="form-field">
            <label>
              Address <span>*</span>
            </label>

            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>
        </div>
      </div>

      <div className="contact-section">
        <div className="contact-icon-side">
          <h2>Phone</h2>

          <div className="contact-icon-box">
            <svg viewBox="0 0 24 24">
              <path
                d="M6.6 3.5 4 5c-.8.5-.9 1.5-.6 2.4 1.8 5.2 6 9.4 11.2 11.2.9.3 1.9.2 2.4-.6l1.5-2.6c.4-.7.2-1.6-.5-2l-2.7-1.5c-.6-.3-1.3-.2-1.8.3l-1.1 1.1a13.4 13.4 0 0 1-4.3-4.3l1.1-1.1c.5-.5.6-1.2.3-1.8L8.6 4c-.4-.7-1.3-.9-2-.5Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="contact-fields">
          <div className="form-field">
            <label>
              Phone Number 1 <span>*</span>
            </label>

            <input
              type="tel"
              name="phone1"
              value={formData.phone1}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Phone Number 2</label>

            <input
              type="tel"
              name="phone2"
              value={formData.phone2}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="contact-section">
        <div className="contact-icon-side">
          <h2>Email</h2>

          <div className="contact-icon-box">
            <svg viewBox="0 0 24 24">
              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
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
          </div>
        </div>

        <div className="contact-fields">
          <div className="form-field">
            <label>
              Email 1 <span>*</span>
            </label>

            <input
              type="email"
              name="email1"
              value={formData.email1}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Email 2</label>

            <input
              type="email"
              name="email2"
              value={formData.email2}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="contact-section">
        <div className="contact-icon-side">
          <h2>Working Hours</h2>

          <div className="contact-icon-box">
            <svg viewBox="0 0 24 24">
              <circle
                cx="12"
                cy="12"
                r="8.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />

              <path
                d="M12 7v5l3 2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="contact-fields">
          <div className="form-field">
            <label>
              Days <span>*</span>
            </label>

            <select
              name="days"
              value={formData.days}
              onChange={handleChange}
              required
            >
              <option>Saturday - Thursday</option>
              <option>Sunday - Thursday</option>
              <option>Saturday - Wednesday</option>
              <option>Sunday - Wednesday</option>
              <option>Every Day</option>
            </select>
          </div>

          <div className="form-field">
            <label>
              Time <span>*</span>
            </label>

            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            >
              <option>9:00 AM - 6:00 PM</option>
              <option>8:00 AM - 4:00 PM</option>
              <option>10:00 AM - 6:00 PM</option>
              <option>9:00 AM - 5:00 PM</option>
            </select>
          </div>
        </div>
      </div>

      <div className="contact-actions">
        <button
          type="button"
          className="cancel-btn"
          onClick={() => {
            if (typeof onClose === "function") {
              onClose();
            }
          }}
        >
          Cancel
        </button>

        <button
          type="button"
          className="save-btn"
          onClick={handleSave}
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default ContactInfoForm;