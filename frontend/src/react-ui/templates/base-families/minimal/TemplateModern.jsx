import React, { forwardRef } from "react";

const TemplateModern = forwardRef(({ data }, ref) => {
  const { name, email, phone, address, skills, experience, education } = data;

  return (
    <div ref={ref} style={{ fontFamily: "Helvetica, sans-serif", color: "#333", padding: "20px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "20px", backgroundColor: "#f0f4f8", padding: "15px", borderRadius: "8px" }}>
        <h1 style={{ margin: 0, color: "#2563eb" }}>{name || "Your Name"}</h1>
        <p style={{ margin: "4px 0" }}>
          {email || "email@example.com"} | {phone || "123-456-7890"} | {address || "Address"}
        </p>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ borderBottom: "2px solid #2563eb", paddingBottom: "4px", color: "#2563eb" }}>Skills</h2>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {skills.map((skill, index) => (
              <li key={index} style={{ display: "inline-block", marginRight: "12px", fontWeight: "bold" }}>
                {skill.trim()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Experience */}
      {experience && experience[0].role && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ borderBottom: "2px solid #2563eb", paddingBottom: "4px", color: "#2563eb" }}>Experience</h2>
          <div>
            <strong>{experience[0].role}</strong> at <em>{experience[0].company}</em> | {experience[0].period}
            <p>{experience[0].description}</p>
          </div>
        </div>
      )}

      {/* Education */}
      {education && education[0].degree && (
        <div>
          <h2 style={{ borderBottom: "2px solid #2563eb", paddingBottom: "4px", color: "#2563eb" }}>Education</h2>
          <div>
            <strong>{education[0].degree}</strong> at <em>{education[0].institution}</em> | {education[0].period}
          </div>
        </div>
      )}
    </div>
  );
});

export default TemplateModern;
