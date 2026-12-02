import logo from "../../images/logo_nexora.png";
import { socialLinks } from "../../data/content";

export default function Footer() {
  return (
    <footer className="bg-ink px-6 pb-10 pt-12 md:px-[115px]">
      <div className="mx-auto flex max-w-[1675px] flex-col items-center gap-6 text-center">
        <img
          src={logo}
          alt="Nexora Code"
          className="block h-24 w-auto object-contain"
        />
        <p className="text-xs text-white/50">Design, código e boas ideias.</p>
        <ul className="flex gap-6 text-xs text-white/80">
          {socialLinks.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="transition-colors hover:text-sun">{l.label}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-10 max-w-[1675px] border-t border-white/10 pt-8 text-center text-[10px] text-white/30">
        © {new Date().getFullYear()} Nexora Code. Feito com atenção aos detalhes.
      </div>
    </footer>
  );
}