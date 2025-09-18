import React, { forwardRef } from "react";

const TemplateElegant = forwardRef(({ data }, ref) => {
  const { name, email, phone, address, skills, experience, education } = data;

  return (
    <div ref={ref} style={{ fontFamily: "Georgia, serif", color: "#333", padding: "30px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ margin: 0, fontWeight: "normal", fontSize: "32px" }}>{name || "Your Name"}</h1>
        <p style={{ margin: "6px 0", fontStyle: "italic", fontSize: "14px" }}>
          {email || "email@example.com"} | {phone || "123-456-7890"} | {address || "Address"}
        </p>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ borderBottom: "1px solid #aaa", paddingBottom: "4px" }}>Skills</h2>
          <p>{skills.map((s) => s.trim()).join(", ")}</p>
        </div>
      )}

      {/* Experience */}
      {experience && experience[0].role && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ borderBottom: "1px solid #aaa", paddingBottom: "4px" }}>Experience</h2>
          <p>
            <strong>{experience[0].role}</strong> at <em>{experience[0].company}</em> | {experience[0].period}
          </p>
          <p>{experience[0].description}</p>
        </div>
      )}

      {/* Education */}
      {education && education[0].degree && (
        <div>
          <h2 style={{ borderBottom: "1px solid #aaa", paddingBottom: "4px" }}>Education</h2>
          <p>
            <strong>{education[0].degree}</strong> at <em>{education[0].institution}</em> | {education[0].period}
          </p>
        </div>
      )}
    </div>
  );
});

export default TemplateElegant;
