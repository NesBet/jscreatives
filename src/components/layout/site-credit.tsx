export function SiteCredit() {
  return (
    <div className="flex h-9 items-center justify-center bg-gold px-4 text-center text-white">
      <p className="text-[10px] font-medium tracking-[0.06em] text-white sm:text-[11px]">
        Powered by{" "}
        <a
          href="https://palsemation.pulsemationltd.workers.dev/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-white underline decoration-white/65 underline-offset-4 transition-colors hover:decoration-white"
        >
          Palsemation
        </a>
      </p>
    </div>
  );
}
