import React from "react";
// Updated CSS path
import "../templates/Template1.css";

export default function Template1({ data }) {
  return (
    <div className="template-container">
      <h1 className="template-name">{data.name}</h1>
      <p className="template-contact">{data.email} | {data.phone}</p>

      <section className="template-section">
        <h2>Education</h2>
        {data.education.map((edu, index) => (
          <div key={index} className="template-item">
            <strong>{edu.degree}</strong> - {edu.institution} ({edu.year})
          </div>
        ))}
      </section>

      <section className="template-section">
        <h2>Experience</h2>
        {data.experience.map((exp, index) => (
          <div key={index} className="template-item">
            <strong>{exp.title}</strong> - {exp.company} ({exp.year})
            <p>{exp.description}</p>
          </div>
        ))}
      </section>

      <section className="template-section">
        <h2>Skills</h2>
        <p>{data.skills.join(", ")}</p>
      </section>
    </div>
  );
}
