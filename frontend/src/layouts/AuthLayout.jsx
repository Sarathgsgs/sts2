export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary">
      <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg grid md:grid-cols-2 overflow-hidden">
        <div className="hidden md:flex flex-col justify-center p-10 bg-primary text-white">
          <h1 className="text-3xl font-bold mb-4">Smart Ticketing</h1>
          <p className="opacity-90">
            Centralized IT support made simple.
          </p>
        </div>
        <div className="p-10">{children}</div>
      </div>
    </div>
  );
}
