import React, { forwardRef } from "react";

// Forward ref to support react-to-print
const TemplateMinimal = forwardRef(({ data }, ref) => {
  const { name, email, phone, address, skills, experience, education } = data;

  return (
    <div ref={ref} style={{ fontFamily: "Arial, sans-serif", color: "#111" }}>
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <h1 style={{ margin: 0 }}>{name || "Your Name"}</h1>
        <p style={{ margin: "4px 0" }}>
          {email || "email@example.com"} | {phone || "123-456-7890"} | {address || "Address"}
        </p>
      </div>

      {/* Skills */}
      {skills.length > 0 && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ borderBottom: "1px solid #ccc", paddingBottom: "4px" }}>Skills</h2>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {skills.map((skill, index) => (
              <li key={index} style={{ display: "inline-block", marginRight: "10px" }}>
                {skill.trim()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Experience */}
      {experience && experience[0].role && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ borderBottom: "1px solid #ccc", paddingBottom: "4px" }}>Experience</h2>
          <div>
            <strong>{experience[0].role}</strong> at <em>{experience[0].company}</em> | {experience[0].period}
            <p>{experience[0].description}</p>
          </div>
        </div>
      )}

      {/* Education */}
      {education && education[0].degree && (
        <div>
          <h2 style={{ borderBottom: "1px solid #ccc", paddingBottom: "4px" }}>Education</h2>
          <div>
            <strong>{education[0].degree}</strong> at <em>{education[0].institution}</em> | {education[0].period}
          </div>
        </div>
      )}
    </div>
  );
});

export default TemplateMinimal;
