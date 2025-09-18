export default function Education({ data }) {
  return (
    <div>
      {data.map((edu, i) => (
        <div key={i}>
          <h3>{edu.degree} - {edu.institution}</h3>
          <p>{edu.start_date} - {edu.end_date}</p>
        </div>
      ))}
    </div>
  );
}
