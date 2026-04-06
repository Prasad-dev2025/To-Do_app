import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [err, setErr] = useState(false);
    const [success, setSuccess] = useState(false);

    const onFormSubmit = async (event) => {
        try {
            event.preventDefault();
            if (!username || !email || !password) {
                setErr(false);
                setSuccess(false);
                return;
            }
            const userDetails = { username, email, password };
            const getUser = await fetch(`http://localhost:3001/user?email=${email}`);
            let jsonData = await getUser.json();
            if (jsonData.length > 0) {
                setErr(true);
                setSuccess(false);
                setTimeout(() => {
                    setErr(false);
                }, 3000);
                return;
            }
            setErr(false);
            setSuccess(true);
            let res = await fetch("http://localhost:3001/user", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userDetails)
            })
            if (res.ok) {
                console.log("Registered successfully");
                setTimeout(() => {
                    navigate("/login");
                }, 2200);
            }
        }
        catch (error) {
            console.log(error);
        }
    }
    return ( <div className="register-container">
        <form action="post" onSubmit={onFormSubmit}>
            <label htmlFor="">Username:</label><br />
            <input type="text"
                placeholder="Enter your Name"
                onChange={(e) => { setUsername(e.target.value) }}
            /><br /><br />
            <label htmlFor="">Email:</label><br />
            <input type="email"
                placeholder="Enter your Email"
                onChange={(e) => { setEmail(e.target.value) }} />
            <br /><br />
            <label htmlFor="">Password:</label><br />
            <input type="password" placeholder="Enter your Password"
                onChange={(e) => { setPassword(e.target.value) }} />
            <br /><br />
            {err && <p style={{ color: "red" }}>User already exists</p>}
            {success && <p style={{ color: "green" }}>Registered successfully</p>}
            <button type="submit">Register</button>
            <button  style={{ marginLeft: "60px" }} onClick={() => { navigate("/login") }}>Login</button>

        </form>
        </div>
    )
}

export default Register