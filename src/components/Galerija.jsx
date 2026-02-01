import './Galerija.css'

function Galerija() {
  const slike = [
    { id: 1, opis: 'Food truck na festivalu' },
    { id: 2, opis: 'Priprava hrane' },
    { id: 3, opis: 'Porocni dogodek' },
    { id: 4, opis: 'Notranji prostor' },
    { id: 5, opis: 'Korporativni dogodek' },
    { id: 6, opis: 'Street food market' }
  ]

  return (
    <section id="galerija" className="galerija">
      <h2>Galerija</h2>
      <div className="slike-grid">
        {slike.map((slika) => (
          <div key={slika.id} className="slika-placeholder">
            <div className="placeholder-content">
              <span className="icon">📷</span>
              <p>{slika.opis}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="opomba">* Dodajte svoje slike v mapo public/images</p>
    </section>
  )
}

export default Galerija
