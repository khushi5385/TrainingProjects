
import { useEffect, useState } from "react"


function Todo() {
    //local storage
    const [task, setTask] = useState("");
    const [list, setList] = useState(() => {
        const saved = localStorage.getItem("todos");
        return saved ? JSON.parse(saved) : [];
    })
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(list));
    }, [list]);

    //add    
    function addtodo() {
        if (task !== "") {
            setList([...list, task]);
            setTask("");
        }

    }
    //remove
    function removetodo(index) {
        const UpdatedList = list.filter((_, i) => i !== index);
        setList(UpdatedList);

    }
    // edit and save
    const [editIndex, setEditIndex] = useState(null);
    const [editText, setEditText] = useState("");

    function startEdit(index, currentask) {
        setEditIndex(index);
        setEditText(currentask);
    }

    function saveEdit(index) {
        const UpdatedList = [...list];
        UpdatedList[index] = editText;
        setList(UpdatedList);
        setEditIndex(null);
    }
    return (
        <div style={{
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
            marginTop: "100px",
            padding: "20px",
            minHeight: "100vh",
        }}>
            <div style={{
                width: "450px",
                height: "600px",
                alignItems: "center",
                backgroundColor: "navy",
                borderRadius: "25px",
            }}>
                <h1 style={{ textAlign: "center", color: "white", fontFamily: "sans-serif", }}>MY TODO</h1>
                <input type="text" name="add" value={task}
                    onChange={(e) => setTask(e.target.value)}

                    style={{
                        width: "350px",
                        height: "40px",
                        marginLeft: "15px",
                        fontSize: "20px",
                        borderRadius: "25px",
                        border: "none",
                    }} />
                <button onClick={addtodo}
                    style={{
                        width: "50px",
                        height: "44px",
                        marginLeft: "15px",
                        borderRadius: "25px",
                        border: "none",
                        backgroundColor: "#ff8c00",
                        fontSize: "18px",

                    }}>Add</button>


                <div style={{
                    marginTop: "20px",
                    color: "white",


                }}>
                    <div>
                        {list.map((task, index) => (


                            <div key={index} style={{
                                width: "425px",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "10px",
                                paddingLeft: "20px",
                                boxSizing: "border-box",
                                backgroundColor: "white",
                                flexDirection: "row",
                                marginBottom: "20px",
                                borderRadius: "8px",
                                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                                color: "black",
                                marginLeft: "15px",
                                borderRadius: "25px",

                            }}>


                                {editIndex === index ? (
                                    <input
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                        style={{
                                            flex: 1,
                                            padding: "5px",


                                        }} />
                                ) : (
                                    <span style={{
                                        flex: "1",
                                        textAlign: "left",
                                        fontSize: "16px", wordBreak: "break-all",
                                        marginRight: "10px",

                                    }}>{task}</span>

                                )}
                                <div>

                                    {editIndex === index ? (
                                        <button onClick={() => saveEdit(index)} style={{
                                            cursor: "pointer",
                                            color: "white",
                                            backgroundColor: "blue",
                                            border: "none",
                                            padding: "5px 10px",
                                            borderRadius: "20px",
                                            marginLeft: "5px",

                                        }}>save
                                        </button>) : (
                                        <button onClick={() => startEdit(index, task)} style={{
                                            cursor: "pointer",
                                            color: "white",
                                            backgroundColor: "green",
                                            border: "none",
                                            padding: "5px 10px",
                                            borderRadius: "20px",
                                        }}>Edit</button>
                                    )}

                                    <button onClick={() => removetodo(index)} style={{
                                        cursor: "pointer",
                                        color: "white",
                                        backgroundColor: "#f44336",
                                        border: "none",
                                        padding: "5px 10px",
                                        borderRadius: "20px",
                                        marginLeft: "5px",
                                    }}>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}</div>

                </div>
            </div>
        </div>
    )
}

// function Todos(){

//     const [task,setTask] = useState("");
//     const [list,setList] =useState([]);

//     function addtodos(){
//         if(task.trim !== ""){
//             setList([...list,task]);
//             setTask();
//         }
//     }

//     function removetodos(index){
//         const newlist = list.filter((_,i) => i !== index)
//         setList(newlist);
//     }
//     return(
//         <div>
//             <input type="text" value={task} onChange={(e) => setTask(e.target.value) } />
//             <button onClick={addtodos}>add</button>
//             <div>
//                 {list.map((item,index)=> (
//                     <div key={item}>{item}
//                         <button onClick={() => removetodos(index)}>remove</button></div>

//                 ))}

//             </div>
//         </div>
//     )
// }

export default Todo