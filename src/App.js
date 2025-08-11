import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import CicloDeVida from './components/CicloDeVida'

function App() {
  const [mostrar, setMostrar] = useState(true)
  return (
    <div className="App">
      <h1>Ejemplo de ciclo de vida Componente Clase</h1>
      <button onClick={() => setMostrar(!mostrar)}>
        {mostrar ? 'Desmontar' : 'Montar'} componente
      </button>
      {mostrar && <CicloDeVida></CicloDeVida> }
    </div>
  );
}

export default App;
