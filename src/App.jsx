import React from "react";
import './App.css';

function App(){
  return(
    <div className='container-principal'>
      <div className="card-boas-vindas">
        <h1>Boas vindas ao nosso site</h1>
        <p>Esse é o seu ponto de partida no React</p>
        <button className="botao-entrar" onClick={() => alert('Iniciando sua Jornada')}>Começar Jornadas</button>
      </div>
    </div>
  );
}

export default App;