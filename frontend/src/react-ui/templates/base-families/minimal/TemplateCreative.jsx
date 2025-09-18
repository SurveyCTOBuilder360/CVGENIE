import React, { forwardRef } from "react";

const TemplateCreative = forwardRef(({ data }, ref) => {
  const { name, email, phone, address, skills, experience, education } = data;

  return (
    <div ref={ref} style={{ fontFamily: "Verdana, sans-serif", color: "#222", padding: "20px", backgroundColor: "#fdf6e3", borderRadius: "10px" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <h1 style={{ margin: 0, color: "#e76f51" }}>{name || "Your Name"}</h1>
        <p style={{ margin: "4px 0", fontStyle: "italic" }}>
          {email || "email@example.com"} | {phone || "123-456-7890"} | {address || "Address"}
        </p>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ color: "#2a9d8f" }}>Skills</h2>
          <ul style={{ listStyle: "none", paddingLeft: 0, display: "flex", flexWrap: "wrap" }}>
            {skills.map((skill, index) => (
              <li key={index} style={{ backgroundColor: "#e9c46a", padding: "4px 8px", margin: "4px", borderRadius: "4px" }}>
                {skill.trim()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Experience */}
      {experience && experience[0].role && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ color: "#264653" }}>Experience</h2>
          <div>
            <strong>{experience[0].role}</strong> at <em>{experience[0].company}</em> | {experience[0].period}
            <p>{experience[0].description}</p>
          </div>
        </div>
      )}

      {/* Education */}
      {education && education[0].degree && (
        <div>
          <h2 style={{ color: "#264653" }}>Education</h2>
          <div>
            <strong>{education[0].degree}</strong> at <em>{education[0].institution}</em> | {education[0].period}
          </div>
        </div>
      )}
    </div>
  );
});

export default TemplateCreative;
