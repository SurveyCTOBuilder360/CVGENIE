import React, { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import TemplateLoader from "./TemplateLoader";

export default function PDFGenerator({ templateData, jsonData }) {
  const componentRef = useRef();
  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    documentTitle: "resume",
  });

  return (
    <div>
      <div ref={componentRef} className="border p-4">
        <TemplateLoader templateData={templateData} jsonData={jsonData} />
      </div>
      <button onClick={handlePrint} className="mt-4 p-2 bg-blue-500 text-white rounded">
        Download PDF
      </button>
    </div>
  );
}
