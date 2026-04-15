import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");
  const [history, setHistory] = useState([]);

  const handleClick = (value) => {
    setDisplay((prev) => prev + value);
  };

  const calculate = async () => {
    if (!display) return;

    try {
      const res = await axios.post("http://127.0.0.1:8000/calculate", {
        expression: display,
      });

      setHistory((prev) => [...prev, display + " = " + res.data.result]);
      setDisplay(res.data.result.toString());
    } catch {
      setDisplay("Error");
    }
  };

  const clear = () => {
    setDisplay("");
  };

  // Keyboard support
  useEffect(() => {
    const handleKey = (e) => {
      if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
        setDisplay((prev) => prev + e.key);
      }
      if (e.key === "Enter") calculate();
      if (e.key === "Backspace") setDisplay((prev) => prev.slice(0, -1));
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [display]);

  return (
    <div className="container">
      <div className="calculator">

        {/* LEFT SIDE */}
        <div className="calc-main">

          <h1 className="title">Simple Calculator</h1>

          <input
            className="display"
            value={display}
            readOnly
            placeholder="0"
          />

          <div className="buttons">
            {[1,2,3,4,5,6,7,8,9,0].map(n => (
              <button key={n} onClick={() => handleClick(n)}>
                {n}
              </button>
            ))}

            <button className="op" onClick={() => handleClick("+")}>+</button>
            <button className="op" onClick={() => handleClick("-")}>-</button>
            <button className="op" onClick={() => handleClick("*")}>*</button>
            <button className="op" onClick={() => handleClick("/")}>/</button>

            <button className="equal" onClick={calculate}>=</button>
            <button className="clear" onClick={clear}>C</button>
          </div>

        </div>

        {/* RIGHT SIDE (History) */}
        <div className="history">
          <h3>History</h3>
          {history.slice(-6).reverse().map((item, index) => (
            <p key={index}>{item}</p>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;