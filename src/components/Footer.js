import React from "react";
import { useContent } from "../context/ContentContext";

export default function Footer() {
  const { content } = useContent();
  const f = content.footer || {};
  return (
    <footer className="footer mt-5">
      <div className="container text-center">
        <h5 className="fw-bold">{f.title || "Himmelstor Farm"}</h5>
        <p>{f.tagline || ""}</p>
        <p className="mb-1">Phone: {f.phone} | Email: {f.email}</p>
        <p className="mb-0">&copy; {new Date().getFullYear()} {f.title || "Himmelstor Farm"}. All rights reserved.<br />{f.companyReg || ""}</p>
      </div>
    </footer>
  );
}
