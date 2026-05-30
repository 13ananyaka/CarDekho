import TopNavbar from './components/TopNavbar/TopNavbar'
import SecondaryNav from './components/SecondaryNav/SecondaryNav'
import HeroSection from './components/HeroSection/HeroSection'
import MostSearched from './components/MostSearched/MostSearched'
import ElectricCars from './components/ElectricCars/ElectricCars'
import MobileMenu from './components/MobileMenu/MobileMenu'
import { useState } from 'react'
import './App.css'

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMenu = () => {
    setMobileMenuOpen(prev => !prev)
  }

  return (
    <>
      <TopNavbar onMenuToggle={toggleMenu} menuOpen={mobileMenuOpen} />
      <SecondaryNav />
      <MobileMenu isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />

      <main className="main-content">
        <HeroSection />
        <MostSearched />
        <ElectricCars />
      </main>
    </>
  )
}

export default App
