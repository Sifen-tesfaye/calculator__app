import { useState } from "react";
import "./App.css";

function App() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const handleAdd = () => setResult(Number(num1) + Number(num2));
  const handleSubtract = () => setResult(Number(num1) - Number(num2));
  const handleMultiply = () => setResult(Number(num1) * Number(num2));
  const handleDivide = () =>
    num2 === "0" ? setResult("Cannot divide by zero") : setResult(Number(num1) / Number(num2));

  return (
    <div className="calculator">
      <h1>Mini Calculator</h1>

      <input
        type="number"
        placeholder="Enter first number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Enter second number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <div className="buttons">
        <button onClick={handleAdd}>+</button>
        <button onClick={handleSubtract}>-</button>
        <button onClick={handleMultiply}>×</button>
        <button onClick={handleDivide}>÷</button>
      </div>

      <h2>Result: {result}</h2>
    </div>
  );
}

export default App;
