import './Cenik.css'

function Cenik() {
  const paketi = [
    {
      naziv: 'Dnevni najem',
      cena: '150',
      enota: '/ dan',
      opis: 'Idealno za manjše dogodke',
      vkljuceno: ['Food truck z opremo', 'Dostava in prevzem', 'Osnovna dekoracija']
    },
    {
      naziv: 'Vikend paket',
      cena: '350',
      enota: '/ vikend',
      opis: 'Petek - Nedelja',
      vkljuceno: ['Food truck z opremo', 'Dostava in prevzem', 'Dekoracija po želji', 'Tehnična podpora'],
      priljubljen: true
    },
    {
      naziv: 'Tedenski najem',
      cena: '900',
      enota: '/ teden',
      opis: 'Za festivale in večje dogodke',
      vkljuceno: ['Food truck z opremo', 'Dostava in prevzem', 'Polna dekoracija', 'Tehnična podpora 24/7', 'Dodatna oprema']
    }
  ]

  return (
    <section id="cenik" className="cenik" aria-labelledby="cenik-heading">
      <h2 id="cenik-heading">Cenik najema food trucka</h2>
      <p className="cenik-intro">Izberite paket, ki najbolje ustreza vašemu dogodku. Vsi paketi vključujejo dostavo po Sloveniji.</p>
      <div className="paketi" role="list">
        {paketi.map((paket, index) => (
          <article
            key={index}
            className={`paket ${paket.priljubljen ? 'priljubljen' : ''}`}
            role="listitem"
            aria-label={`${paket.naziv} - ${paket.cena} EUR ${paket.enota}`}
          >
            {paket.priljubljen && <span className="badge" aria-label="Najbolj priljubljena izbira">Najbolj priljubljen</span>}
            <h3>{paket.naziv}</h3>
            <div className="cena">
              <span className="znesek" aria-label={`Cena: ${paket.cena} evrov`}>{paket.cena} EUR</span>
              <span className="enota">{paket.enota}</span>
            </div>
            <p className="opis">{paket.opis}</p>
            <ul className="vkljuceno" aria-label="Vključeno v paket">
              {paket.vkljuceno.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <a href="#kontakt" className="btn" aria-label={`Povprašaj za ${paket.naziv}`}>Povprašaj</a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Cenik
