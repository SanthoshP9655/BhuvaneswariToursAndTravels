import Image from "next/image";

export function SiteLogo() {
  return (
    <div className="flex items-center gap-3">
      <div className="overflow-hidden rounded-2xl border border-white/50 bg-white/80 shadow-sm">
        <Image src="/logo-btt.svg" alt="Bhuvaneswari Tours and Travels logo" width={52} height={52} priority />
      </div>
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-700">Bhuvaneswari</p>
        <p className="mt-1 text-sm text-slate-600">Tours and Travels</p>
      </div>
    </div>
  );
}
