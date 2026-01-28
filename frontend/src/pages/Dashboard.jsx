import MainLayout from "../layouts/MainLayout";

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: "Total Tickets", value: 24 },
          { label: "Open Tickets", value: 12 },
          { label: "Resolved", value: 12 }
        ].map((c) => (
          <div key={c.label} className="bg-white p-6 rounded-xl border">
            <p className="text-sm text-textLight">{c.label}</p>
            <h3 className="text-3xl font-bold">{c.value}</h3>
          </div>
        ))}
      </div>
    </MainLayout>
  );
}
