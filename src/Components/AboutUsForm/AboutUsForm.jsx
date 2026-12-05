
import { useState } from "react";
import "./AboutUsForm.scss";

function AchievementIcon({ type }) {
  if (type === "property") {
    return (
      <svg viewBox="0 0 24 24">
        <path
          d="M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10M9 19.5v-5h6v5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "location") {
    return (
      <svg viewBox="0 0 24 24">
        <path
          d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle
          cx="12"
          cy="9"
          r="2.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24">
      <path
        d="M8 4h8v2h2v14H6V6h2V4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 4h6v4H9zM9 13h6M9 17h4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AboutUsForm({ onClose, onSuccess }) {
  const [achievements, setAchievements] = useState([
    {
      title: "Achievement 1",
      number: "500+",
      achievementTitle: "Properties Sold",
      description: "Successfully matched with happy clients.",
      icon: "property",
    },
    {
      title: "Achievement 2",
      number: "15+",
      achievementTitle: "Cities Covered",
      description: "Offering properties in prime locations.",
      icon: "location",
    },
    {
      title: "Achievement 3",
      number: "10+",
      achievementTitle: "Years of Experience",
      description: "A decade of excellence in real estate services.",
      icon: "experience",
    },
  ]);

  const handleChange = (index, field, value) => {
    setAchievements((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleSave = () => {
    const isValid = achievements.every(
      (item) =>
        item.number.trim() &&
        item.achievementTitle.trim() &&
        item.description.trim()
    );

    if (!isValid) {
      alert("Please fill in all required fields.");
      return;
    }

    if (typeof onSuccess === "function") {
      onSuccess("saved");
    } else if (typeof onClose === "function") {
      onClose();
    }
  };

  return (
    <div className="about-us-form">
      <div className="achievements-list">
        {achievements.map((achievement, index) => (
          <div className="achievement-card" key={achievement.title}>
            <div className="achievement-sidebar">
              <div className="achievement-label">{achievement.title}</div>
              <div className="achievement-icon">
                <AchievementIcon type={achievement.icon} />
              </div>
            </div>

            <div className="achievement-fields">
              <div className="field-row">
                <div className="form-field">
                  <label>
                    Number <span>*</span>
                  </label>
                  <input
                    type="text"
                    value={achievement.number}
                    onChange={(e) =>
                      handleChange(index, "number", e.target.value)
                    }
                    required
                  />
                </div>
                <div className="form-field">
                  <label>
                    Title <span>*</span>
                  </label>
                  <input
                    type="text"
                    value={achievement.achievementTitle}
                    onChange={(e) =>
                      handleChange(index, "achievementTitle", e.target.value)
                    }
                    required
                  />
                </div>
              </div>
              <div className="form-field">
                <label>
                  Description <span>*</span>
                </label>
                <input
                  type="text"
                  value={achievement.description}
                  onChange={(e) =>
                    handleChange(index, "description", e.target.value)
                  }
                  required
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="about-form-actions">
        <button
          type="button"
          className="cancel-btn"
          onClick={() => onClose?.()}
        >
          Cancel
        </button>
        <button type="button" className="save-btn" onClick={handleSave}>
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default AboutUsForm;