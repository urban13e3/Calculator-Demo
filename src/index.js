import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

function App() {
    return (
        <div className="card">
            <Board />
        </div>
    );
}

function Board() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState(null);
    const [darkMode, setDarkMode] = useState(false);

    const handleCalculation = (operator) => {
        const a = Number(num1);
        const b = Number(num2);

        switch (operator) {
            case "+":
                setResult(a + b);
                break;
            case "-":
                setResult(a - b);
                break;
            default:
                setResult(null);
        }
    };

    const toggleTheme = () => {
        setDarkMode(!darkMode);
    };


    return (
        <div className={darkMode ? "dark card" : "light card"}>
            <h1>Kola's Calculator App</h1>
            <p>Welcome! Please enter two values</p>
            <h3>Change apperance <button onClick={toggleTheme}>💡</button></h3>
            <div className="skill">
                <input
                    type="number"
                    value={num1}
                    onChange={(e) => setNum1(e.target.value)}
                />
                <input
                    type="number"
                    value={num2}
                    onChange={(e) => setNum2(e.target.value)}
                />
            </div>
            <div className="data">
                <button onClick={() => handleCalculation("+")}>+</button>
                <button onClick={() => handleCalculation("-")}>-</button>
            </div>
            <h2>Result: {result !== null ? result : ""}</h2>
        </div>
    );
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
    <StrictMode>
        <App />
    </StrictMode>
);
