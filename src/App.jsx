import { useState } from 'react'
import { Fundo } from './components/fundo'
import './App.css'
import Titulo from './components/Titulo'
import Botao from './components/Botao'
import Legenda from './components/legenda'
import Acessar from './components/Acessar'

function App() {


  return (
    <>
    <body style={{backgroundColor: "white"}}>
      
    
     <Fundo/>
     <Titulo/>
     <Botao/>
     <Legenda/>
     <Acessar/>


</body>
    </>
  )
}

export default App
