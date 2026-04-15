import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");
  const [num1, setNum1] = useState(null);
  const [operation, setOperation] = useState(null);

  const handleClick = (val) => {
    setDisplay(display + val);
  };

  const handleOperation = (op) => {
    setNum1(parseFloat(display));
    setOperation(op);
    setDisplay("");
  };

  const calculate = async () => {
    if (num1 === null || display === "") return;

    const res = await axios.post("http://127.0.0.1:8000/calculate", {
      num1,
      num2: parseFloat(display),
      operation,
    });

    setDisplay(res.data.result.toString());
  };

  const clear = () => {
    setDisplay("");
    setNum1(null);
    setOperation(null);
  };

  return (
    <div className="container">
      <div className="calculator">
        <input className="display" value={display} readOnly />

        <div className="buttons">
          {[1,2,3,4,5,6,7,8,9,0].map(n => (
            <button key={n} onClick={() => handleClick(n)}>{n}</button>
          ))}

          <button className="op" onClick={() => handleOperation("add")}>+</button>
          <button className="op" onClick={() => handleOperation("sub")}>-</button>
          <button className="op" onClick={() => handleOperation("mul")}>*</button>
          <button className="op" onClick={() => handleOperation("div")}>/</button>

          <button className="equal" onClick={calculate}>=</button>
          <button className="clear" onClick={clear}>C</button>
        </div>
      </div>
    </div>
  );
}

export default App;