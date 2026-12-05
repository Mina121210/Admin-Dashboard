
import { CloseIcon } from "../CloseIcon/CloseIcon";
import AddPropertyForm from "../AddPropertyForm/AddPropertyForm";
import AboutUsForm from "../AboutUsForm/AboutUsForm";
import ContactInfoForm from "../ContactInfoForm/ContactInfoForm";
import "./QuickActionModal.scss";

function QuickActionModal({activeModal,editingProperty,onClose,onFormSuccess}) {

  if (!activeModal) return null;

  let modalClass = "contact-info-modal";
  let title = "Update Contact Info";

  if (activeModal === "property") {
    modalClass = "property-modal";
    title = editingProperty ? "Edit Property" : "Add New Property";
  } else if (activeModal === "about") {
    modalClass = "about-modal";
    title = "Edit About Us";
  }

  function handleOverlayClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  function handlePropertySuccess(kind) {
    const successKind = kind === "updated" ? "updated" : "added";
    onFormSuccess("property", successKind);
  }

  function handleAboutSuccess() {
    onFormSuccess("about", "saved");
  }

  function handleContactSuccess() {
    onFormSuccess("contactInfo", "saved");
  }

  return (

    <div className="quick-action-modal-overlay" onMouseDown={handleOverlayClick}>

      <div
        className={`quick-action-modal ${modalClass}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="quick-action-modal-header">
          <h2>{title}</h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="quick-action-modal-body">
          {activeModal === "property" && (
            <AddPropertyForm
              onClose={onClose}
              onSuccess={handlePropertySuccess}
              initialData={editingProperty}
            />
          )}

          {activeModal === "about" && (
            <AboutUsForm
              onClose={onClose}
              onSuccess={handleAboutSuccess}
            />
          )}

          {activeModal === "contactInfo" && (
            <ContactInfoForm
              onClose={onClose}
              onSuccess={handleContactSuccess}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default QuickActionModal;