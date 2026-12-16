import { useState } from "react";
import "./App.css";
import Hero from "./components/Hero";
import Servicos from "./components/Servicos";

function App() {
  const [aberto, setAberto] = useState(false);

  const alterarMenu = () => {
    setAberto(!aberto);
  };

  return (
    <div>
      <header>
        <nav className="navbar">
          <button
            className={`hamburguer ${aberto ? "ativo" : ""}`}
            onClick={alterarMenu}
            aria-label="Abrir Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`menu-links ${aberto ? "aberto" : ""}`}>
            <li>
              <a href="#" onClick={() => setAberto(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setAberto(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#" onClick={() => setAberto(false)}>
                Home
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <Hero />
      <Servicos />
    </div>
  );
}

export default App;
