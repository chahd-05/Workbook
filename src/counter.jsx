import { useState } from "react";
import "../src/App.css";

function Counter() {

    const [count, setCount] = useState(0);
    const [step, setStep] = useState(1);

    const parity = count % 2 === 0 ? "Even" : "Odd";
    const isHighlighted = count >= 10;
    const isDecreaseDisabled = count === 0;

     function handleIncrease() {
        setCount(prevCount => prevCount + step);
    }

    function handleDecrease() {
        setCount(prevCount => Math.max(0, prevCount - step));
    }

    function handleReset() {
        setCount(0);
    }

    return (
        <div>
            <select 
            value={step}
            onChange={(event) => {
                setStep(Number(event.target.value));
            }}
            >
                <option value="1">1</option>
                <option value="5">5</option>
                <option value="10">10</option>
            </select>

            <h2 className={isHighlighted ? "highlight" : ""}>{count}</h2>
            <p>{parity}</p>

            <button onClick={handleIncrease}>increase</button>

            <button 
            onClick={handleDecrease} 
            disabled={isDecreaseDisabled}
            >
                decrease
            </button>

            <button onClick={handleReset}>reset</button>

        </div>
    )

}

export default Counter;