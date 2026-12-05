
import { SuccessCheckIcon } from "../CloseIcon/CloseIcon";
import "./SuccessModal.scss";

const SUCCESS_MESSAGES = {
  property: {
    added: {
      title: "Property Added Successfully",
      text: "Property details and amenities have been saved.",
    },
    updated: {
      title: "Property Updated Successfully",
      text: "The property details have been updated.",
    },
  },
  about: {
    saved: {
      title: "Achievements Saved Successfully",
      text: "Company numbers and achievements have been updated.",
    },
  },
  contactInfo: {
    saved: {
      title: "Contact Information Saved Successfully",
      text: "Office, phone, email and working hours have been updated.",
    },
  },
};

function SuccessModal({ success, onDone }) {
  if (!success) return null;

  const messages = SUCCESS_MESSAGES[success.form];
  if (!messages) return null;

  const msg = messages[success.kind] || messages.saved;
  if (!msg) return null;

  return (
    <div className="success-overlay" role="alertdialog" aria-modal="true">
      <div className="success-card">
        <div className="success-icon">
          <SuccessCheckIcon />
        </div>
        <h3>{msg.title}</h3>
        <p>{msg.text}</p>
        <button type="button" className="success-done-btn" onClick={onDone}>
          Done
        </button>
      </div>
    </div>
  );
}

export default SuccessModal;