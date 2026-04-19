import { useState } from "react"


function Counter() {
    const [count, setState] = useState(0);

    function increment() {
        setState(count + 1);
    }
    function decrement() {
        setState(count - 1);
    }

    function reset() {
        setState(0);
    }

    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            gap: "20px",
        }}>
            <h1 style={{
                fontSize: "40px",
                textAlign: "center",
                fontFamily: "sans-serif",
            }}>Counter</h1>

            <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",

            }} >

                <button onClick={decrement} className="decrement"><p >-</p> </button>
                <span className="value">{count}</span>
                <button onClick={increment} className="increment">+</button>

            </div>
            {count !== 0 && (<button onClick={reset} className="reset">Reset</button>)}

        </div>
    )
}

export default Counter