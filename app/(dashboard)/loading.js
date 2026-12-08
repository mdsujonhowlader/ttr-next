export default function LoadingDashboard() {
  return (
    <div
      className="fixed top-0 left-0 z-50 h-0.5 w-full overflow-hidden"
      style={{ background: "var(--border)" }}
    >
      <div
        className="h-full w-1/3 animate-pulse"
        style={{ background: "var(--primary)" }}
      />
    </div>
  );
}
