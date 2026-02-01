import Header from './components/Header'
import Hero from './components/Hero'
import Cenik from './components/Cenik'
import Galerija from './components/Galerija'
import Koledar from './components/Koledar'
import Obrazec from './components/Obrazec'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <main>
        <Cenik />
        <Galerija />
        <Koledar />
        <Obrazec />
      </main>
      <Footer />
    </div>
  )
}

export default App
