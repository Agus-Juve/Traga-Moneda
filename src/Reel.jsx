import "./Reel.css";

function Reel({ simbolo, girando }) {
  return (
    <div className={`reel ${girando ? "reel-girando" : ""}`}>
      <div className="reel-inner">
        <span className="reel-symbol">{simbolo}</span>
      </div>
    </div>
  );
}

export default Reel;