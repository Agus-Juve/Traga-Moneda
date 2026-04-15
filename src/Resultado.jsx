import "./Resultado.css";

function Resultado({ resultado, ganancia }) {
  if (!resultado) return (
    <div className="resultado resultado-vacio">
      <span>Presioná GIRAR para jugar</span>
    </div>
  );

  if (resultado === "win3") return (
    <div className="resultado resultado-win">
      <span className="resultado-icon">🎉</span>
      <div className="resultado-info">
        <span className="resultado-texto">¡JACKPOT!</span>
        <span className="resultado-ganancia">+{ganancia} 🪙</span>
      </div>
      <span className="resultado-icon">🎉</span>
    </div>
  );

  if (resultado === "win2") return (
    <div className="resultado resultado-win2">
      <span className="resultado-icon">✨</span>
      <div className="resultado-info">
        <span className="resultado-texto">¡DOS IGUALES!</span>
        <span className="resultado-ganancia">+{ganancia} 🪙</span>
      </div>
      <span className="resultado-icon">✨</span>
    </div>
  );

  return (
    <div className="resultado resultado-lose">
      <span className="resultado-icon">💀</span>
      <span className="resultado-texto">PERDISTE</span>
      <span className="resultado-icon">💀</span>
    </div>
  );
}

export default Resultado;