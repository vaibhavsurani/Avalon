import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header.jsx'
import About from './components/about.jsx'
import Events from './components/events.jsx'
import Info from './components/info.jsx'
import Services from './components/services.jsx'
import Contact from './components/contact.jsx'
import Footer from './components/footer.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="px-3 py-3 flex flex-col gap-3">
        <Header />
        <About />
        <Events />
        <Info />
        <Services />
        <Contact />
        <Footer />
      </div>
    </>
  )
}

export default App
