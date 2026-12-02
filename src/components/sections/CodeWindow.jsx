import { Code2, Sparkle } from "lucide-react";
import BrainIcon from "../ui/BrainIcon";

const code = [
  [{ t: "const ", c: "text-violet-400" }, { t: "futuro = {", c: "text-white" }],
  [{ t: "  ideia: ", c: "text-white" }, { t: "'incrível'", c: "text-sun" }, { t: ",", c: "text-white" }],
  [{ t: "  design: ", c: "text-white" }, { t: "'humano'", c: "text-sun" }, { t: ",", c: "text-white" }],
  [{ t: "  código: ", c: "text-white" }, { t: "'inteligente'", c: "text-sun" }],
  [{ t: "}", c: "text-white" }],
];

function Chip({ children, className = "" }) {
  return (
    <span className={`animate-float absolute flex items-center gap-2 rounded-full border border-white/10 bg-ink-soft px-4 py-2 text-xs text-white/80 shadow-xl ${className}`}>
      {children}
    </span>
  );
}

export default function CodeWindow() {
  return (
    <div className="relative mx-auto hidden h-[560px] w-full max-w-[640px] items-center justify-center lg:flex">
      <div className="absolute size-[560px] rounded-full border border-white/10" />
      <div className="absolute size-[430px] rounded-full border border-white/10" />

      <div className="relative w-full -rotate-[3deg] overflow-hidden rounded-3xl border border-white/10 bg-ink-soft shadow-2xl">
        <div className="relative flex items-center gap-1.5 border-b border-white/5 bg-white/5 px-5 py-4">
          <span className="size-2 rounded-full bg-sun" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="absolute inset-x-0 text-center text-[10px] text-white/40">nexora.dev</span>
        </div>
        <div className="flex items-center justify-between gap-6 px-8 py-10">
          <pre className="font-mono text-sm leading-8">
            {code.map((line, i) => (
              <div key={i} className="flex gap-5">
                <span className="w-5 text-white/25">{String(i + 1).padStart(2, "0")}</span>
                <span>{line.map((p, j) => <span key={j} className={p.c}>{p.t}</span>)}</span>
              </div>
            ))}
          </pre>
          <BrainIcon className="h-44 w-40 shrink-0" />
        </div>
      </div>

      <Chip className="-right-2 top-12 [--r:3deg]"><Sparkle size={10} className="text-sun" /> boas ideias</Chip>
      <Chip className="-left-4 bottom-14 [--r:-5deg]"><Code2 size={12} className="text-sun" /> código limpo</Chip>
      <Sparkle className="absolute -right-4 top-1/2 fill-sun text-sun" size={22} />
    </div>
  );
}
