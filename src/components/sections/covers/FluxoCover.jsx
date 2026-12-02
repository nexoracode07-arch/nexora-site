const bars = [28, 40, 34, 62, 54, 82, 70];

export default function FluxoCover() {
  return (
    <div className="relative h-full overflow-hidden bg-[#6d3ad8]">
      <div className="absolute -right-10 -top-10 size-[420px] rounded-full bg-sun" />
      <div className="absolute left-[12%] top-[18%] h-[500px] w-[230px] -rotate-[5deg] rounded-[34px] border-[6px] border-ink bg-cream p-5">
        <div className="mx-auto -mt-5 h-4 w-20 rounded-b-xl bg-ink" />
        <p className="mt-6 text-[9px] text-ink/50">Olá, Lucas</p>
        <p className="text-lg font-bold text-ink">R$ 12.480,00</p>
        <div className="mt-6 flex h-28 items-end gap-2">
          {bars.map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} className={`w-3.5 rounded-sm ${i === 5 ? "bg-brand" : "bg-violet-200"}`} />
          ))}
        </div>
        <div className="mt-6 flex gap-2">
          {[0, 1, 2].map((i) => <span key={i} className="h-10 flex-1 rounded-lg bg-ink/10" />)}
        </div>
      </div>
      <div className="absolute bottom-20 right-[8%] rotate-6 rounded-xl bg-white px-5 py-3 text-center shadow-xl">
        <p className="text-[9px] text-ink/60">seu saldo cresceu</p>
        <p className="text-xl font-bold text-brand">+18,4%</p>
      </div>
    </div>
  );
}
