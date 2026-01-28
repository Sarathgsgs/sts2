import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getMyTickets } from "../services/ticket.service";
import TicketCard from "../components/TicketCard";

export default function MyTickets() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    getMyTickets().then((res) => setTickets(res.data));
  }, []);

  return (
    <MainLayout>
      <h2 className="text-xl font-semibold text-textDark mb-6">
        My Tickets
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tickets.map((ticket) => (
          <TicketCard key={ticket._id} ticket={ticket} />
        ))}
      </div>
    </MainLayout>
  );
}
