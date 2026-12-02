import Button from "../ui/Button";
import Accent from "../ui/Accent";
import BrainIcon from "../ui/BrainIcon";
import logo from "../../images/logo_nexora_dourado.png"

export default function CallToAction() {
  return (
    <section id="contato" className="relative overflow-hidden bg-[#7a42e4] px-6 py-24 text-center">
      <div className="absolute -left-[460px] top-0 size-[600px] rounded-full border border-white/15" />
      <div className="absolute -right-[460px] top-0 size-[600px] rounded-full border border-white/15" />
      <div className="relative mx-auto max-w-3xl">
        <img src={logo} alt="Nexora Code" className="mx-auto block h-24 w-auto object-contain"></img>
        <p className="mt-6 flex items-center justify-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
          <span className="size-1.5 rounded-full bg-sun" /> Tem uma ideia?
        </p>
        <h2 className="mt-6 text-6xl font-semibold leading-[1.05] md:text-8xl">
          Vamos tirar ela <br />
          <Accent className="text-sun">do papel.</Accent>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-base leading-7 text-white/75">
          Conta pra gente o que você está imaginando.
        </p>
        <Button href="mailto:nexora.code07@gmail.com" variant="light" className="mt-10">
          Começar um projeto
        </Button>
      </div>
    </section>
  );
}
