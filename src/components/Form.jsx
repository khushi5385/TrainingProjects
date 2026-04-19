import { useState } from "react";


function Regform() {
    const [data, setItem] = useState([]);



    function saveData(e) {
        e.preventDefault();
        localStorage.setItem('userData', JSON.stringify(data));
        alert("save data ");
        console.log(data);
    }


    return (
        <div style={
            {
                display: "flex",
                alignItems: "center",
                marginTop: "30px",
                flexDirection: "column",
            }
        }>
            <h1>FORM</h1>
            <div style={{
                width: "500px",
                height: "480px",
                backgroundColor: "darkviolet",
                borderRadius: "45px",

                paddingLeft: "40px",
                paddingTop: "50px",

                alignItems: "center",
            }}>
                <form action="" method="post">
                    <label htmlFor="name" style={{
                        color: "white",
                        fontSize: "25px",
                        fontFamily: "sans-serif",
                        fontWeight: "bold",



                    }}>Name <input type="text" name="name" id="" style={{
                        width: "300px",
                        height: "40px",
                        marginLeft: "100px",
                        fontWeight: "bold",
                        fontSize: "30px",


                    }} /></label><br />
                    <label htmlFor="age" style={{
                        color: "white",
                        fontSize: "25px",
                        fontFamily: "sans-serif",
                        fontWeight: "bold",



                    }}>Age <input type="number" name="age" id="" style={{
                        width: "300px",
                        height: "40px",
                        marginLeft: "121px",
                        marginTop: "20px",
                        fontWeight: "bold",
                        fontSize: "30px",
                    }} /> </label><br />
                    <label htmlFor="cousre" style={{
                        color: "white",
                        fontSize: "25px",
                        fontFamily: "sans-serif",
                        fontWeight: "bold",



                    }}> Course <input type="text" name="cousre" id="" style={{
                        width: "300px",
                        height: "40px",
                        marginLeft: "83px",
                        marginTop: "20px",
                        fontWeight: "bold",
                        fontSize: "30px",
                    }} /> </label><br />

                    <label htmlFor="number" style={{
                        color: "white",
                        fontSize: "25px",
                        fontFamily: "sans-serif",
                        fontWeight: "bold",



                    }}>Phone no <input type="tel" name="number" id="" style={{
                        width: "300px",
                        height: "40px",
                        marginLeft: "55px",
                        marginTop: "20px",
                        fontWeight: "bold",
                        fontSize: "30px",
                    }} /> </label><br />
                    <label htmlFor="city" style={{
                        color: "white",
                        fontSize: "25px",
                        fontFamily: "sans-serif",
                        fontWeight: "bold",



                    }}>City <input type="text" name="city" id="" style={{
                        width: "300px",
                        height: "40px",
                        marginLeft: "123px",
                        marginTop: "20px",
                        fontWeight: "bold",
                        fontSize: "30px",
                    }} /> </label><br />
                    <button type="submit" onClick={saveData}
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            width: "100px",
                            height: "50px",
                            alignItems: "center",
                            marginTop: "40px",
                            marginLeft: "180px",
                            fontSize: "27px",
                            fontFamily: "sans-serif",
                            backgroundColor: "crimson",
                            borderRadius: "10px",
                            border: "none",
                            cursor: "pointer",
                            padding: "10px"
                        }}>
                        Submit
                    </button>

                </form>
            </div>
        </div>
    )
}

export default Regform