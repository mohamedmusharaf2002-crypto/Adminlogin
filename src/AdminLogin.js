import "./AdminLogin.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (username === "Mohamed@2002" && password === "74488zayn") {navigate("/dashboard");} 

    else {alert("Invalid Username or Password"); }
  };

  return (
    <div className="container">
      <div className="login-box">
        <h1>Admin Login</h1>

        <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)}/>

        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default AdminLogin;