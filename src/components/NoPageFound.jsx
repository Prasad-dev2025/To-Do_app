import Navbar from "./Navbar"
import "./NoPageFound.css"
function  NoPageFound() {
    return (
        <>
         <Navbar />
        <div className="notfound-container">
                <h1>404</h1>
                <h1>Page Not Found</h1>
        </div></>
        
    )
}

export default NoPageFound