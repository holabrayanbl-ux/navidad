import { useState } from 'react';

export default function ContadorRegalos() {
  const [cantidadRegalos, setCantidadRegalos] = useState(3);
  const [nuevoDeseo, setNuevoDeseo] = useState('');
  const [listaDeseos, setListaDeseos] = useState([
    'Paz y salud para toda la familia',
    'Éxito en los proyectos del próximo año'
  ]);

  function agregarDeseo(evento) {
    evento.preventDefault();
    const textoLimpio = nuevoDeseo.trim();
    if (!textoLimpio) return;
    setListaDeseos([...listaDeseos, textoLimpio]);
    setNuevoDeseo('');
  }

  return (
    <div className="caja-estado">
      <h3>Contador de Regalos y Lista de Deseos</h3>

      <div className="controles-contador">
        <button
          type="button"
          className="btn-accion"
          onClick={() => setCantidadRegalos((anterior) => (anterior > 0 ? anterior - 1 : 0))}
        >
          -1 Regalo
        </button>
        <span className="numero-estado">Regalos listos: {cantidadRegalos}</span>
        <button
          type="button"
          className="btn-accion"
          onClick={() => setCantidadRegalos((anterior) => anterior + 1)}
        >
          +1 Regalo
        </button>
      </div>

      <form onSubmit={agregarDeseo} className="form-deseo">
        <input
          type="text"
          value={nuevoDeseo}
          onChange={(evento) => setNuevoDeseo(evento.target.value)}
          placeholder="Escribe un deseo navideño..."
          className="input-deseo"
        />
        <button type="submit" className="btn-accion">
          Agregar
        </button>
      </form>

      <ul className="lista-deseos">
        {listaDeseos.map((deseo, indice) => (
          <li key={indice}>🎄 {deseo}</li>
        ))}
      </ul>
    </div>
  );
}