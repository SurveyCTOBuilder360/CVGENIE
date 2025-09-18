import React from "react";
import "../templates/Template5.css";

const MinimalistSidebar = React.forwardRef(({ data }, ref) => {
  return (
    <div className="minimalist-container" ref={ref}>
      <aside className="minimalist-sidebar">
        <h2>{data.name}</h2>
        <p className="minimalist-title">{data.title}</p>

        <div className="minimalist-contact">
          <p>📧 {data.email}</p>
          <p>📞 {data.phone}</p>
          {data.website && <p>🌐 {data.website}</p>}
        </div>

        <div className="minimalist-skills">
          <h3>Skills</h3>
          <ul>
            {data.skills.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="minimalist-main">
        <section>
          <h3>Professional Summary</h3>
          <p>{data.summary}</p>
        </section>

        <section>
          <h3>Experience</h3>
          {data.experience.map((exp, i) => (
            <div key={i} className="minimalist-item">
              <strong>{exp.title}</strong> - {exp.company} ({exp.year})
              <p>{exp.description}</p>
            </div>
          ))}
        </section>

        <section>
          <h3>Education</h3>
          {data.education.map((edu, i) => (
            <div key={i} className="minimalist-item">
              <strong>{edu.degree}</strong> - {edu.institution} ({edu.year})
            </div>
          ))}
        </section>
      </main>
    </div>
  );
});

export default MinimalistSidebar;
