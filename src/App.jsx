import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Hello } from './components/Hello'
import { Greeting } from './components/Greeting'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Main } from './components/Main'

function App() {
  return (
    <div>
      <Header/>
      <Main/>
      <Footer/>
    </div>
  )
}

export default App
