import { useState } from 'react'
import './Obrazec.css'

function Obrazec() {
  const [formData, setFormData] = useState({
    ime: '',
    email: '',
    telefon: '',
    datum: '',
    sporocilo: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Tukaj bi poslali podatke na strežnik
    alert('Hvala za povpraševanje! Odgovorili vam bomo v najkrajšem možnem času.')
    setFormData({
      ime: '',
      email: '',
      telefon: '',
      datum: '',
      sporocilo: ''
    })
  }

  return (
    <section id="kontakt" className="obrazec">
      <h2>Povprasevanje</h2>
      <div className="obrazec-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="ime">Ime in priimek *</label>
            <input
              type="text"
              id="ime"
              name="ime"
              value={formData.ime}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="telefon">Telefon</label>
              <input
                type="tel"
                id="telefon"
                name="telefon"
                value={formData.telefon}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="datum">Zelen datum najema</label>
            <input
              type="date"
              id="datum"
              name="datum"
              value={formData.datum}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label htmlFor="sporocilo">Sporocilo *</label>
            <textarea
              id="sporocilo"
              name="sporocilo"
              rows="5"
              value={formData.sporocilo}
              onChange={handleChange}
              placeholder="Opisite vas dogodek, stevilo gostov, lokacijo..."
              required
            ></textarea>
          </div>
          <button type="submit" className="submit-btn">Poslji povprasevanje</button>
        </form>
        <div className="kontakt-info">
          <h3>Kontaktirajte nas</h3>
          <p>Za hitra vprasanja nas lahko pokličete:</p>
          <a href="tel:040333111" className="phone-link">040 333 111</a>
          <p className="delovni-cas">Dosegljivi: Pon - Pet, 9:00 - 17:00</p>
        </div>
      </div>
    </section>
  )
}

export default Obrazec
