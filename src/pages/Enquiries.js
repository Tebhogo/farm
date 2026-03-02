import React from "react";
import { useContent } from "../context/ContentContext";

export default function Enquiries() {
  const { content } = useContent();
  const e = content.enquiries || {};
  return (
    <div className="container py-4">
      <h1 className="mb-4 text-success">{e.title || "Enquiries"}</h1>
      <form className="mb-4">
        <div className="mb-3">
          <label htmlFor="type" className="form-label">Type of Enquiry</label>
          <select className="form-select" id="type" required>
            <option value="">Select...</option>
            <option value="agro-tourism">Agro-Tourism Booking</option>
            <option value="consulting">Consulting Enquiry</option>
            <option value="group">Group Visit Request</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input type="text" className="form-control" id="name" required />
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" required />
        </div>
        <div className="mb-3">
          <label htmlFor="details" className="form-label">Details</label>
          <textarea className="form-control" id="details" rows="4" required></textarea>
        </div>
        <button type="submit" className="btn btn-warning">Submit Enquiry</button>
      </form>
      <div className="alert alert-success">{e.responseNote || "We aim to respond to all enquiries within 24 hours."}</div>
    </div>
  );
}
