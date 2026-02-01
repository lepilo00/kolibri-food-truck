import { useState } from 'react'
import './Koledar.css'

function Koledar() {
  const [currentDate, setCurrentDate] = useState(new Date())

  // Primer zasedenih datumov (v produkciji bi to prišlo iz baze)
  const zasedeniDatumi = [
    '2025-02-08', '2025-02-09',
    '2025-02-14', '2025-02-15', '2025-02-16',
    '2025-02-22', '2025-02-23',
    '2025-03-01', '2025-03-02'
  ]

  const meseci = [
    'Januar', 'Februar', 'Marec', 'April', 'Maj', 'Junij',
    'Julij', 'Avgust', 'September', 'Oktober', 'November', 'December'
  ]

  const dnevi = ['Pon', 'Tor', 'Sre', 'Čet', 'Pet', 'Sob', 'Ned']

  const getDaysInMonth = (date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()

    let startDay = firstDay.getDay() - 1
    if (startDay < 0) startDay = 6

    const days = []

    for (let i = 0; i < startDay; i++) {
      days.push(null)
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`
      days.push({
        day: i,
        date: dateStr,
        zaseden: zasedeniDatumi.includes(dateStr)
      })
    }

    return days
  }

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }

  const days = getDaysInMonth(currentDate)

  return (
    <section id="koledar" className="koledar">
      <h2>Razpolozljivost</h2>
      <div className="koledar-container">
        <div className="koledar-header">
          <button onClick={prevMonth}>&lt;</button>
          <h3>{meseci[currentDate.getMonth()]} {currentDate.getFullYear()}</h3>
          <button onClick={nextMonth}>&gt;</button>
        </div>
        <div className="dnevi-header">
          {dnevi.map(dan => (
            <div key={dan} className="dan-naziv">{dan}</div>
          ))}
        </div>
        <div className="dnevi-grid">
          {days.map((day, index) => (
            <div
              key={index}
              className={`dan ${day ? (day.zaseden ? 'zaseden' : 'prost') : 'prazen'}`}
            >
              {day && day.day}
            </div>
          ))}
        </div>
        <div className="legenda">
          <div className="legenda-item">
            <span className="prost-box"></span> Na voljo
          </div>
          <div className="legenda-item">
            <span className="zaseden-box"></span> Zasedeno
          </div>
        </div>
      </div>
    </section>
  )
}

export default Koledar
