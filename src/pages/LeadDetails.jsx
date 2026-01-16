import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../api";


export default function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);

  useEffect(() => {
    api.get(`/leads/${id}`).then(res => setLead(res.data));
  }, [id]);

  if (!lead) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h2>Lead Details</h2>

      <p><b>Name:</b> {lead.name}</p>
      <p><b>Email:</b> {lead.email}</p>
      <p><b>Phone:</b> {lead.phone}</p>
      <p><b>Status:</b> {lead.status}</p>
      <p><b>Source:</b> {lead.source}</p>
    </div>
  );
}
