//RouterExample.tsx
import { Link } from 'react-router-dom'
import ConceptSection from '../ConceptSection'

export default function RouterExample() {
  return (
    <>
      <ConceptSection title="3.7 Router" description="react-router-dom para manejar rutas." />
     
      <pre>{`
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/react" element={<ReactConcepts />} />
</Routes>
<Link to="/">Ir a Home</Link>
      `}</pre>
      <p>Ejemplo en vivo:</p>
      <Link to="/">Ir a Home</Link>
    </>
  )
}