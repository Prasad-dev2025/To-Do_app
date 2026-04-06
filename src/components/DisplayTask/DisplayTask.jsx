import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import "./DisplayTask.css"
function DisplayTask() {
    const [data, setData] = useState([]);
    useEffect(() => {
        async function getData() {
            try {
                let user_id = localStorage.getItem("login_user");
                let res = await fetch(`http://localhost:3001/task?userId=${user_id}`);
                let jsonres = await res.json();
                setData(jsonres);
            }
            catch (err) {
                console.log(err);
            }
        }
        getData();
    }, [data])

    const onDeleteBtn = async (id) => {
        try {
            let res = await fetch(`http://localhost:3001/task/${id}`, {
                method: "DELETE"
            })

            if (res.ok) {
                console.log("task deleted");
            }
        }
        catch (err) {
            console.log(err);
        }
    }

    const updateBtn = async (id) => {
        try {
            let data = await fetch(`http://localhost:3001/task/${id}`);
            let jsondata = await data.json();
            await fetch(`http://localhost:3001/task/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    isComplete: !jsondata.isComplete
                })
            })
        }
        catch (err) {
            console.log(err);
        }
    }


    return (
        <>
        <div  className='task-section'>
            <h1>DisplayTask</h1>
            {
                data.length == 0 ? (
                    <h1 style={{ color: "grey" }}>No task found</h1>
                ) :
                    data.map((data) =>
                    (
                        < div key={data.id} className='display-container'>
                            <Link to={`/task/${data.id}`}>
                            <h1>{data.Todo}</h1></Link>
                            <button className='display' onClick={() => updateBtn(data.id)}>{data.isComplete ? "Completed" : "Mark as complete"}</button>
                            <button className='display' onClick={() => onDeleteBtn(data.id)}>Delete</button>
                            <h1>{data.isComplete}</h1>
                            <h1>{data.date}</h1>
                            
                        </div>
                    )
                    )
            }
        </div>
         </>
    )
}

export default DisplayTask