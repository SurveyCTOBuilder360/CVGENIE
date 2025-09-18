import React from "react";
import "../templates/Template4.css"; // Updated CSS path

export default function Template4({ data }) {
  return (
    <div className="template4-container">
      <div className="template4-sidebar">
        <h2>Contact</h2>
        <p>{data.email}</p>
        <p>{data.phone}</p>

        <h2>Skills</h2>
        <p>{data.skills.join(", ")}</p>
      </div>

      <div className="template4-main">
        <h1>{data.name}</h1>

        <section>
          <h2>Professional Summary</h2>
          <p>{data.summary}</p>
        </section>

        <section>
          <h2>Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i} className="template4-item">
              <strong>{exp.title}</strong> - {exp.company} ({exp.year})
              <p>{exp.description}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          {data.education.map((edu, i) => (
            <div key={i} className="template4-item">
              <strong>{edu.degree}</strong> - {edu.institution} ({edu.year})
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
