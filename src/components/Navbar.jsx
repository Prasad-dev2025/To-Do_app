import { NavLink, useNavigate } from "react-router-dom"
function Navbar() {
    const navigate=useNavigate();
   const BtnLogout=()=>{
    localStorage.removeItem("login_user");
    navigate("/login");
   }
    return (
        <nav style={{display:"flex",justifyContent:"center",gap:"20px"}}>
            <NavLink to='/'>All Tasks</NavLink>
            <NavLink to='/pending'>Pending Tasks</NavLink>
            <NavLink to='/completed'>Completed Tasks</NavLink>
            <button onClick={BtnLogout}>Logout</button>
        </nav>
    )
}

export default Navbar