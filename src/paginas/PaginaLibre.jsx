export default function PaginaLibre() {
  const ideas = [
    'Armar el árbol y revisar las luces con anticipación.',
    'Preparar una lista de villancicos para la cena.',
    'Escribir una nota de agradecimiento para cada invitado.'
  ];

  return (
    <section>
      <h2>Ideas para la Cena Navideña</h2>
      <p className="texto-guia">
        Sección libre con sugerencias rápidas para organizar las fiestas:
      </p>
      <div className="lista-tips">
        {ideas.map((idea, indice) => (
          <div key={indice} className="tip-card">
            <strong>Idea {indice + 1}:</strong> {idea}
          </div>
        ))}
      </div>
    </section>
  );
}
