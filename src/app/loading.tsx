export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[50vh] items-center justify-center bg-canvas"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-divider bg-canvas shadow-[0_8px_24px_rgba(20,25,23,0.06)]">
        <span
          aria-hidden="true"
          className="h-6 w-6 animate-spin rounded-full border-[2.5px] border-primary-soft border-t-primary"
        />
      </div>
      <span className="sr-only">Memuat halaman...</span>
    </div>
  );
}
