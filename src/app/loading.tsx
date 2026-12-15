export default function Loading() {
  return (
    <div role="status" aria-label="Loading" className="flex min-h-[60svh] items-center justify-center bg-ink">
      <div className="h-px w-40 overflow-hidden bg-line">
        <div className="bg-gold-gradient h-full w-1/2 animate-sheen" />
      </div>
    </div>
  );
}
