import { useEffect, useState } from "react"
import { Navigate } from "react-router-dom";
import "./PendingTasks.css"
import Navbar from "../Navbar";

function PendingTasks() {
    if (!localStorage.getItem("login_user")) {
        return <Navigate to="/login" />
    }
    const [pending, setPending] = useState([]);
    const [error, setError] = useState(null);
    useEffect(() => {
        async function fetchPendingTasks() {
            try {
                let userId = localStorage.getItem("login_user");
                let res = await fetch(`http://localhost:3001/task?userId=${userId}&isComplete=false`);
                let jsonres = await res.json();
                console.log(jsonres);
                setPending(jsonres);
            }
            catch (err) {
                console.log(err);
                setError("Failed to load tasks");
            }
        }
        fetchPendingTasks();
    }, [pending, error])
    return (
        <div className="pending-container">
             <Navbar />
            <h1>---------Pending Tasks---------</h1>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {pending.length === 0 ? (
                <p style={{ color: "grey", fontSize: "25px" }}>No pending tasks</p>
            ) : (
                <ul>
                    {pending.map((item) => (
                        <li key={item.id}>{item.Todo}</li>
                    ))}
                </ul>
            )}

        </div>
    );
}

export default PendingTasks