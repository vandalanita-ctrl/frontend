import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Body from './components/Body/Body'
import Footer from './components/Footer/Footer'
const App = () => {
  return (
    <div>
        <div>
            <Navbar/>
            <Body />
            <Footer />
        </div>
    </div>
  )
}

export default App