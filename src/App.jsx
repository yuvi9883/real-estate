import React from 'react'
import {DarkModeProvider} from './components/darkmodecontext'
import Header from './components/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Areas from './sections/Areas'
import Properties from './sections/properties'
import Services from './sections/Services'
import Clients from './sections/Clients'
import Contact from './sections/Contact'
import Footer from './components/Footer'


const App = () => {
  return (
    <>
    <DarkModeProvider>
      <Header />
      <Hero/>
      <About />
      <Areas/>
      <Properties/>
      <Services/>
      <Clients/>
      <Contact/>
      <Footer/>
    </DarkModeProvider>
    </>
  )
}

export default App
