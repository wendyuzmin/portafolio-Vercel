import ConceptSection from "../ConceptSection";

//ProjectStructure
export default function ProjectStructure() {
  return (
    <>
    <ConceptSection title="3.1 Estructura de un proyecto" description="React usa componentes y un árbol de JSX." />
      <pre>{`
my-app/
├─ index.html
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx
│  ├─ components/
│  └─ pages/
└─ package.json
`}</pre>
    </>
  )
}