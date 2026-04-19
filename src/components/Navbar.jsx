function Navbar() {
    return (
        <div >
            <nav style={{
                margin: "0",
                padding: "0",
                boxSizing: "border-box",
                overflow: "hidden",
            }}>
                <ul style={{
                    width: "100%",
                    height: "50px",
                    display: "inline-flex",
                    listStyle: "none",
                    justifyContent: "end",
                    backgroundColor: "darksalmon",
                    gap: "40px",

                }}>
                    <li style={{

                        textDecoration: "none", fontSize: "20px",
                        marginTop: "13px",
                        fontFamily: "sans-serif",
                        fontWeight: "bold",
                        color: "white",
                        cursor: "pointer",
                    }}>
                        <a href="">
                            HOME</a></li>
                    <li style={{
                        fontFamily: "sans-serif",
                        fontWeight: "bold",
                        textDecoration: "none", fontSize: "20px",
                        marginTop: "13px",
                        color: "white",
                        cursor: "pointer",

                    }}><a href="">ABOUT</a></li>
                    <li style={{
                        fontFamily: "sans-serif",
                        fontWeight: "bold",
                        marginRight: "50px",
                        textDecoration: "none", fontSize: "20px",
                        marginTop: "13px",
                        color: "white",
                        cursor: "pointer",

                    }}><a href="">CONTACT US</a></li>
                </ul>
            </nav>
        </div>
    )
}

export default Navbar