import { useState } from "react"

function Switch() {

    const [flag, setState] = useState(false);


    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
        }}>
            <h1 style={{
                fontSize: "40px",
                textAlign: "center",
                fontFamily: "sans-serif",
            }}>Switch</h1>
            <div onClick={() => setState(!flag)}
                style={{
                    width: "100px",
                    height: "50px",
                    borderRadius: "25px",
                    backgroundColor: flag ? "#4caf50" : "#f44336",
                    alignItems: "center",
                    display: "flex",
                    justifyContent: flag ? "flex-end" : "flex-start",
                    padding: "0 5px",
                    transition: "0.3s ease",
                    cursor: "pointer",
                }}

            >
                <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    backgroundColor: "white",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.2)"


                }}>

                </div>

            </div>
        </div>
    )
}
export default Switch