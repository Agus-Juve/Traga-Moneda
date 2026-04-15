import { useState } from "react";
import Reel from "./Reel";
import Resultado from "./Resultado";
import "./slotMachine.css";

const CREDITOS_INICIALES = 10;
const COSTO_GIRO = 1;
const PREMIO_3_IGUALES = 5;
const PREMIO_2_IGUALES = 2;

function SlotMachine() {
  const simbolos = ["🍒", "🍋", "⭐", "🍉", "🔔"];

  const [reels, setReels] = useState(["❓", "❓", "❓"]);
  const [resultado, setResultado] = useState(null);
  const [creditos, setCreditos] = useState(CREDITOS_INICIALES);
  const [ganancia, setGanancia] = useState(0);
  const [sinCreditos, setSinCreditos] = useState(false);
  const [girando, setGirando] = useState(false);
  const [reelGirando, setReelGirando] = useState([false, false, false]);

  function girar() {
    if (creditos < COSTO_GIRO || girando) return;

    setSinCreditos(false);
    setGirando(true);
    setResultado(null);
    setReelGirando([true, true, true]);

    const r1 = simbolos[Math.floor(Math.random() * simbolos.length)];
    const r2 = simbolos[Math.floor(Math.random() * simbolos.length)];
    const r3 = simbolos[Math.floor(Math.random() * simbolos.length)];

    // Animacion de simbolos random mientras gira
    let contador = 0;
    const intervalo = setInterval(() => {
      setReels([
        simbolos[Math.floor(Math.random() * simbolos.length)],
        simbolos[Math.floor(Math.random() * simbolos.length)],
        simbolos[Math.floor(Math.random() * simbolos.length)],
      ]);
      contador++;
      if (contador >= 12) clearInterval(intervalo);
    }, 80);

    // Detener ruleta 1
    setTimeout(() => {
      setReels(prev => [r1, prev[1], prev[2]]);
      setReelGirando(prev => [false, prev[1], prev[2]]);
    }, 700);

    // Detener ruleta 2
    setTimeout(() => {
      setReels(prev => [r1, r2, prev[2]]);
      setReelGirando(prev => [false, false, prev[2]]);
    }, 1100);

    // Detener ruleta 3 y mostrar resultado
    setTimeout(() => {
      setReels([r1, r2, r3]);
      setReelGirando([false, false, false]);
      setGirando(false);

      if (r1 === r2 && r2 === r3) {
        setResultado("win3");
        setGanancia(PREMIO_3_IGUALES);
        setCreditos(c => c - COSTO_GIRO + PREMIO_3_IGUALES);
      } else if (r1 === r2 || r2 === r3 || r1 === r3) {
        setResultado("win2");
        setGanancia(PREMIO_2_IGUALES);
        setCreditos(c => c - COSTO_GIRO + PREMIO_2_IGUALES);
      } else {
        setResultado("lose");
        setGanancia(0);
        setCreditos(c => c - COSTO_GIRO);
      }

    }, 1500);
  }

  function reiniciar() {
    setCreditos(CREDITOS_INICIALES);
    setReels(["❓", "❓", "❓"]);
    setResultado(null);
    setGanancia(0);
    setSinCreditos(false);
    setGirando(false);
    setReelGirando([false, false, false]);
  }

  const sinCreditosReal = creditos < COSTO_GIRO && !girando;

  return (
    <div className="machine">

      <div className="machine-top">
        <span className="machine-light"></span>
        <span className="machine-light"></span>
        <span className="machine-light"></span>
      </div>

      <div className="machine-body">

        <div className="machine-title">
          <span className="title-icon">🎰</span>
          <h1>SLOT MACHINE</h1>
          <span className="title-icon">🎰</span>
        </div>

        <div className="creditos-panel">
          <div className="credito-item">
            <span className="credito-label">CRÉDITOS</span>
            <span className="credito-valor">{creditos} 🪙</span>
          </div>
          <div className="credito-divider"></div>
          <div className="credito-item">
            <span className="credito-label">COSTO</span>
            <span className="credito-valor">{COSTO_GIRO} 🪙</span>
          </div>
          <div className="credito-divider"></div>
          <div className="credito-item">
            <span className="credito-label">PREMIO x3</span>
            <span className="credito-valor credito-premio">{PREMIO_3_IGUALES} 🪙</span>
          </div>
        </div>

        <div className="machine-screen">
          <div className="reels-container">
            <Reel simbolo={reels[0]} girando={reelGirando[0]} />
            <div className="reel-divider"></div>
            <Reel simbolo={reels[1]} girando={reelGirando[1]} />
            <div className="reel-divider"></div>
            <Reel simbolo={reels[2]} girando={reelGirando[2]} />
          </div>
        </div>

        <Resultado resultado={resultado} ganancia={ganancia} />

        {sinCreditosReal ? (
          <div className="sin-creditos">
            <p>😢 ¡Sin créditos!</p>
            <button className="reiniciar-btn" onClick={reiniciar}>
              🔄 Jugar de nuevo
            </button>
          </div>
        ) : (
          <button
            className={`spin-btn ${girando ? "spin-btn-disabled" : ""}`}
            onClick={girar}
            disabled={girando}
          >
            <span className="spin-btn-text">
              {girando ? "⏳ GIRANDO..." : "🎲 GIRAR"}
            </span>
          </button>
        )}

        <p className="machine-hint">x3 iguales = {PREMIO_3_IGUALES}🪙 · x2 iguales = {PREMIO_2_IGUALES}🪙</p>

      </div>

      <div className="machine-bottom">
        <div className="machine-leg"></div>
        <div className="machine-leg"></div>
      </div>

    </div>
  );
}

export default SlotMachine;