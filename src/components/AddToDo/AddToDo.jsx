import { useState } from "react"
import "./AddToDo.css"
import DisplayTask from "../DisplayTask/DisplayTask";
import Navbar from "../Navbar";
import{Navigate} from "react-router-dom"
function AddToDo() {
    if(localStorage.getItem("login_user")==null){
        return <Navigate to="/login"/>
    }
    const [Todo, setTodo] = useState("");
    const onHandlebtn = async (event) => {
        event.preventDefault();
        try {
            event.preventDefault();
            let date = new Date();
            if(!Todo){
                return;
            }
            let res = await fetch("http://localhost:3001/task",
                {
                    method: "POST",
                    headers: { "Content-Type": "Application/json" },
                    body: JSON.stringify({
                        Todo,
                        isComplete: false,
                        date: date.toLocaleString(),
                        userId: localStorage.getItem("login_user")
                    })
                })
            if (res.ok) {
                console.log("task added");
                setTodo("");
            }

        }
        catch (err) {
            console.log(err);
        }
    }
    return (
        <div className="todo-table">
             <Navbar />
            < form className="todo-container" onSubmit={onHandlebtn} >
                <input type="text" value={Todo} onChange={(event) => setTodo(event.target.value)} />
                <button  type ="submit" onClick={onHandlebtn} className="todo">Add</button>
            </form>
            <DisplayTask />
        </div>
    )
}

export default AddToDo