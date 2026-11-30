
import { useState } from 'react';

export default function CarruselBootstrap() {
  const [indiceActual, setIndiceActual] = useState(0);

  const diapositivas = [
    {
      titulo: 'Luces de Diciembre',
      texto: 'Ambiente cálido, villancicos y espíritu navideño en cada rincón.',
      imagen: '/imagenes/carrucel1.jpg',
      textoAlternativo: 'Luces navideñas cálidas'
    },
    {
      titulo: 'Nieve en Navidad',
      texto: 'Disfruta de la magia de la nieve y la decoración navideña en casa.',
      imagen: '/imagenes/carrucel2.jpg',
      textoAlternativo: 'Nieve en casa con árbol de Navidad'
    },
    {
      titulo: 'Compartir en Familia',
      texto: 'Momentos especiales para agradecer y celebrar juntos.',
      imagen: '/imagenes/carrucel3.jpg',
      textoAlternativo: 'Decoración navideña festiva'
    }
  ];

  const total = diapositivas.length;
  const actual = diapositivas[indiceActual];

  function irAnterior() {
    setIndiceActual((prev) =>
      prev === 0 ? total - 1 : prev - 1
    );
  }

  function irSiguiente() {
    setIndiceActual((prev) =>
      prev === total - 1 ? 0 : prev + 1
    );
  }

  return (
    <div id="carruselNavideno" className="carousel slide">

      <div className="carousel-indicators">
        {diapositivas.map((_, indice) => (
          <button
            key={indice}
            type="button"
            className={indice === indiceActual ? 'active' : ''}
            aria-current={indice === indiceActual ? 'true' : undefined}
            aria-label={`Diapositiva ${indice + 1}`}
            onClick={() => setIndiceActual(indice)}
          />
        ))}
      </div>

      <div className="carousel-inner rounded-3">
        <div className="carousel-item active d-block">
          <img
            src={actual.imagen}
            className="d-block w-100 img-carrusel"
            alt={actual.textoAlternativo}
          />

          <div className="carousel-caption d-block fondo-caption">
            <h5>{actual.titulo}</h5>
            <p className="mb-0">{actual.texto}</p>
          </div>
        </div>
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        onClick={irAnterior}
      >
        <span className="carousel-control-prev-icon" />
        <span className="visually-hidden">Anterior</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        onClick={irSiguiente}
      >
        <span className="carousel-control-next-icon" />
        <span className="visually-hidden">Siguiente</span>
      </button>

    </div>
  );
}
