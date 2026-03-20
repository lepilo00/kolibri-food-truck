import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <h3>Kolibri</h3>
          <p>Food Truck za najem</p>
        </div>
        <div className="footer-links">
          <a href="#cenik">Cenik</a>
          <a href="#galerija">Galerija</a>
          <a href="#koledar">Razpolozljivost</a>
          <a href="#kontakt">Kontakt</a>
        </div>
        <div className="footer-contact">
          <a href="tel:040811360">040 811 360</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Kolibri Food Truck. Vse pravice pridrzane.</p>
      </div>
    </footer>
  )
}

export default Footer
