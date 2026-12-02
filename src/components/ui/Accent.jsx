// Trecho em serifa itálica usado nos títulos
export default function Accent({ children, className = "" }) {
  return <em className={`font-serif font-normal italic tracking-[-0.03em] ${className}`}>{children}</em>;
}
