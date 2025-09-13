
import { useState } from 'react'
import ConceptSection from '../ConceptSection'

export default function EventsExample() {
  const [contador, setContador] = useState(0)

  return (
    <>
       <ConceptSection title="3.5 Eventos" description="onClick, onChange para manejar interacciones." />
      <pre>{`
<button onClick={() => setContador(contador + 1)}>
  Incrementar
</button>
<p>Contador: {contador}</p>
      `}</pre>
      <p>Ejemplo en vivo:</p>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
      <p>Contador: {contador}</p>
    </>
  )
}