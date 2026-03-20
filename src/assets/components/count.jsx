import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    const getMessage = () => {
        if (count === 0) return "Please Wait";
        if (count % 2 === 0) return "Patient go to Room 2";
        return "Patient go to Room 1";
    };

    return (
        <div style={{ textAlign: "center" }}>
            <h1>{count}</h1>

            <button onClick={() => setCount(count + 1)}>+</button>
            <button onClick={() => count > 0 && setCount(count - 1)}>-</button>

            <br /><br />

            <h2>{getMessage()}</h2>
        </div>
    );
}

export default Counter;