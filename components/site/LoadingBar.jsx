export default function LoadingBar() {
  return (
    <div
      className="fixed top-0 left-0 z-50 h-px w-full"
      style={{ background: "var(--border)" }}
      role="status"
      aria-label="Loading"
    >
      <div className="animate-loadingBar h-px w-1/4" style={{ background: "var(--primary)" }} />
    </div>
  );
}
