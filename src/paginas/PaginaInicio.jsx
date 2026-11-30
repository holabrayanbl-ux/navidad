import TarjetaNavidad from '../componentes/TarjetaNavidad'; 

export default function PaginaInicio() {
  return (
    <section>
      <div className="bienvenida-box">
        <h2>¡Bienvenidos a la Navidad!</h2>
        <p>
          Celebra estas fiestas con alegría, unión y buenos deseos. Explora el
          menú para recorrer todas las secciones del sitio.
        </p>
      </div>

      <div className="grid-dos-cards">
        <TarjetaNavidad
          emoji="🎄"
          etiqueta="Tradición"
          titulo="Espíritu Navideño"
          descripcion="La Navidad es el momento ideal para compartir tiempo con quienes queremos y renovar la esperanza."
        />
        <TarjetaNavidad
          emoji="🎁"
          etiqueta="Celebración"
          titulo="Detalles y Alegría"
          descripcion="Cada encuentro, villancico y brindis construye recuerdos que acompañan todo el año."
        />
      </div>
    </section>
  );
}