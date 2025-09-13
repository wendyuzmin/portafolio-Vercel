interface ConceptSectionProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

export default function ConceptSection({ title, description, children }: ConceptSectionProps) {
  return (
    <section className="concept-section">
      <h5>{title}</h5>
      <p>{description}</p>
      {children}
    </section>
  );
}