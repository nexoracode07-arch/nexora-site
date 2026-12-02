import { Sparkle } from "lucide-react";
import { marqueeItems } from "../../data/content";

export default function Marquee() {
  // duplicamos a lista para o loop ficar contínuo
  const loop = [...marqueeItems, ...marqueeItems];

  return (
    <div className="-mt-12 bg-transparent md:-mt-24">
      <div
        className="flex h-20 items-end overflow-hidden bg-sun pb-5 md:h-24 md:pb-6"
        style={{ clipPath: "polygon(0 45%, 100% 0, 100% 100%, 0 100%)" }}
      >
        <ul className="flex w-max animate-marquee items-center gap-6 whitespace-nowrap text-xs font-bold uppercase tracking-[0.12em] text-ink motion-reduce:animate-none">
          {loop.map((item, i) => (
            <li key={i} className="flex items-center gap-6">
              {item}
              <Sparkle size={12} className="fill-brand text-brand" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}