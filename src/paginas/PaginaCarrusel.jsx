import CarruselBootstrap from '../componentes/CarruselBootstrap';

export default function PaginaCarrusel() {
  return (
    <section>
      <h2>Postales Navideñas</h2>
      <p className="texto-guia">
        Recorre las diapositivas con las flechas o indicadores.
      </p>
      <CarruselBootstrap />
    </section>
  );
}