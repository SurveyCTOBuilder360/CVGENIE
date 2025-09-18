export default function Header({ data }) {
  return (
    <div>
      <h1>{data.full_name}</h1>
      <p>{data.title} | {data.email} | {data.phone}</p>
    </div>
  );
}
