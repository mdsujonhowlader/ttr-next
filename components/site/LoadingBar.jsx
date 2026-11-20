export default function LoadingBar() {
  return (
    <div
      className="fixed top-0 left-0 z-50 h-0.5 w-full overflow-hidden"
      style={{ background: "var(--border)" }}
      role="status"
      aria-label="Loading page"
    >
      <div
        className="animate-loadingBar h-full w-1/3 rounded-full"
        style={{
          background:
            "linear-gradient(90deg var(--in-oklab), var(--primary), var(--field-crest))",
        }}
      />
    </div>
  );
}
