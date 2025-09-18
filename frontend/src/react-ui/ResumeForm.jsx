import React, { useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";

// Import templates
import TemplateMinimal from "./templates/base-families/minimal/TemplateMinimal";
import TemplateModern from "./templates/base-families/minimal/TemplateModern";
import TemplateCreative from "./templates/base-families/minimal/TemplateCreative";
import TemplateElegant from "./templates/base-families/minimal/TemplateElegant";

const ResumeForm = () => {
  const componentRef = useRef();

  // State for user input
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    skills: [],
    experience: [{ role: "", company: "", period: "", description: "" }],
    education: [{ degree: "", institution: "", period: "" }],
  });

  const [selectedTemplate, setSelectedTemplate] = useState("minimal");

  // Handler for printing/downloading PDF
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "Resume",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  // Handle skills input (comma-separated)
  const handleSkillsChange = (e) => {
    setUserData({ ...userData, skills: e.target.value.split(",") });
  };

  // Template rendering
  const renderTemplate = () => {
    const props = { ref: componentRef, data: userData };
    switch (selectedTemplate) {
      case "minimal":
        return <TemplateMinimal {...props} />;
      case "modern":
        return <TemplateModern {...props} />;
      case "creative":
        return <TemplateCreative {...props} />;
      case "elegant":
        return <TemplateElegant {...props} />;
      default:
        return null;
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>Resume Builder MVP</h1>

      {/* Template Selector */}
      <select
        value={selectedTemplate}
        onChange={(e) => setSelectedTemplate(e.target.value)}
        style={{ width: "100%", padding: "8px", marginBottom: "20px" }}
      >
        <option value="minimal">Minimal</option>
        <option value="modern">Modern</option>
        <option value="creative">Creative</option>
        <option value="elegant">Elegant</option>
      </select>

      {/* User Input Form */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Personal Info</h2>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={userData.name}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <input
          type="text"
          name="email"
          placeholder="Email"
          value={userData.email}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={userData.phone}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={userData.address}
          onChange={handleChange}
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
        <input
          type="text"
          name="skills"
          placeholder="Skills (comma-separated)"
          value={userData.skills.join(",")}
          onChange={handleSkillsChange}
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
      </div>

      {/* Experience & Education (simplified single entry) */}
      <div style={{ marginBottom: "20px" }}>
        <h2>Experience</h2>
        <input
          type="text"
          placeholder="Role"
          value={userData.experience[0].role}
          onChange={(e) =>
            setUserData({
              ...userData,
              experience: [{ ...userData.experience[0], role: e.target.value }],
            })
          }
          style={{ width: "100%", padding: "8px", marginBottom: "4px" }}
        />
        <input
          type="text"
          placeholder="Company"
          value={userData.experience[0].company}
          onChange={(e) =>
            setUserData({
              ...userData,
              experience: [{ ...userData.experience[0], company: e.target.value }],
            })
          }
          style={{ width: "100%", padding: "8px", marginBottom: "4px" }}
        />
        <input
          type="text"
          placeholder="Period"
          value={userData.experience[0].period}
          onChange={(e) =>
            setUserData({
              ...userData,
              experience: [{ ...userData.experience[0], period: e.target.value }],
            })
          }
          style={{ width: "100%", padding: "8px", marginBottom: "4px" }}
        />
        <textarea
          placeholder="Description"
          value={userData.experience[0].description}
          onChange={(e) =>
            setUserData({
              ...userData,
              experience: [{ ...userData.experience[0], description: e.target.value }],
            })
          }
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
      </div>

      <div style={{ marginBottom: "20px" }}>
        <h2>Education</h2>
        <input
          type="text"
          placeholder="Degree"
          value={userData.education[0].degree}
          onChange={(e) =>
            setUserData({
              ...userData,
              education: [{ ...userData.education[0], degree: e.target.value }],
            })
          }
          style={{ width: "100%", padding: "8px", marginBottom: "4px" }}
        />
        <input
          type="text"
          placeholder="Institution"
          value={userData.education[0].institution}
          onChange={(e) =>
            setUserData({
              ...userData,
              education: [{ ...userData.education[0], institution: e.target.value }],
            })
          }
          style={{ width: "100%", padding: "8px", marginBottom: "4px" }}
        />
        <input
          type="text"
          placeholder="Period"
          value={userData.education[0].period}
          onChange={(e) =>
            setUserData({
              ...userData,
              education: [{ ...userData.education[0], period: e.target.value }],
            })
          }
          style={{ width: "100%", padding: "8px", marginBottom: "8px" }}
        />
      </div>

      {/* Preview Area */}
      <h2>Resume Preview</h2>
      <div
        ref={componentRef}
        style={{
          padding: "20px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          backgroundColor: "#fff",
          minHeight: "400px",
          marginBottom: "20px",
        }}
      >
        {renderTemplate()}
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={handlePrint}
          style={{
            padding: "10px 20px",
            backgroundColor: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            flex: 1,
          }}
        >
          Preview / Download Resume
        </button>
      </div>
    </div>
  );
};

export default ResumeForm;
