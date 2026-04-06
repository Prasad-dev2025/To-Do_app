import { useEffect, useState } from "react"
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"
function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [err, setErr] = useState(false);
    const [userId, setUserId] = useState(localStorage.getItem("login_user")||null);
    
    const onFormSubmit = async (event) => {
         event.preventDefault();
        try {
            if (!email || !password) {
                setErr(true);
                return;
            }
            let res = await fetch(`http://localhost:3001/user?email=${email}&password=${password}`);
            let jsonres = await res.json();
            console.log(jsonres);
            if (jsonres.length > 0) {
                localStorage.setItem("login_user",jsonres[0].id);
                setUserId(jsonres[0].id);
                 navigate("/");
                setErr(false);
            }
            else {
                setErr(true);
            }
        }
        catch (err) {
            console.log(err);
        }
    }

    useEffect(()=>{
        if(userId){
            localStorage.setItem("login_user",userId);
        }
    },[userId]);
    
    return (
        <div className="login-container">
            <form action="post" onSubmit={onFormSubmit}>
                <label htmlFor="Email">Email:</label><br />
                <input  id="Email" type="email"
                    placeholder="Enter your Email"
                    onChange={(e) => { setEmail(e.target.value) }} />
                <br /><br />
                <label htmlFor="">Password:</label><br />
                <input type="password" placeholder="Enter your Password"
                    onChange={(e) => { setPassword(e.target.value) }} />
                <br /><br />
                {err && <p style={{ color: "red" }}>Invalid credentials!</p>}
                <button type="submit">Sign in</button>
                <h3>Don't have an account: <Link to ="/register">Register</Link></h3>
            </form>
        </div>
    )
}

export default Login