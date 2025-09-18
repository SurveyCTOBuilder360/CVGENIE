import React from "react";

export default function TemplateLoader({ jsonData }) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#111", lineHeight: 1.6 }}>
      {/* Header */}
      <div style={{ textAlign: "center", borderBottom: "2px solid #2563eb", paddingBottom: "10px", marginBottom: "20px" }}>
        <h1 style={{ fontSize: "28px", margin: 0 }}>{jsonData.name}</h1>
        <p style={{ margin: "5px 0", color: "#555" }}>
          {jsonData.email} | {jsonData.phone} | {jsonData.address}
        </p>
      </div>

      {/* Experience */}
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ color: "#2563eb", borderBottom: "1px solid #ddd", paddingBottom: "4px" }}>Experience</h2>
        {jsonData.experience.map((exp, i) => (
          <div key={i} style={{ marginTop: "10px" }}>
            <h3 style={{ margin: "0 0 5px" }}>{exp.role} - {exp.company}</h3>
            <p style={{ margin: "0", fontStyle: "italic", color: "#666" }}>{exp.period}</p>
            <p style={{ margin: "5px 0" }}>{exp.description}</p>
          </div>
        ))}
      </div>

      {/* Education */}
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ color: "#2563eb", borderBottom: "1px solid #ddd", paddingBottom: "4px" }}>Education</h2>
        {jsonData.education.map((edu, i) => (
          <div key={i} style={{ marginTop: "10px" }}>
            <h3 style={{ margin: "0 0 5px" }}>{edu.degree} - {edu.institution}</h3>
            <p style={{ margin: "0", fontStyle: "italic", color: "#666" }}>{edu.period}</p>
          </div>
        ))}
      </div>

      {/* Skills */}
      <div>
        <h2 style={{ color: "#2563eb", borderBottom: "1px solid #ddd", paddingBottom: "4px" }}>Skills</h2>
        <ul style={{ margin: "10px 0", paddingLeft: "20px" }}>
          {jsonData.skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
