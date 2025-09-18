import React from "react";
import "../templates/Template3.css"; // Updated CSS path

export default function Template3({ data }) {
  return (
    <div className="template3-container">
      <header className="template3-header">
        <h1>{data.name}</h1>
        <p>{data.email} | {data.phone}</p>
      </header>

      <section className="template3-section">
        <h2>Professional Summary</h2>
        <p>{data.summary}</p>
      </section>

      <section className="template3-section">
        <h2>Experience</h2>
        {data.experience.map((exp, i) => (
          <div key={i} className="template3-item">
            <strong>{exp.title}</strong> - {exp.company} ({exp.year})
            <p>{exp.description}</p>
          </div>
        ))}
      </section>

      <section className="template3-section">
        <h2>Education</h2>
        {data.education.map((edu, i) => (
          <div key={i} className="template3-item">
            <strong>{edu.degree}</strong> - {edu.institution} ({edu.year})
          </div>
        ))}
      </section>

      <section className="template3-section">
        <h2>Skills</h2>
        <p>{data.skills.join(", ")}</p>
      </section>
    </div>
  );
}
