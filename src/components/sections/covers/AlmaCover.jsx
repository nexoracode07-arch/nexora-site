export default function AlmaCover() {
  return (
    <div className="relative h-full overflow-hidden bg-[#e7e0d2] p-12 text-[#2c4a35]">
      <p className="font-serif text-2xl italic">alma.</p>
      <h4 className="mt-24 font-serif text-5xl font-normal leading-[1.1] tracking-normal">
        Respire.<br />Você chegou.
      </h4>
      <span className="mt-8 inline-block rounded-full border border-[#2c4a35] px-4 py-2 text-[10px]">começar agora</span>
      <div className="absolute -bottom-10 right-0 h-[260px] w-28 rounded-tl-[100%] rounded-tr-[10%] bg-[#5f8a6c]" />
      <div className="absolute -bottom-6 right-16 h-24 w-56 -rotate-12 rounded-tl-[100%] bg-[#a7bfa2]" />
    </div>
  );
}
