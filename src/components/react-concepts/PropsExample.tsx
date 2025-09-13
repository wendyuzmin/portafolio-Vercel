import ConceptSection from "../ConceptSection"

//PropsExample
interface SaludoProps {
  nombre: string
}

function Saludo({ nombre }: SaludoProps) {
  return <h4>Hola, {nombre}!</h4>
}

export default function PropsExample() {
  return (
    <>
      <ConceptSection title="3.3 Props" description="Comunicación de datos entre componentes." />
      
      <pre>{`
interface SaludoProps {
  nombre: string
}
function Saludo({ nombre }: SaludoProps) {
  return <h4>Hola, {nombre}!</h4>
}
<Saludo nombre="Carlos" />
      `}</pre>
      <p>Ejemplo en vivo:</p>
      <Saludo nombre="Martin" />
    </>
  )
}