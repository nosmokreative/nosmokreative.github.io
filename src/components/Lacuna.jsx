// Marca visível de lacuna que só o Matheus resolve ([PREENCHER], [VALOR], [CRIAR], [CONFERIR]).
// No V0 aparece destacada de propósito. `npm run check:lacunas` lista todas antes do V1.
export default function Lacuna({ children }) {
  return <mark className="lacuna">{children}</mark>;
}
