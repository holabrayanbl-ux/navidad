export default function TarjetaNavidad({ titulo, descripcion, etiqueta, emoji }) {
  return (
    <div className="tarjeta-navidad">
      <div className="tarjeta-encabezado">
        <span className="emoji-grande">{emoji}</span>
        <span className="etiqueta-navidad">{etiqueta}</span>
      </div>
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
    </div>
  );
}