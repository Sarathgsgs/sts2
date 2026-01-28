import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { createTicket } from "../services/ticket.service";

export default function CreateTicket() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = async () => {
    await createTicket({ title, description });
    alert("Ticket created successfully 📧");
    setTitle("");
    setDescription("");
  };

  return (
    <MainLayout>
      <div className="max-w-2xl bg-white border border-border rounded-xl p-6">
        <h2 className="text-xl font-semibold text-textDark mb-1">
          Create Ticket
        </h2>
        <p className="text-sm text-textLight mb-6">
          Describe your issue and submit a ticket
        </p>

        <div className="space-y-5">
          <div>
            <label className="text-sm font-medium text-textDark">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
              placeholder="Short issue summary"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-textDark">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="4"
              className="mt-1 w-full px-4 py-3 border border-border rounded-xl focus:ring-2 focus:ring-primary outline-none"
              placeholder="Explain the issue in detail"
            />
          </div>

          <button
            onClick={submit}
            className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:opacity-90 transition"
          >
            Submit Ticket
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
