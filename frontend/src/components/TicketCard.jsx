import StatusPill from "./StatusPill";

export default function TicketCard({ ticket }) {
  return (
    <div className="bg-white border border-border rounded-xl p-5 transition hover:shadow-md">
      <div className="flex justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-textDark">
            {ticket.title}
          </h3>
          <p className="text-sm text-textLight mt-1 line-clamp-2">
            {ticket.description}
          </p>
        </div>

        <StatusPill status={ticket.status} />
      </div>

      <p className="text-xs text-textLight mt-4">
        Created on{" "}
        <span className="font-medium">
          {new Date(ticket.createdAt).toLocaleDateString()}
        </span>
      </p>
    </div>
  );
}
