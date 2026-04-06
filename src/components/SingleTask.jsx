import { useState, useEffect } from "react";
import Navbar from "./Navbar"
import { Navigate, useParams } from "react-router-dom"


function SingleTask() {
    const { id } = useParams();
    const [data, setData] = useState({});
    if (!localStorage.getItem("login_user")) {
        return <Navigate to="/login" />
    }

    useEffect(() => {
        async function SingleData() {
            try {
                let res = await fetch(`http://localhost:3001/task/${id}`);
                let jsonres = await res.json();
                console.log(jsonres);
                setData(jsonres);
            }
            catch (err) {
                console.log(err);
            }
        }
        SingleData();
    }, [data])

    const UpdateBtn=async(id)=>{
        try{
        let getData=await fetch(`http://localhost:3001/task/${id}`);
        let data=await getData.json();
       await fetch(`http://localhost:3001/task/${id}`,{
        method:"PATCH",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
            isComplete:!data.isComplete
        })
       })}
       catch(err){
        console.log(err);
       }
    }
    return (
        <>
            <Navbar />
            <div>
                <h1>{data.Todo}</h1>
                <button  onClick={()=>UpdateBtn(data.id)}>{data.isComplete ? "Completed" : "Mark as Complete"}</button>
                <p>{data.date}</p>

            </div>
        </>
    )
}

export default SingleTask