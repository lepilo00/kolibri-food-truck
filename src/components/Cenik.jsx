import './Cenik.css'

function Cenik() {
  const paketi = [
    {
      naziv: 'Dnevni najem',
      cena: '500',
      enota: '/ dan',
      opis: 'Idealno za manjse dogodke',
      vkljuceno: ['Food truck z opremo', 'Dostava in prevzem', 'Osnovna dekoracija']
    },
    {
      naziv: 'Vikend paket',
      cena: '900',
      enota: '/ vikend',
      opis: 'Petek - Nedelja',
      vkljuceno: ['Food truck z opremo', 'Dostava in prevzem', 'Dekoracija po zelji', 'Tehnicna podpora'],
      priljubljen: true
    },
    {
      naziv: 'Tedenski najem',
      cena: '2500',
      enota: '/ teden',
      opis: 'Za festivale in vecje dogodke',
      vkljuceno: ['Food truck z opremo', 'Dostava in prevzem', 'Polna dekoracija', 'Tehnicna podpora 24/7', 'Dodatna oprema']
    }
  ]

  return (
    <section id="cenik" className="cenik">
      <h2>Cenik najema</h2>
      <div className="paketi">
        {paketi.map((paket, index) => (
          <div key={index} className={`paket ${paket.priljubljen ? 'priljubljen' : ''}`}>
            {paket.priljubljen && <span className="badge">Najbolj priljubljen</span>}
            <h3>{paket.naziv}</h3>
            <div className="cena">
              <span className="znesek">{paket.cena} EUR</span>
              <span className="enota">{paket.enota}</span>
            </div>
            <p className="opis">{paket.opis}</p>
            <ul className="vkljuceno">
              {paket.vkljuceno.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <a href="#kontakt" className="btn">Povprasaj</a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Cenik
