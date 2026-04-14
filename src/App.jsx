import logobranca from './assets/logo-branca.png'
import { useState } from 'react'

import './App.css'

export default function App() {

  return (
    <>
    <main>
      <section className='imagem'></section>
      
      <section className='login'>
        <img id='logo' src={logobranca} alt="" />
        <p id='fazer-login'>Seja Bem-Vindo!</p>
        <input id='button-loguin' type="text" placeholder='Digite seu Login' />
        <input id='button-senha' type="text" placeholder='Digite sua Senha' />
        <button>Entrar</button>
        <a href="">Esqueceu a Senha?</a>
      </section>
    
    </main>
    </>
  )
}

