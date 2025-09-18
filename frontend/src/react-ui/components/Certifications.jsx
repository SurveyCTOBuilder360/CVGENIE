import React from "react";

export default function Certifications({ data }) {
  return (
    <div>
      {data?.map((cert, i) => (
        <div key={i}>
          <p>{cert.name} - {cert.institution}</p>
        </div>
      ))}
    </div>
  );
}
