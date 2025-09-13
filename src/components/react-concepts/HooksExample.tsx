//HooksExample
import { useEffect } from 'react'
import ConceptSection from '../ConceptSection'

export default function HooksExample() {
  useEffect(() => {
    console.log('Componente montado 🎉')
    return () => console.log('Componente desmontado 🧹')
  }, [])

  return (
    <>
      <ConceptSection title="3.6 Hooks" description="useState, useEffect, etc." />
      <pre>{`
useEffect(() => {
  console.log('Componente montado');
  return () => console.log('Componente desmontado');
}, []);
      `}</pre>
      <p>Los logs se ven en la Consola</p>
    </>
  )
}