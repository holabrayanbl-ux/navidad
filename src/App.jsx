import { useState } from 'react';
import PaginaInicio from './paginas/PaginaInicio';
import PaginaCarrusel from './paginas/PaginaCarrusel';
import PaginaGaleria from './paginas/PaginaGaleria';
import PaginaInteractiva from './paginas/PaginaInteractiva';
import PaginaLibre from './paginas/PaginaLibre';

const PAGINAS = [
  { id: 'inicio', etiqueta: '1. Inicio' },
  { id: 'carrusel', etiqueta: '2. Carrusel' },
  { id: 'galeria', etiqueta: '3. Galería' },
  { id: 'interactiva', etiqueta: '4. Estados' },
  { id: 'libre', etiqueta: '5. Especial' }
];

export default function App() {
  const [paginaActiva, setPaginaActiva] = useState('inicio');

  function mostrarContenido() {
    switch (paginaActiva) {
      case 'inicio':
        return <PaginaInicio />;
      case 'carrusel':
        return <PaginaCarrusel />;
      case 'galeria':
        return <PaginaGaleria />;
      case 'interactiva':
        return <PaginaInteractiva />;
      case 'libre':
        return <PaginaLibre />;
      default:
        return <PaginaInicio />;
    }
  }

  return (
    <div className="layout-general">
      <header className="seccion-titulos">
        <h1>La Magia de la Navidad</h1>
        <p>Especial de fiestas, galería y actividades interactivas</p>
      </header>

      <nav className="seccion-menu" aria-label="Menú principal">
        {PAGINAS.map((pagina) => (
          <button
            key={pagina.id}
            type="button"
            className={`btn-menu ${paginaActiva === pagina.id ? 'activo' : ''}`}
            onClick={() => setPaginaActiva(pagina.id)}
          >
            {pagina.etiqueta}
          </button>
        ))}
      </nav>

      <div className="fila-principal">
        <main className="seccion-contenido">{mostrarContenido()}</main>

        <aside className="seccion-redes">
          <h3>Redes Sociales</h3>
          <p>Comparte el espíritu navideño:</p>
          <ul className="lista-redes">
            <li>
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                Facebook
              </a>
            </li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                YouTube
              </a>
            </li>
            <li>
              <a href="https://tiktok.com" target="_blank" rel="noreferrer">
                TikTok
              </a>
            </li>
          </ul>
        </aside>
      </div>

      <footer className="seccion-footer">
        <p className="mb-0">Brayan Hans Bautista Saca</p>
      </footer>
    </div>
  );
}