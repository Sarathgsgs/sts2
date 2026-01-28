import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getAllTickets } from "../services/ticket.service";
import StatusPill from "../components/StatusPill";

export default function AdminTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    getAllTickets().then((res) => setTickets(res.data));
  }, []);

  return (
    <MainLayout>
      <h2 className="text-xl font-semibold text-textDark mb-6">
        All Tickets
      </h2>

      <div className="bg-white border border-border rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-secondary text-textLight">
            <tr>
              <th className="p-4 text-left">Title</th>
              <th className="p-4 text-left">User</th>
              <th className="p-4 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((t) => (
              <tr
                key={t._id}
                className="border-t border-border hover:bg-secondary transition"
              >
                <td className="p-4 font-medium text-textDark">
                  {t.title}
                </td>
                <td className="p-4 text-textLight">
                  {t.createdBy?.email}
                </td>
                <td className="p-4">
                  <StatusPill status={t.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}
