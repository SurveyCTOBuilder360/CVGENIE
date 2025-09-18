export default function Experience({ data }) {
  return (
    <div>
      {data.map((job, i) => (
        <div key={i}>
          <h3>{job.role} - {job.company}</h3>
          <p>{job.start_date} - {job.end_date}</p>
          <ul>{job.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
