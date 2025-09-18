import React from "react";

export default function Publications({ data }) {
  return (
    <div>
      {data?.map((pub, i) => (
        <div key={i}>
          <p>{pub.title} ({pub.year})</p>
        </div>
      ))}
    </div>
  );
}
