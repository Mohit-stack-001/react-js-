import React, { useState, useMemo } from "react";

function App() {
    const [number, setNumber] = useState("");
    const [counter, setCounter] = useState("");

    const squaredNum = useMemo(() => squareNum(number), [number]);

    const onChangeHandler = (e) => {
        const value = e.target.value;
        setNumber(value === "" ? 0 : Number(value)); // convert to number safely
    };

    const counterHandler = () => {
        setCounter(counter + 1);
    };

    return (
        <div className="App">
            <h1>Welcome to useMemo</h1>

            <input
                type="number"
                placeholder="Enter a number"
                value={number}
                onChange={onChangeHandler}
            />

            <div>OUTPUT: {squaredNum}</div>

            <button onClick={counterHandler}>Counter ++</button>
            <div>Counter : {counter}</div>
        </div>
    );
}

function squareNum(number) {
    console.log("Squaring will be done!");
    return Math.pow(number, 2);
}

export default App;