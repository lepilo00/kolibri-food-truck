import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">Kolibri</h1>
        <p className="tagline">Food Truck za najem</p>
        <nav className="nav">
          <a href="#cenik">Cenik</a>
          <a href="#galerija">Galerija</a>
          <a href="#koledar">Razpolozljivost</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
        <div className="contact-info">
          <a href="tel:040811360" className="phone">040 811 360</a>
        </div>
      </div>
    </header>
  )
}

export default Header
