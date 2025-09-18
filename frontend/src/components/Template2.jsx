import React from "react";
// Updated CSS path
import "../templates/Template2.css";

export default function Template2({ data }) {
  return (
    <div className="template2-container">
      <div className="template2-header">
        <h1>{data.name}</h1>
        <p>{data.email} | {data.phone}</p>
      </div>

      <div className="template2-body">
        <section>
          <h2>Experience</h2>
          {data.experience.map((exp, i) => (
            <div key={i}>
              <strong>{exp.title}</strong> - {exp.company} ({exp.year})
              <p>{exp.description}</p>
            </div>
          ))}
        </section>

        <section>
          <h2>Education</h2>
          {data.education.map((edu, i) => (
            <div key={i}>
              <strong>{edu.degree}</strong> - {edu.institution} ({edu.year})
            </div>
          ))}
        </section>

        <section>
          <h2>Skills</h2>
          <p>{data.skills.join(", ")}</p>
        </section>
      </div>
    </div>
  );
}
