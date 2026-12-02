import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../../images/logo_nexora.png";
import { navLinks } from "../../data/content";

export default function Header() {
  const [open, setOpen] = useState(false);

  // trava a rolagem da página com o menu aberto
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // fecha com ESC
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // fecha o menu se a tela for ampliada para desktop
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-[1730px] items-center justify-between px-6 py-5 md:px-24">
          <img src={logo} alt="Nexora Code" className="h-16 w-16 rounded-lg object-cover md:h-20 md:w-20" />

          <nav className="flex items-center gap-3 md:gap-10">
            <ul className="hidden items-center gap-10 text-sm text-white/70 md:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contato"
              className="hidden items-center gap-3 rounded-full bg-brand py-2 pl-5 pr-2 text-sm font-semibold transition-colors hover:bg-brand-dark sm:inline-flex"
            >
              Vamos conversar
              <span className="grid size-8 place-items-center rounded-full bg-white text-ink">
                <ArrowUpRight size={14} />
              </span>
            </a>

            {/* botão hambúrguer (só mobile) */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 md:hidden"
            >
              <Menu size={20} />
            </button>
          </nav>
        </div>
      </header>

      {/* painel mobile */}
      <div
        id="menu-mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Menu de navegação"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex flex-col overflow-hidden bg-ink transition-all duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {/* brilhos decorativos */}
        <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 size-72 rounded-full bg-sun/10 blur-3xl" />

        {/* topo do painel: logo + X para fechar */}
        <div className="relative flex items-center justify-between px-6 py-5">
          <img src={logo} alt="Nexora Code" className="h-16 w-16 rounded-lg object-cover" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Fechar menu"
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white transition-all hover:bg-white/20 active:scale-95"
          >
            <X size={20} />
          </button>
        </div>

        {/* links */}
        <nav className="relative flex flex-1 flex-col justify-center px-6">
          <p className="mb-4 flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/50">
            <span className="size-1.5 rounded-full bg-sun" />
            Menu
          </p>

          <ul className="flex flex-col">
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className={`border-b border-white/10 transition-all duration-500 ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: open ? `${120 + i * 70}ms` : "0ms" }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-4 py-5 text-[32px] font-semibold leading-none text-white transition-colors active:text-sun"
                >
                  <span className="w-7 text-xs font-bold tracking-widest text-sun">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1">{link.label}</span>
                  <ArrowUpRight
                    size={22}
                    className="text-white/30 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sun"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* rodapé do painel: CTA */}
        <div
          className={`relative px-6 pb-10 pt-6 transition-all duration-500 ${
            open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: open ? `${120 + navLinks.length * 70}ms` : "0ms" }}
        >
          <a
            href="#contato"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between rounded-full bg-brand py-2 pl-7 pr-2 text-base font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Vamos conversar
            <span className="grid size-12 place-items-center rounded-full bg-white text-ink">
              <ArrowUpRight size={20} />
            </span>
          </a>
          <p className="mt-6 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-white/40">
            Código + criatividade
          </p>
        </div>
      </div>
    </>
  );
}