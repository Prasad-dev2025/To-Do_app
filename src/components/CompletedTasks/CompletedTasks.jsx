import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom";
import "./CompletedTasks.css"
import Navbar from "../Navbar";

function CompletedTasks() {
    if(!localStorage.getItem("login_user")){
        return <Navigate to="/login"/>
    }
    const [completed, setCompleted] = useState([]);
    useEffect(() => {
        async function fetchCompletedTasks() {
            try {
                let userId = localStorage.getItem("login_user");
                let res = await fetch(`http://localhost:3001/task?userId=${userId}&isComplete=true`);
                let jsonres=await res.json();
                setCompleted(jsonres);
    }
    catch (err) {
        console.log(err);
    }
}
fetchCompletedTasks();
},[completed]
) 
  return (
    <div  className="completed-container">
         <Navbar />
    <h1>---------Completed Tasks---------</h1>
    {completed.length === 0 ? (
        <p style={{ color: "grey", fontSize: "25px" }}>No completed tasks</p>
    ) : (
        <ul>
            {completed.map((item) => (
                <li key={item.id}>{item.Todo}</li>
            ))}
        </ul>
    )}
    </div>
  )
}

export default CompletedTasks