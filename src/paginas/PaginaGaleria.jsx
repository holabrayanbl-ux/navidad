
export default function PaginaGaleria() {
  const imagenes = [
    {
      titulo: 'Árbol iluminado',
      url: '/imagenes/galeria1.jpg'
    },
    {
      titulo: 'Esfera navideña',
      url: '/imagenes/galeria2.jpg'
    },
    {
      titulo: 'Regalos bajo el árbol',
      url: '/imagenes/galeria3.jpg'
    },
    {
      titulo: 'Santa Claus',
      url: '/imagenes/galeria4.jpg'
    },
    {
      titulo: 'Coro navideño',
      url: '/imagenes/galeria5.jpg'
    },
    {
      titulo: 'Galleta navideña',
      url: '/imagenes/galeria6.jpg'
    }
  ];

  return (
    <section>
      <h2>Galería Navideña</h2>

      <div className="grilla-seis">
        {imagenes.map((img, indice) => (
          <div key={indice} className="item-grilla">
            <img
              src={img.url}
              alt={img.titulo}
            />
            <span>{img.titulo}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
